// @/actions/request-actions.ts
"use server";

import crypto from "node:crypto";
import { and, asc, desc, eq, ilike, inArray, ne, sql } from "drizzle-orm";
import { BLOG_BASE_PATH, getSuggestedPosts } from "@/config/blog";
import { db, requests, users } from "@/db";
import { getAgentPhotoUrl } from "@/lib/agent-photo";
import {
  computePreferredContactAt,
  formatInIST,
  TIME_WINDOWS,
} from "@/lib/contactScheduling";
import { sendMetaConversion } from "@/lib/conversions";
import { formatBudget } from "@/lib/currencies";
import { emailService } from "@/lib/email";
import { cleanAttributionUrl } from "@/lib/lead-attribution";
import {
  allLeadsOwnerEmail,
  B2C_LEAD_ROLES,
  b2cCountryLeadOwner,
  COUNTRY_OWNER_EMAILS,
  isHeldOutOfRotations,
  lastRotationTurns,
  pageLeadOwner,
  pagePathFromUrl,
  pageRotationFor,
  pageRotationWeight,
  pickNextInRotation,
  pickNextInWeightedCycle,
  rotationTurnOwner,
  SALES_ROLES,
} from "@/lib/lead-routing";
import { LEAD_EVENT } from "@/lib/leadConversion";
import connectToDatabase from "@/lib/mongoose";
import { normaliseRepCode, repLinkEmail } from "@/lib/rep-link";
import { leadVehicleType } from "@/lib/vehicle-type";

// The sales positions, the country owners and the rule that holds owners out
// of the rotation live in src/lib/lead-routing.ts, shared with the dealer
// inquiry form.

/**
 * Who may own a lead: an active member in one of `roles`. Every assignment
 * path is gated on this, so there is no route by which a lead reaches anyone
 * outside the sales team.
 *
 * Role is lower-cased and trimmed because the environments disagree on
 * capitalisation (production stores "Sales"/"Admin"/"Staff").
 */
const holdsRole = (roles: string[]) =>
  and(
    inArray(sql`lower(trim(${users.role}))`, roles),
    ne(users.isBanned, true),
  );

/** A B2C lead goes to B2C Sales or Sales (business instruction 2026-10-14). */
const takesB2cLeads = () => holdsRole(B2C_LEAD_ROLES);

/**
 * How many recent rotation leads decide whose turn is next. A member with no
 * turn among them is treated as never having had one and comes up next.
 */
const ROTATION_LOOKBACK = 100;

/**
 * How many of the most recent page-rotation leads are replayed to find where
 * a page's current cycle stands. Far more than one cycle of the whole team.
 */
const PAGE_ROTATION_LOOKBACK = 500;

