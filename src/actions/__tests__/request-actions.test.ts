import { eq } from "drizzle-orm";
import { beforeEach, describe, expect, it, type Mock, vi } from "vitest";
import { db as dbClient, requests, users } from "@/db";
import { emailService } from "@/lib/email";
import { submitCarRequest, submitContactPreferences } from "../request-actions";

// The @/db module is fully mocked below; alias the imported client to a
// permissive mock shape so the thenable/query mocks type-check.
type MockedDb = Record<string, Mock> & {
  query: Record<string, Record<string, Mock>>;
};
const db = dbClient as unknown as MockedDb;

// Mock database
vi.mock("@/db", () => {
  const mockDb = {
    select: vi.fn().mockReturnThis(),
    from: vi.fn().mockReturnThis(),
    where: vi.fn().mockReturnThis(),
    orderBy: vi.fn().mockReturnThis(),
    limit: vi.fn().mockReturnThis(),
    insert: vi.fn().mockReturnThis(),
    values: vi.fn().mockReturnThis(),
    update: vi.fn().mockReturnThis(),
    set: vi.fn().mockReturnThis(),
    returning: vi.fn().mockReturnThis(),
    then: vi.fn((onFulfilled) => onFulfilled([])),
    query: {
      requests: {
        findFirst: vi.fn(),
      },
      users: {
        findFirst: vi.fn(),
      },
    },
  };
  return {
    db: mockDb,
    requests: {
      id: "requests_id_col",
      assignmentMethod: "requests_assignmentMethod_col",
      createdAt: "requests_createdAt_col",
      pageUrl: "requests_pageUrl_col",
    },
    users: {
      id: "users_id_col",
      email: "users_email_col",
      role: "users_role_col",
      name: "users_name_col",
      isBanned: "users_is_banned_col",
    },
  };
});

vi.mock("@/lib/email", () => ({
  emailService: {
    sendCustomerConfirmation: vi.fn().mockResolvedValue(true),
    sendStaffAlert: vi.fn().mockResolvedValue(true),
    sendContactScheduledConfirmation: vi.fn().mockResolvedValue(true),
  },
}));

vi.mock("@/lib/mongoose", () => ({
  default: vi.fn().mockResolvedValue(true),
}));

// The all-leads hard rule (ALL_LEADS_OWNER_EMAIL) is off by default here so
// the tests below exercise the routing it sits in front of; its own tests
// switch it on.
const routing = vi.hoisted(() => ({ owner: null as string | null }));
vi.mock("@/lib/lead-routing", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/lead-routing")>()),
  allLeadsOwnerEmail: () => routing.owner,
}));