export async function submitCarRequest(data: {
  // When present, update the existing lead instead of creating a new one
  // (e.g. the customer stepped Back from contact preferences to edit details).
  id?: string;
  make: string;
  vehicle_model: string;
  condition: string;
  yearFrom?: number | string;
  yearTo?: number | string;
  mileage?: string;
  specs?: string;
  // Colour choices, already rendered to a display label by the form
  // (e.g. "Sonic Grey Pearl / Black roof").
  exteriorColor?: string;
  interiorColor?: string;
  // The grade/variant the customer asked for ("Ti-L Reserve") and the hand
  // the car has to be built in ("RHD"). Both come from the car page's own
  // selectors, or are typed free-hand on the generic request form.
  grade?: string;
  steering?: string;
  // True when the inquiry came off a dossier flagged as coming soon, so the
  // pipeline can separate pre-orders from cars we can quote today.
  isUpcomingVehicle?: boolean;
  // "car" or "motorcycle" — fixed by the page the form sits on, or chosen on
  // /request. Resolved through leadVehicleType, never stored raw.
  vehicleType?: string;
  name: string;
  email: string;
  countryCode: string;
  phone: string;
  countryOfImport: string;
  // Budget the customer entered, plus the ISO 4217 code they entered it in.
  budgetAmount?: number;
  budgetCurrency?: string;
  importTimeline?: string;
  source?: string;
  // When set, the inquiry came through a sales member's personal profile page
  // (/team/[slug]) and must be assigned directly to that member, bypassing the
  // round-robin rotation. Validated server-side against the Sales/admin role.
  assignedAgentId?: string;
  // A rep link (?rep=shiraz) the customer arrived through: the salesperson
  // who shared it takes the lead. Resolved and checked here, never trusted.
  repCode?: string;
  // Full URLs the lead came through (src/lib/lead-attribution.ts). Stored as
  // sent once they pass cleanAttributionUrl; they never affect routing.
  landingUrl?: string;
  pageUrl?: string;
  referrer?: string;
  // S2S Tracking Fields
  gclid?: string;
  fbclid?: string;
  fbc?: string;
  fbp?: string;
}) {
  try {
    await connectToDatabase();

    // 0. Update path — the lead already exists; refresh the vehicle/delivery
    //    fields only. Keep the assigned agent, source and tracking intact.
    if (data.id) {
      const [updated] = await db
        .update(requests)
        .set({
          make: data.make,
          vehicleModel: data.vehicle_model,
          condition: data.condition,
          yearFrom: data.yearFrom ? Number(data.yearFrom) : null,
          yearTo: data.yearTo ? Number(data.yearTo) : null,
          mileage: data.mileage || null,
          specs: data.specs || null,
          exteriorColor: data.exteriorColor || null,
          interiorColor: data.interiorColor || null,
          grade: data.grade || null,
          steering: data.steering || null,
          isUpcomingVehicle: data.isUpcomingVehicle === true,
          vehicleType: leadVehicleType(data),
          name: data.name,
          email: data.email,
          countryCode: data.countryCode,
          phone: data.phone,
          countryOfImport: data.countryOfImport,
          budgetAmount: Number.isFinite(data.budgetAmount)
            ? (data.budgetAmount as number)
            : null,
          budgetCurrency: data.budgetCurrency || null,
          importTimeline: data.importTimeline || null,
          updatedAt: new Date(),
        })
        .where(eq(requests.id, data.id))
        .returning();

      if (updated) {
        return {
          success: true,
          message: "Request updated successfully!",
          requestId: data.id,
          agent: {
            id: updated.assignedToId || null,
            _id: updated.assignedToId || null,
            name: updated.assignedToName || "Providence Support",
          },
        };
      }
      // If the id no longer resolves, fall through and create a fresh lead.
    }

    // 1. Assign an agent, in precedence order:
    //      page-owner  — the page the form was sent from has a named owner
    //                    (PAGE_LEAD_OWNERS: /japanese-luxury-cars-lhd → Amy,
    //                    business instruction 2026-11-12).
    //      hard-rule   — while ALL_LEADS_OWNER_EMAIL is set, every lead goes
    //                    to that account (business instruction 2026-11-11),
    //                    ahead of everything below.
    //      direct      — a profile-page inquiry carrying assignedAgentId is
    //                    pinned to that member; the customer picked them, so
    //                    any sales position will do, B2B Sales included
    //                    (business instruction 2026-10-14).
    //      rep-link    — the customer arrived through a salesperson's rep
    //                    link; it beats a country owner (business
    //                    instruction 2026-10-16). Any sales position.
    //      page-rotation — the page is shared across the whole sales team
    //                    in weighted cycles (PAGE_ROTATIONS: the Hilux India
    //                    car page, business instruction 2026-12-02).
    //      country     — the destination market has a named B2C owner.
    //      round-robin — everything else goes to whoever in B2C Sales and
    //                    Sales has waited longest for a turn.
    let assignedAgent = null;
    let assignmentMethod:
      | "page-owner"
      | "hard-rule"
      | "direct"
      | "rep-link"
      | "page-rotation"
      | "country"
      | "round-robin" = "round-robin";

    // 0. A page with its own owner — read from the pathname of the URL the
    //    form was sent from, never from `source`, which a `?ref=` can
    //    replace. Only an existing, unbanned account; otherwise the routing
    //    below carries on as usual.
    const pagePath = pagePathFromUrl(data.pageUrl);
    const pageOwnerEmail = pageLeadOwner(pagePath);
    if (pageOwnerEmail) {
      const [owner] = await db
        .select()
        .from(users)
        .where(
          and(
            sql`lower(trim(${users.email})) = ${pageOwnerEmail}`,
            ne(users.isBanned, true),
          ),
        )
        .limit(1);

      if (owner) {
        assignedAgent = { ...owner, _id: owner.id };
        assignmentMethod = "page-owner";
      } else {
        console.warn(
          `[lead-routing] page owner (${pageOwnerEmail}) for ${pagePath} matched no active account — lead routed normally.`,
        );
      }
    }

    // 1. The hard rule — one account takes every lead. Only an existing,
    //    unbanned account; otherwise the routing below carries on as usual.
    const hardRuleEmail = allLeadsOwnerEmail();
    if (!assignedAgent && hardRuleEmail) {
      const [owner] = await db
        .select()
        .from(users)
        .where(
          and(
            sql`lower(trim(${users.email})) = ${hardRuleEmail}`,
            ne(users.isBanned, true),
          ),
        )
        .limit(1);

      if (owner) {
        assignedAgent = { ...owner, _id: owner.id };
        assignmentMethod = "hard-rule";
      } else {
        console.warn(
          `[lead-routing] ALL_LEADS_OWNER_EMAIL (${hardRuleEmail}) matched no active account — lead routed normally.`,
        );
      }
    }

    // 1a. Direct assignment — only honoured if the id resolves to a real
    //     user whose role can actually own leads. Never trust the client
    //     value blindly; an invalid id silently falls back to round-robin.
    if (!assignedAgent && data.assignedAgentId) {
      const [directAgent] = await db
        .select()
        .from(users)
        .where(and(eq(users.id, data.assignedAgentId), holdsRole(SALES_ROLES)))
        .limit(1);

      if (directAgent) {
        assignedAgent = {
          ...directAgent,
          _id: directAgent.id,
        };
        assignmentMethod = "direct";
      }
    }

    // 1b. Rep link — the code names a company email; honoured only while that
    //     account holds a sales position. Anything else falls through.
    const repCode = normaliseRepCode(data.repCode);
    if (!assignedAgent && repCode) {
      const [repAgent] = await db
        .select()
        .from(users)
        .where(
          and(
            // Exact, not ilike: a code may hold "_", which ilike reads as a
            // wildcard.
            sql`lower(trim(${users.email})) = ${repLinkEmail(repCode)}`,
            holdsRole(SALES_ROLES),
          ),
        )
        .limit(1);

      if (repAgent) {
        assignedAgent = {
          ...repAgent,
          _id: repAgent.id,
        };
        assignmentMethod = "rep-link";
      }
    }

    // 1b2. Page rotation — the page's leads are shared across everyone in a
    //      sales position, in weighted cycles. Anyone held out of every
    //      rotation stays out; an empty pool falls through to the routing
    //      below.
    const pageRotation = pageRotationFor(pagePath);
    if (!assignedAgent && pageRotation) {
      const salesTeam = await db
        .select()
        .from(users)
        .where(holdsRole(SALES_ROLES))
        .orderBy(asc(users.name));

      const pool = salesTeam
        .filter((member) => !isHeldOutOfRotations(member.email))
        .map((member) => ({
          ...member,
          _id: member.id,
          weight: pageRotationWeight(pageRotation, member.email),
        }));

      for (const email of Object.keys(pageRotation.weights)) {
        if (!pool.some((m) => m.email.trim().toLowerCase() === email)) {
          console.warn(
            `[lead-routing] page rotation for ${pageRotation.path}: ${email} is not an active sales account — their weighted share is skipped.`,
          );
        }
      }

      if (pool.length > 0) {
        // The page's earlier rotation leads, oldest first. Each counts for
        // whoever the rotation gave it to, even if reassigned by hand since.
        const history = await db
          .select({
            assignedToId: requests.assignedToId,
            statusHistory: requests.statusHistory,
            createdAt: requests.createdAt,
            pageUrl: requests.pageUrl,
          })
          .from(requests)
          .where(eq(requests.assignmentMethod, "page-rotation"))
          .orderBy(desc(requests.createdAt))
          .limit(PAGE_ROTATION_LOOKBACK);

        const turns = history
          .filter(
            (lead) =>
              pageRotationFor(pagePathFromUrl(lead.pageUrl)) === pageRotation,
          )
          .reverse()
          .map((lead) => rotationTurnOwner(lead))
          .filter((id): id is string => Boolean(id));

        const next = pickNextInWeightedCycle(pool, turns);
        if (next) {
          assignedAgent = next;
          assignmentMethod = "page-rotation";
        }
      } else {
        console.warn(
          `[lead-routing] page rotation for ${pageRotation.path} found no active sales account — lead routed normally.`,
        );
      }
    }

    // 1c. Country routing — a destination market with a named owner skips the
    //     rotation entirely. Matched case-insensitively on email, and gated on
    //     the same can-own-leads check as a direct assignment. An owner who is
    //     missing or banned falls through to the round-robin rather than
    //     leaving the lead unassigned.
    if (!assignedAgent) {
      const ownerEmail = b2cCountryLeadOwner(data.countryOfImport);

      if (ownerEmail) {
        const [countryOwner] = await db
          .select()
          .from(users)
          .where(and(ilike(users.email, ownerEmail), takesB2cLeads()))
          .limit(1);

        if (countryOwner) {
          assignedAgent = {
            ...countryOwner,
            _id: countryOwner.id,
          };
          assignmentMethod = "country";
        }
      }
    }

    if (!assignedAgent) {
      // The rotation pool: active B2C Sales and Sales members.
      const staffMembers = await db
        .select()
        .from(users)
        .where(takesB2cLeads())
        .orderBy(asc(users.name));

      // Anyone held out of every rotation (ROTATION_EXCLUDED — Amy) never
      // takes a turn, even if that empties the pool.
      const eligible = staffMembers.filter(
        (staff) => !isHeldOutOfRotations(staff.email),
      );

      // Drop country owners out of the rotation — they are reached by their
      // market, not by their turn. Guarded against emptying the pool: if every
      // Sales member happens to own a country, a rotation with everyone in it
      // beats no rotation at all.
      const rotationPool = eligible.filter(
        (staff) => !COUNTRY_OWNER_EMAILS.has(staff.email.toLowerCase()),
      );

      const mappedStaffMembers = (
        rotationPool.length > 0 ? rotationPool : eligible
      ).map((staff) => ({
        ...staff,
        _id: staff.id,
      }));

      if (mappedStaffMembers.length > 0) {
        // The recent rotation leads, and only those: a page-owner, hard-rule,
        // direct, rep-link or country lead, or one a consultant created from
        // a KYC ("manual"), is nobody's turn. Each counts for whoever the
        // rotation gave it to, even if it has since been reassigned by hand
        // (rotationTurnOwner); a discarded draft or a deleted lead leaves no
        // row, so that turn goes back to the person who lost it.
        const rotationLeads = await db
          .select({
            assignedToId: requests.assignedToId,
            statusHistory: requests.statusHistory,
            createdAt: requests.createdAt,
          })
          .from(requests)
          .where(eq(requests.assignmentMethod, "round-robin"))
          .orderBy(desc(requests.createdAt))
          .limit(ROTATION_LOOKBACK);

        assignedAgent = pickNextInRotation(
          mappedStaffMembers,
          lastRotationTurns(rotationLeads),
        );
      }
      // No else: with no Sales member to take it the lead stays unassigned and
      // falls to the Providence Support inbox below. The previous fallback
      // reached for any admin and then, failing that, literally the first row
      // in the user table — which could hand a lead to a signed-up customer.
    }

    // Standardize the agent data for the DB and frontend return
    const agentData = {
      id: assignedAgent?.id || null,
      _id: assignedAgent?.id || null,
      name: assignedAgent?.name || "Providence Support",
      email: assignedAgent?.email || "info@providenceauto.uk.com",
      image: await getAgentPhotoUrl(assignedAgent?.id, assignedAgent?.image),
    };

    // 2. Create the database record, appending the assigned agent's details.
    //    Marked as a draft until the customer submits contact preferences —
    //    drafts are hidden from the admin pipeline and purged if abandoned.
    // Strip the routing hint before persisting — it's an input, not a
    // Request field (assignmentMethod records the outcome instead).
    const {
      assignedAgentId: _assignedAgentId,
      repCode: _repCode,
      landingUrl,
      pageUrl,
      referrer,
      ...requestData
    } = data;

    const newRequestId = crypto.randomUUID();

    const [newRequest] = await db
      .insert(requests)
      .values({
        id: newRequestId,
        make: requestData.make,
        vehicleModel: requestData.vehicle_model,
        condition: requestData.condition,
        yearFrom: requestData.yearFrom ? Number(requestData.yearFrom) : null,
        yearTo: requestData.yearTo ? Number(requestData.yearTo) : null,
        mileage: requestData.mileage || null,
        specs: requestData.specs || null,
        exteriorColor: requestData.exteriorColor || null,
        interiorColor: requestData.interiorColor || null,
        grade: requestData.grade || null,
        steering: requestData.steering || null,
        isUpcomingVehicle: requestData.isUpcomingVehicle === true,
        vehicleType: leadVehicleType(data),
        name: requestData.name,
        email: requestData.email,
        countryCode: requestData.countryCode,
        phone: requestData.phone,
        countryOfImport: requestData.countryOfImport,
        budgetAmount: Number.isFinite(requestData.budgetAmount)
          ? (requestData.budgetAmount as number)
          : null,
        budgetCurrency: requestData.budgetCurrency || null,
        importTimeline: requestData.importTimeline || null,
        source: requestData.source || null,
        landingUrl: cleanAttributionUrl(landingUrl),
        pageUrl: cleanAttributionUrl(pageUrl),
        referrer: cleanAttributionUrl(referrer),
        // The rep code the browser sent, matched or not: a lead that arrived
        // with "shiraz" and still went to the rotation is a different problem
        // from one that arrived with nothing.
        repCode,
        gclid: requestData.gclid || null,
        fbclid: requestData.fbclid || null,
        fbc: requestData.fbc || null,
        fbp: requestData.fbp || null,
        assignedToId: agentData.id,
        assignedToName: agentData.name,
        assignmentMethod,
        isDraft: true,
        dossierIds: [],
        contactMethods: [],
        contactDays: [],
        statusHistory: [],
        documents: [],
        createdAt: new Date(),
        updatedAt: new Date(),
      })
      .returning();

    const requestId = newRequest.id;

    // Return the structure the Client Component needs to render the
    // contact-preferences step with the assigned agent's details.
    return {
      success: true,
      message: "Request saved successfully!",
      requestId: requestId,
      agent: agentData,
    };
  } catch (error) {
    const err = error as Error;
    console.error("Database Error:", err);
    return {
      success: false,
      message: err.message || "Failed to save request",
    };
  }
}

/**
 * Step 3 of the inquiry form. Saves how/when the customer wants to be
 * contacted, computes a concrete reminder instant, sets the follow-up timer,
 * and only now fires the staff alert + the agent-styled customer thank-you.
 */
export async function submitContactPreferences(input: {
  requestId: string;
  contactMethods: string[];
  contactDays: string[];
  contactTimeWindow: string;
  contactTimezone: string;
  contactTimezoneLabel?: string;
}) {
  try {
    await connectToDatabase();

    const [request] = await db
      .select()
      .from(requests)
      .where(eq(requests.id, input.requestId))
      .limit(1);

    if (!request) {
      return { success: false, message: "Inquiry not found" };
    }

    // 1. Compute the concrete instant the customer wants to be reached.
    //    contactTimeWindow may now hold several comma-separated windows
    //    (the customer can pick more than one). Anchor the reminder to the
    //    EARLIEST selected window so we reach out at the start of their
    //    availability rather than letting getWindow() fall back to Morning.
    const earliestWindow =
      TIME_WINDOWS.filter((w) =>
        input.contactTimeWindow.includes(w.label),
      ).sort((a, b) => a.startHour - b.startHour)[0]?.label ||
      input.contactTimeWindow;
    const preferredContactAt = computePreferredContactAt(
      input.contactDays,
      earliestWindow,
      input.contactTimezone,
    );

    // 2. Persist preferences + wire the existing follow-up reminder so the
    //    countdown ring lights up automatically in the dashboard.
    interface StatusHistoryItem {
      id?: string;
      _id?: string;
      action: string;
      performedBy: string;
      date: string;
      comment?: string;
    }
    const currentStatusHistory =
      (request.statusHistory as StatusHistoryItem[]) || [];
    const newHistoryId = crypto.randomUUID();
    const updatedStatusHistory = [
      ...currentStatusHistory,
      {
        id: newHistoryId,
        _id: newHistoryId,
        action: "Contact preferences submitted",
        performedBy: "Customer (Inquiry Form)",
        date: new Date().toISOString(),
        comment: `Prefers ${input.contactMethods.join(", ")} · ${input.contactTimeWindow} · ${input.contactDays.join(", ")} — reminder set for ${formatInIST(preferredContactAt)}`,
      },
    ];

    await db
      .update(requests)
      .set({
        contactMethods: input.contactMethods,
        contactDays: input.contactDays,
        contactTimeWindow: input.contactTimeWindow,
        contactTimezone: input.contactTimezone,
        contactTimezoneLabel: input.contactTimezoneLabel || null,
        preferredContactAt: preferredContactAt,
        followUpAt: preferredContactAt,
        followUpSetAt: new Date(),
        isDraft: false, // promote from draft → live lead
        statusHistory: updatedStatusHistory,
        updatedAt: new Date(),
      })
      .where(eq(requests.id, input.requestId));

    // 2b. Report the raw lead to Meta.
    //
    //     Meta has no negative event and no way to be told a lead was junk.
    //     The only quality signal it understands is the RATIO between raw
    //     leads and qualified ones, which is why its CRM guidance is to send
    //     "a minimum of two stages ... including the raw lead event". Without
    //     this denominator, the QualifiedLead events uploaded later carry no
    //     information: every lead looks qualified.
    //
    //     Off by default, because the GTM container may already fire a
    //     browser-side Lead pixel and two Lead events for one lead would
    //     inflate the denominator instead. Turn it on once you have either
    //     confirmed no browser Lead exists, or set that pixel's eventID to the
    //     request id so Meta deduplicates the pair.
    if (
      process.env.META_SEND_LEAD_ON_SUBMIT === "true" &&
      !request.metaLeadSentAt
    ) {
      try {
        const result = await sendMetaConversion(request, LEAD_EVENT, {
          eventId: request.id,
        });
        if (result.ok) {
          await db
            .update(requests)
            .set({ metaLeadSentAt: new Date() })
            .where(eq(requests.id, request.id));
        }
      } catch (error) {
        // Never let an ad platform block a customer's submission.
        console.error(
          `[CONVERSIONS] Raw lead upload failed for ${request.id}:`,
          error,
        );
      }
    }

    // 3. Resolve the assigned agent for the alert + the from-the-rep email.
    const fallbackAgent = {
      name: "Providence Support",
      email: "info@providenceauto.uk.com",
      // No photo rather than someone else's: EmailAvatar falls back to the
      // Providence mark, which is honest where a stranger's headshot is not.
      image: "",
      whatsappNumber: "",
    };
    let agent = {
      ...fallbackAgent,
      name: request.assignedToName || fallbackAgent.name,
    };
    const assignedToId = request.assignedToId;
    if (assignedToId) {
      const user = await db.query.users.findFirst({
        where: (users, { eq }) => eq(users.id, assignedToId),
      });
      if (user) {
        agent = {
          name: user.name || agent.name,
          email: user.email || fallbackAgent.email,
          image: await getAgentPhotoUrl(user.id, user.image),
          whatsappNumber: user.whatsappNumber || fallbackAgent.whatsappNumber,
        };
      }
    }

    // 4. Now fire both emails (deferred until this point on purpose).
    await Promise.allSettled([
      emailService.sendContactScheduledConfirmation(request.email, {
        userName: request.name,
        make: request.make,
        model: request.vehicleModel,
        requestId: input.requestId,
        agent,
        contactMethods: input.contactMethods,
        contactDays: input.contactDays,
        contactTimeWindow: input.contactTimeWindow,
        contactTimezoneLabel:
          input.contactTimezoneLabel || input.contactTimezone,
        destinationCountry: request.countryOfImport || undefined,
        vehicleType: request.vehicleType,
      }),
      emailService.sendStaffAlert(
        agent.email,
        {
          vehicleType: request.vehicleType,
          make: request.make,
          vehicle_model: request.vehicleModel,
          // The grade and hand change which car the agent is quoting, so
          // they belong in the alert rather than only in the admin table.
          grade: request.grade || undefined,
          steering: request.steering || undefined,
          name: request.name,
          email: request.email,
          countryCode: request.countryCode,
          phone: request.phone,
          countryOfImport: request.countryOfImport,
          budget: formatBudget(
            request.budgetAmount,
            request.budgetCurrency ?? undefined,
          ),
          importTimeline: request.importTimeline || undefined,
          contactMethods: input.contactMethods,
          contactDays: input.contactDays,
          contactTimeWindow: input.contactTimeWindow,
          preferredContactIST: formatInIST(preferredContactAt),
          contactTimezoneLabel:
            input.contactTimezoneLabel || input.contactTimezone,
        },
        input.requestId,
      ),
    ]);

    // 5. Hand the success screen a few guides for their destination country so
    //    the form doesn't dead-end. Mapped here rather than imported into the
    //    form, which would drag the whole blog registry into the client bundle.
    const suggestedGuides = getSuggestedPosts({
      destinationCountry: request.countryOfImport || undefined,
      limit: 3,
    }).map((p) => ({
      title: p.title,
      excerpt: p.excerpt,
      href: `${BLOG_BASE_PATH}/${p.slug}`,
      readingTimeMins: p.readingTimeMins,
    }));

    return {
      success: true,
      message: "Preferences saved",
      suggestedGuides,
      destinationCountry: request.countryOfImport || "",
    };
  } catch (error) {
    const err = error as Error;
    console.error("Contact Preferences Error:", err);
    return {
      success: false,
      message: err.message || "Failed to save preferences",
    };
  }
}