describe("request-actions", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    routing.owner = null;
  });

  describe("submitCarRequest — the Hilux India page rotation", () => {
    const team = [
      {
        id: "abd",
        name: "Abdallah",
        email: "abdallah@providenceauto.uk.com",
        role: "B2B Sales",
      },
      {
        id: "amy",
        name: "Amy",
        email: "amy@providenceauto.uk.com",
        role: "Sales",
      },
      {
        id: "chat",
        name: "Chathuranga",
        email: "Chathuranga@providenceauto.uk.com",
        role: "B2C Sales",
      },
      {
        id: "kisal",
        name: "Kisal",
        email: "kisal@providenceauto.uk.com",
        role: "B2C Sales",
      },
      {
        id: "shaq",
        name: "Shaqeeq Shahiq",
        email: "shaq@providenceauto.uk.com",
        role: "B2B Sales",
      },
    ];
    const CAR =
      "https://www.providenceauto.co.uk/b2c/gallery/toyota-hilux-2026-india";
    const lead = (pageUrl: string) => ({
      make: "Toyota",
      vehicle_model: "Hilux",
      condition: "New",
      name: "Hilux Customer",
      email: "hilux@test.com",
      countryCode: "KE",
      phone: "+254700000000",
      countryOfImport: "Kenya",
      pageUrl,
    });
    type Row = {
      assignedToId: string;
      statusHistory: unknown[];
      createdAt: Date;
      pageUrl: string;
    };
    const row = (assignedToId: string, minute: number, pageUrl = CAR): Row => ({
      assignedToId,
      statusHistory: [],
      createdAt: new Date(Date.UTC(2026, 11, 2, 9, minute)),
      pageUrl,
    });
    const next = async (rows: Row[], pageUrl = CAR) => {
      vi.mocked(db.then)
        .mockImplementationOnce((onFulfilled) => onFulfilled(team)) // sales team
        .mockImplementationOnce((onFulfilled) => onFulfilled(rows)) // history
        .mockImplementationOnce((onFulfilled) => onFulfilled([{ id: "r" }]));
      const result = await submitCarRequest(lead(pageUrl));
      return result.agent?.id ?? "";
    };

    it("gives Kisal and Chathuranga two leads a cycle and everyone else one, never Amy", async () => {
      const rows: Row[] = [];
      const order: string[] = [];
      for (let i = 0; i < 12; i++) {
        const id = await next([...rows]);
        order.push(id);
        rows.unshift(row(id, i));
      }
      expect(order).toEqual([
        "abd",
        "chat",
        "kisal",
        "shaq",
        "chat",
        "kisal",
        "abd",
        "chat",
        "kisal",
        "shaq",
        "chat",
        "kisal",
      ]);
      expect(db.values).toHaveBeenCalledWith(
        expect.objectContaining({ assignmentMethod: "page-rotation" }),
      );
    });

    it("covers the car page's import-to pages, which share one cycle", async () => {
      const rows = [
        row("abd", 0, `${CAR}/import-to-kenya`),
        row("chat", 1, `${CAR}?rep=`),
      ].reverse();
      expect(await next(rows, `${CAR}/import-to-jamaica`)).toBe("kisal");
    });

    it("ignores page-rotation leads from other pages", async () => {
      const rows = [
        row("abd", 0, "https://www.providenceauto.co.uk/b2c/gallery/other-car"),
      ];
      expect(await next(rows)).toBe("abd");
    });

    it("lets a rep link keep the customer", async () => {
      const shaq = team[4];
      vi.mocked(db.then)
        .mockImplementationOnce((onFulfilled) => onFulfilled([shaq])) // rep
        .mockImplementationOnce((onFulfilled) => onFulfilled([{ id: "r" }]));
      const result = await submitCarRequest({ ...lead(CAR), repCode: "shaq" });
      expect(result.agent?.id).toBe("shaq");
      expect(db.values).toHaveBeenCalledWith(
        expect.objectContaining({ assignmentMethod: "rep-link" }),
      );
    });
  });

  describe("submitCarRequest — the all-leads hard rule", () => {
    const amy = {
      id: "amy-1",
      name: "Amy",
      email: "amy@providenceauto.uk.com",
      role: "Sales",
      isBanned: false,
    };
    const lead = {
      make: "Lexus",
      vehicle_model: "LX 500d",
      condition: "Used",
      name: "Hard Rule Customer",
      email: "hardrule@test.com",
      countryCode: "IE",
      phone: "+353871234567",
      countryOfImport: "Ireland",
    };

    it("gives Amy the lead ahead of a profile-page pin and a rep link", async () => {
      routing.owner = "amy@providenceauto.uk.com";
      vi.mocked(db.then)
        .mockImplementationOnce((onFulfilled) => onFulfilled([amy])) // Amy
        .mockImplementationOnce((onFulfilled) => onFulfilled([{ id: "r" }]));

      const result = await submitCarRequest({
        ...lead,
        assignedAgentId: "agent-123",
        repCode: "shaq",
      });

      expect(result.agent?.id).toBe("amy-1");
      expect(db.then).toHaveBeenCalledTimes(2);
      expect(db.values).toHaveBeenCalledWith(
        expect.objectContaining({
          assignedToId: "amy-1",
          assignmentMethod: "hard-rule",
        }),
      );
    });

    it("routes normally when Amy's account cannot be found", async () => {
      routing.owner = "amy@providenceauto.uk.com";
      const shaq = { id: "shaq-1", name: "Shaq", role: "Sales" };
      vi.mocked(db.then)
        .mockImplementationOnce((onFulfilled) => onFulfilled([])) // no Amy
        .mockImplementationOnce((onFulfilled) => onFulfilled([shaq])) // rep
        .mockImplementationOnce((onFulfilled) => onFulfilled([{ id: "r" }]));

      const result = await submitCarRequest({ ...lead, repCode: "shaq" });

      expect(result.agent?.id).toBe("shaq-1");
      expect(db.values).toHaveBeenCalledWith(
        expect.objectContaining({ assignmentMethod: "rep-link" }),
      );
    });
  });

  describe("submitCarRequest — Amy (business instruction 2026-11-12)", () => {
    const amy = {
      id: "amy-1",
      name: "Amy",
      email: "amy@providenceauto.uk.com",
      role: "Sales",
      isBanned: false,
    };
    const lead = {
      make: "Lexus",
      vehicle_model: "LX 600",
      condition: "New",
      name: "LHD Customer",
      email: "lhd@test.com",
      countryCode: "DE",
      phone: "+4915112345678",
      countryOfImport: "Germany",
    };

    it("gives Amy every lead sent from /japanese-luxury-cars-lhd", async () => {
      vi.mocked(db.then)
        .mockImplementationOnce((onFulfilled) => onFulfilled([amy])) // Amy
        .mockImplementationOnce((onFulfilled) => onFulfilled([{ id: "r" }]));

      const result = await submitCarRequest({
        ...lead,
        repCode: "shaq",
        pageUrl:
          "https://www.providenceauto.co.uk/japanese-luxury-cars-lhd?rep=shaq",
      });

      expect(result.agent?.id).toBe("amy-1");
      expect(db.then).toHaveBeenCalledTimes(2);
      expect(db.values).toHaveBeenCalledWith(
        expect.objectContaining({
          assignedToId: "amy-1",
          assignmentMethod: "page-owner",
        }),
      );
    });

    it("never gives Amy a rotation turn, even first alphabetically", async () => {
      const bob = {
        id: "bob-1",
        name: "Bob",
        email: "bob@providenceauto.uk.com",
        role: "Sales",
      };
      vi.mocked(db.then)
        .mockImplementationOnce((onFulfilled) => onFulfilled([amy, bob])) // pool
        .mockImplementationOnce((onFulfilled) => onFulfilled([])) // last lead
        .mockImplementationOnce((onFulfilled) => onFulfilled([{ id: "r" }]));

      const result = await submitCarRequest({
        ...lead,
        pageUrl: "https://www.providenceauto.co.uk/b2c/gallery/lexus-lx-600",
      });

      expect(result.agent?.id).toBe("bob-1");
    });

    it("leaves the lead unassigned rather than rotate it to Amy alone", async () => {
      vi.mocked(db.then)
        .mockImplementationOnce((onFulfilled) => onFulfilled([amy])) // pool
        .mockImplementationOnce((onFulfilled) => onFulfilled([{ id: "r" }]));

      const result = await submitCarRequest(lead);

      expect(result.agent?.id).toBeNull();
      expect(result.agent?.name).toBe("Providence Support");
    });
  });

  describe("submitCarRequest", () => {
    it("should assign a specified agent directly if valid", async () => {
      const mockAgent = {
        id: "agent-123",
        name: "John Doe",
        role: "Sales",
        isBanned: false,
      };
      const mockResultRequest = { id: "new-req-id" };

      vi.mocked(db.then)
        .mockImplementationOnce((onFulfilled) => onFulfilled([mockAgent])) // users select
        .mockImplementationOnce((onFulfilled) =>
          onFulfilled([mockResultRequest]),
        ); // requests insert

      const result = await submitCarRequest({
        make: "Toyota",
        vehicle_model: "Supra",
        condition: "Used",
        name: "Test Customer",
        email: "customer@test.com",
        countryCode: "GB",
        phone: "+441234567",
        countryOfImport: "Ireland",
        assignedAgentId: "agent-123",
      });

      expect(result.success).toBe(true);
      expect(result.agent?.id).toBe("agent-123");
      expect(result.agent?.name).toBe("John Doe");
    });

    it("should use round-robin assignment alphabetically if no agent is specified", async () => {
      const mockSalesMembers = [
        {
          id: "sales-1",
          name: "Alice",
          email: "alice@providenceauto.uk.com",
          role: "Sales",
        },
        {
          id: "sales-2",
          name: "Bob",
          email: "bob@providenceauto.uk.com",
          role: "Sales",
        },
      ];
      const mockLastRequest = { id: "req-old", assignedToId: "sales-1" };
      const mockResultRequest = { id: "new-req-id" };

      vi.mocked(db.then)
        .mockImplementationOnce((onFulfilled) => onFulfilled(mockSalesMembers)) // staff list select
        .mockImplementationOnce((onFulfilled) => onFulfilled([mockLastRequest])) // last request select
        .mockImplementationOnce((onFulfilled) =>
          onFulfilled([mockResultRequest]),
        ); // request insert

      const result = await submitCarRequest({
        make: "Tesla",
        vehicle_model: "Model Y",
        condition: "New",
        name: "Alice Customer",
        email: "customer2@test.com",
        countryCode: "IE",
        phone: "+353123456",
        countryOfImport: "Ireland",
      });

      expect(result.success).toBe(true);
      expect(result.agent?.id).toBe("sales-2");
      expect(result.agent?.name).toBe("Bob");
    });

    it("rotates a Cyprus B2C lead instead of routing it to Shaq", async () => {
      // Every B2C lead goes to B2C Sales (business instruction 2026-10-14);
      // the Cyprus/Malta owner now applies to dealer inquiries only. So no
      // owner lookup runs: the staff list, the last rotation lead, the insert.
      const mockSalesMembers = [
        {
          id: "chathuranga-1",
          name: "Chathuranga",
          email: "chathuranga@providenceauto.uk.com",
          role: "B2C Sales",
        },
      ];

      vi.mocked(db.then)
        .mockImplementationOnce((onFulfilled) => onFulfilled(mockSalesMembers))
        .mockImplementationOnce((onFulfilled) => onFulfilled([]))
        .mockImplementationOnce((onFulfilled) => onFulfilled([{ id: "r" }]));

      const result = await submitCarRequest({
        make: "Toyota",
        vehicle_model: "Land Cruiser",
        condition: "Used",
        name: "Cyprus Customer",
        email: "customer3@test.com",
        countryCode: "CY",
        phone: "+35799123456",
        countryOfImport: "Cyprus",
      });

      expect(result.success).toBe(true);
      expect(result.agent?.id).toBe("chathuranga-1");
      expect(db.then).toHaveBeenCalledTimes(3);
    });

    it("keeps a country owner out of the general rotation", async () => {
      // Shaq holds the Sales role so he is assignable, but owning Cyprus means
      // he must not also take his turn on non-Cyprus leads.
      const mockSalesMembers = [
        {
          id: "sales-1",
          name: "Alice",
          email: "alice@providenceauto.uk.com",
          role: "Sales",
        },
        {
          id: "shaq-1",
          name: "Shaqeeq Shahiq",
          email: "shaq@providenceauto.uk.com",
          role: "Sales",
        },
        {
          id: "sales-2",
          name: "Zoe",
          email: "zoe@providenceauto.uk.com",
          role: "Sales",
        },
      ];

      vi.mocked(db.then)
        .mockImplementationOnce((onFulfilled) => onFulfilled(mockSalesMembers)) // staff list
        .mockImplementationOnce((onFulfilled) =>
          onFulfilled([{ id: "req-old", assignedToId: "sales-1" }]),
        ) // last rotation lead was Alice
        .mockImplementationOnce((onFulfilled) => onFulfilled([{ id: "r" }]));

      const result = await submitCarRequest({
        make: "Toyota",
        vehicle_model: "Corolla",
        condition: "Used",
        name: "Kenya Customer",
        email: "customer7@test.com",
        countryCode: "KE",
        phone: "+254700000000",
        countryOfImport: "Kenya",
      });

      // Alphabetically Shaq follows Alice, but he is excluded, so the turn
      // passes to Zoe rather than to him.
      expect(result.agent?.id).toBe("sales-2");
      expect(result.agent?.name).toBe("Zoe");
    });

    it("still rotates when every Sales member owns a country", async () => {
      // Degenerate case: filtering would empty the pool, so the unfiltered list
      // is used rather than dropping through to the admin fallback.
      const mockSalesMembers = [
        {
          id: "shaq-1",
          name: "Shaqeeq Shahiq",
          email: "shaq@providenceauto.uk.com",
          role: "Sales",
        },
      ];

      vi.mocked(db.then)
        .mockImplementationOnce((onFulfilled) => onFulfilled(mockSalesMembers))
        .mockImplementationOnce((onFulfilled) => onFulfilled([]))
        .mockImplementationOnce((onFulfilled) => onFulfilled([{ id: "r" }]));

      const result = await submitCarRequest({
        make: "Honda",
        vehicle_model: "Fit",
        condition: "Used",
        name: "Fallback Customer",
        email: "customer8@test.com",
        countryCode: "GB",
        phone: "+447000000000",
        countryOfImport: "United Kingdom",
      });

      expect(result.success).toBe(true);
      expect(result.agent?.id).toBe("shaq-1");
    });

    it("keeps a profile-page lead with the member chosen, B2B Sales included", async () => {
      // The customer picked this person, so the lead stays with them whatever
      // their position (business instruction 2026-10-14).
      const mockAgent = {
        id: "agent-123",
        name: "John Doe",
        role: "B2B Sales",
        isBanned: false,
      };

      vi.mocked(db.then)
        .mockImplementationOnce((onFulfilled) => onFulfilled([mockAgent])) // direct lookup
        .mockImplementationOnce((onFulfilled) => onFulfilled([{ id: "r" }]));

      const result = await submitCarRequest({
        make: "Nissan",
        vehicle_model: "Qashqai",
        condition: "Used",
        name: "Profile Customer",
        email: "customer6@test.com",
        countryCode: "CY",
        phone: "+35799333333",
        countryOfImport: "Cyprus",
        assignedAgentId: "agent-123",
      });

      expect(result.agent?.id).toBe("agent-123");
    });

    describe("shared between Chathuranga and Kisal", () => {
      const chathuranga = {
        id: "chat-1",
        name: "Chathuranga",
        email: "chathuranga@providenceauto.uk.com",
        role: "B2C Sales",
      };
      const kisal = {
        id: "kisal-1",
        name: "Kisal",
        email: "kisal@example.com",
        role: "B2C Sales",
      };
      const lead = {
        make: "Toyota",
        vehicle_model: "Alphard",
        condition: "Used",
        name: "Shared Customer",
        email: "shared@test.com",
        countryCode: "GB",
        phone: "+447000000000",
        countryOfImport: "United Kingdom",
      };
      type Row = {
        assignedToId: string | null;
        statusHistory: unknown[];
        createdAt: Date;
      };
      const row = (assignedToId: string, minute: number): Row => ({
        assignedToId,
        statusHistory: [],
        createdAt: new Date(Date.UTC(2026, 10, 25, 9, minute)),
      });
      const next = async (rows: Row[]) => {
        vi.mocked(db.then)
          .mockImplementationOnce((onFulfilled) =>
            onFulfilled([chathuranga, kisal]),
          )
          .mockImplementationOnce((onFulfilled) => onFulfilled(rows))
          .mockImplementationOnce((onFulfilled) => onFulfilled([{ id: "r" }]));
        return (await submitCarRequest(lead)).agent?.id ?? "";
      };

      it("splits a run of leads evenly, Kisal first as the newcomer", async () => {
        const rows = [row("chat-1", 0)];
        const order: string[] = [];
        for (let i = 1; i <= 6; i++) {
          const id = await next([...rows]);
          order.push(id);
          rows.unshift(row(id, i));
        }
        expect(order).toEqual([
          "kisal-1",
          "chat-1",
          "kisal-1",
          "chat-1",
          "kisal-1",
          "chat-1",
        ]);
      });

      it("leaves Chathuranga's turn used when that lead is reassigned", async () => {
        const moved: Row = {
          ...row("shaq-1", 2),
          statusHistory: [
            {
              action: "Reassigned: Chathuranga → Shaqeeq Shahiq",
              previousOwnerId: "chat-1",
            },
          ],
        };
        expect(await next([moved, row("kisal-1", 1)])).toBe("kisal-1");
      });

      it("leaves Kisal's turn used when that lead moves to Chathuranga", async () => {
        const moved: Row = {
          ...row("chat-1", 2),
          statusHistory: [
            {
              action: "Reassigned: Kisal → Chathuranga",
              previousOwnerId: "kisal-1",
            },
          ],
        };
        expect(await next([moved, row("chat-1", 1)])).toBe("chat-1");
      });

      it("is not knocked back to the first name by someone outside the pair", async () => {
        // Reassigned before the history recorded ids. Kisal is the one who
        // has waited longest, wherever the newest lead now sits.
        expect(
          await next([row("shaq-1", 3), row("chat-1", 2), row("kisal-1", 1)]),
        ).toBe("kisal-1");
      });

      it("counts only rotation leads, so a KYC-made lead is nobody's turn", async () => {
        await next([]);
        const wheres = vi.mocked(db.where).mock.calls.map(([w]) => w);
        expect(wheres).toContainEqual(
          eq(requests.assignmentMethod, "round-robin"),
        );
      });
    });

    it("gives a rep-link lead to the salesperson who shared it", async () => {
      // ?rep=shaq on any page: the lead goes to Shaq, whatever his position,
      // and is recorded as a rep-link assignment so the rotation skips it.
      const shaq = {
        id: "shaq-1",
        name: "Shaqeeq Shahiq",
        email: "shaq@providenceauto.uk.com",
        role: "B2B Sales",
      };

      vi.mocked(db.then)
        .mockImplementationOnce((onFulfilled) => onFulfilled([shaq])) // rep lookup
        .mockImplementationOnce((onFulfilled) => onFulfilled([{ id: "r" }]));

      const result = await submitCarRequest({
        make: "Lexus",
        vehicle_model: "LX 500d",
        condition: "Used",
        name: "Rep Link Customer",
        email: "customer10@test.com",
        countryCode: "IE",
        phone: "+353871234567",
        countryOfImport: "Ireland",
        repCode: " Shaq ",
      });

      expect(result.agent?.id).toBe("shaq-1");
      expect(db.then).toHaveBeenCalledTimes(2);
      expect(db.values).toHaveBeenCalledWith(
        expect.objectContaining({
          assignedToId: "shaq-1",
          assignmentMethod: "rep-link",
        }),
      );
      // The code is kept on the lead, normalised, for diagnosing routing.
      expect(db.values).toHaveBeenCalledWith(
        expect.objectContaining({ repCode: "shaq" }),
      );
    });

    it("keeps the full URLs the lead came through", async () => {
      vi.mocked(db.then)
        .mockImplementationOnce((onFulfilled) => onFulfilled([])) // staff list
        .mockImplementationOnce((onFulfilled) => onFulfilled([{ id: "r" }]));

      await submitCarRequest({
        make: "Nissan",
        vehicle_model: "Patrol",
        condition: "New",
        name: "Ad Customer",
        email: "customer14@test.com",
        countryCode: "IE",
        phone: "+353871234561",
        countryOfImport: "Ireland",
        source: "/b2c/gallery/nissan-patrol-y63",
        landingUrl:
          " https://www.providenceauto.co.uk/b2c/gallery/nissan-patrol-y63?rep=shiraz&fbclid=abc ",
        pageUrl:
          "https://www.providenceauto.co.uk/b2c/gallery/nissan-patrol-y63/import-to-ireland",
        referrer: "javascript:alert(1)",
      });

      expect(db.values).toHaveBeenCalledWith(
        expect.objectContaining({
          // source stays the pathname the dashboards group by
          source: "/b2c/gallery/nissan-patrol-y63",
          landingUrl:
            "https://www.providenceauto.co.uk/b2c/gallery/nissan-patrol-y63?rep=shiraz&fbclid=abc",
          pageUrl:
            "https://www.providenceauto.co.uk/b2c/gallery/nissan-patrol-y63/import-to-ireland",
          // the admin renders these as links: no script URLs
          referrer: null,
          repCode: null,
        }),
      );
    });

    it("stores the vehicle type the form sent", async () => {
      vi.mocked(db.then)
        .mockImplementationOnce((onFulfilled) => onFulfilled([])) // staff list
        .mockImplementationOnce((onFulfilled) => onFulfilled([{ id: "r" }]));

      await submitCarRequest({
        make: "Kawasaki",
        vehicle_model: "Z900",
        condition: "Used",
        vehicleType: "motorcycle",
        name: "Rider",
        email: "rider@test.com",
        countryCode: "IE",
        phone: "+353871234562",
        countryOfImport: "Ireland",
        source: "/request",
      });

      expect(db.values).toHaveBeenCalledWith(
        expect.objectContaining({ vehicleType: "motorcycle" }),
      );
    });

    it("marks a bike-page lead a motorcycle when the browser sent no type", async () => {
      vi.mocked(db.then)
        .mockImplementationOnce((onFulfilled) => onFulfilled([])) // staff list
        .mockImplementationOnce((onFulfilled) => onFulfilled([{ id: "r" }]));

      await submitCarRequest({
        make: "Honda",
        vehicle_model: "CB650R",
        condition: "New",
        name: "Cached Page",
        email: "cached@test.com",
        countryCode: "IE",
        phone: "+353871234563",
        countryOfImport: "Ireland",
        source: "/import-bikes/honda-cb650r",
      });

      expect(db.values).toHaveBeenCalledWith(
        expect.objectContaining({ vehicleType: "motorcycle" }),
      );
    });

    it("stores a car when nothing says otherwise", async () => {
      vi.mocked(db.then)
        .mockImplementationOnce((onFulfilled) => onFulfilled([])) // staff list
        .mockImplementationOnce((onFulfilled) => onFulfilled([{ id: "r" }]));

      await submitCarRequest({
        make: "Toyota",
        vehicle_model: "Aqua",
        condition: "Used",
        name: "Driver",
        email: "driver@test.com",
        countryCode: "IE",
        phone: "+353871234564",
        countryOfImport: "Ireland",
        source: "/b2c/gallery/toyota-aqua",
      });

      expect(db.values).toHaveBeenCalledWith(
        expect.objectContaining({ vehicleType: "car" }),
      );
    });

    it("updates the type when the customer goes back and changes it", async () => {
      vi.mocked(db.then).mockImplementationOnce((onFulfilled) =>
        onFulfilled([{ id: "req-1" }]),
      );

      await submitCarRequest({
        id: "req-1",
        make: "Yamaha",
        vehicle_model: "MT-07",
        condition: "New",
        vehicleType: "motorcycle",
        name: "Changed Mind",
        email: "changed@test.com",
        countryCode: "IE",
        phone: "+353871234565",
        countryOfImport: "Ireland",
      });

      expect(db.set).toHaveBeenCalledWith(
        expect.objectContaining({ vehicleType: "motorcycle" }),
      );
    });

    it("lets a profile-page pin win over a rep link", async () => {
      const mockAgent = { id: "agent-123", name: "John Doe", role: "Sales" };

      vi.mocked(db.then)
        .mockImplementationOnce((onFulfilled) => onFulfilled([mockAgent])) // direct lookup
        .mockImplementationOnce((onFulfilled) => onFulfilled([{ id: "r" }]));

      const result = await submitCarRequest({
        make: "Lexus",
        vehicle_model: "LX 500d",
        condition: "Used",
        name: "Both Customer",
        email: "customer11@test.com",
        countryCode: "IE",
        phone: "+353871234568",
        countryOfImport: "Ireland",
        assignedAgentId: "agent-123",
        repCode: "shaq",
      });

      expect(result.agent?.id).toBe("agent-123");
      expect(db.then).toHaveBeenCalledTimes(2);
    });

    it("rotates a lead whose rep link names no salesperson", async () => {
      const mockSalesMembers = [
        {
          id: "sales-1",
          name: "Alice",
          email: "alice@providenceauto.uk.com",
          role: "B2C Sales",
        },
      ];

      vi.mocked(db.then)
        .mockImplementationOnce((onFulfilled) => onFulfilled([])) // rep lookup finds no one
        .mockImplementationOnce((onFulfilled) => onFulfilled(mockSalesMembers))
        .mockImplementationOnce((onFulfilled) => onFulfilled([]))
        .mockImplementationOnce((onFulfilled) => onFulfilled([{ id: "r" }]));

      const result = await submitCarRequest({
        make: "Lexus",
        vehicle_model: "LX 500d",
        condition: "Used",
        name: "Stale Link Customer",
        email: "customer12@test.com",
        countryCode: "IE",
        phone: "+353871234569",
        countryOfImport: "Ireland",
        repCode: "someone-who-left",
      });

      expect(result.agent?.id).toBe("sales-1");
      expect(db.values).toHaveBeenCalledWith(
        expect.objectContaining({
          assignmentMethod: "round-robin",
          // Kept although it matched no one: that is the diagnosis.
          repCode: "someone-who-left",
        }),
      );
    });

    it("never looks up a rep code that could not be an email name", async () => {
      vi.mocked(db.then)
        .mockImplementationOnce((onFulfilled) => onFulfilled([])) // staff list
        .mockImplementationOnce((onFulfilled) => onFulfilled([{ id: "r" }]));

      await submitCarRequest({
        make: "Lexus",
        vehicle_model: "LX 500d",
        condition: "Used",
        name: "Odd Link Customer",
        email: "customer13@test.com",
        countryCode: "IE",
        phone: "+353871234560",
        countryOfImport: "Ireland",
        repCode: "x@evil.com",
      });

      // Straight to the rotation: staff list (empty → unassigned), insert.
      expect(db.then).toHaveBeenCalledTimes(2);
    });

    it("refuses to assign a lead to a non-Sales user", async () => {
      // An admin id arriving as a profile-page pin must not win the lead; it
      // falls through to the Sales rotation instead.
      const mockSalesMembers = [
        {
          id: "sales-1",
          name: "Alice",
          email: "alice@providenceauto.uk.com",
          role: "Sales",
        },
      ];

      vi.mocked(db.then)
        .mockImplementationOnce((onFulfilled) => onFulfilled([])) // direct lookup rejects the admin
        .mockImplementationOnce((onFulfilled) => onFulfilled(mockSalesMembers))
        .mockImplementationOnce((onFulfilled) => onFulfilled([]))
        .mockImplementationOnce((onFulfilled) => onFulfilled([{ id: "r" }]));

      const result = await submitCarRequest({
        make: "Ford",
        vehicle_model: "Ranger",
        condition: "Used",
        name: "Admin Pin Customer",
        email: "customer9@test.com",
        countryCode: "GB",
        phone: "+447111111111",
        countryOfImport: "United Kingdom",
        assignedAgentId: "an-admin-id",
      });

      expect(result.agent?.id).toBe("sales-1");
    });

    it("leaves the lead with Providence Support when no Sales member exists", async () => {
      // The old fallback reached for any admin, then the first row in the user
      // table. Nobody outside Sales may own a lead, so it goes unassigned.
      vi.mocked(db.then)
        .mockImplementationOnce((onFulfilled) => onFulfilled([])) // empty Sales list
        .mockImplementationOnce((onFulfilled) => onFulfilled([{ id: "r" }]));

      const result = await submitCarRequest({
        make: "Mazda",
        vehicle_model: "CX-5",
        condition: "New",
        name: "Orphan Lead",
        email: "customer10@test.com",
        countryCode: "GB",
        phone: "+447222222222",
        countryOfImport: "United Kingdom",
      });

      expect(result.success).toBe(true);
      expect(result.agent?.id).toBeNull();
      // agent is a union across the create/update paths, so match the shape
      // rather than reaching for a field only one arm declares.
      expect(result.agent).toMatchObject({
        name: "Providence Support",
        email: "info@providenceauto.uk.com",
      });
      // Only the Sales lookup and the insert ran — no admin or first-user probe.
      expect(db.then).toHaveBeenCalledTimes(2);
    });
  });

  describe("submitContactPreferences", () => {
    it("should update contact preferences and remove draft status", async () => {
      const mockRequest = {
        id: "req-123",
        assignedToId: "agent-123",
        assignedToName: "John Doe",
        assignedToEmail: "john@doe.com",
        name: "Test Customer",
        email: "customer@test.com",
      };

      const mockAgent = {
        id: "agent-123",
        name: "John Doe",
        email: "john@doe.com",
        whatsappNumber: "+123456",
      };

      vi.mocked(db.then)
        .mockImplementationOnce((onFulfilled) => onFulfilled([mockRequest])) // request check select
        .mockImplementationOnce((onFulfilled) => onFulfilled([mockRequest])); // update query

      vi.mocked(db.query.users.findFirst).mockResolvedValue(mockAgent as any);

      const result = await submitContactPreferences({
        requestId: "req-123",
        contactMethods: ["WhatsApp"],
        contactDays: ["Weekday"],
        contactTimeWindow: "Morning",
        contactTimezone: "Europe/London",
      });

      expect(result.success).toBe(true);
      expect(db.update).toHaveBeenCalled();
      expect(emailService.sendContactScheduledConfirmation).toHaveBeenCalled();
      expect(emailService.sendStaffAlert).toHaveBeenCalled();
    });
  });
});
