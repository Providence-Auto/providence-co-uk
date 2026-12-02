"use client";

import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Box,
  CalendarClock,
  DollarSign,
  ExternalLink,
  Eye,
  Gavel,
  MapPin,
  MessageCircle,
  MoreHorizontal,
  Ship,
  Trash,
  User,
  UserPlus,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import ContactPreferenceBadge from "@/components/ContactPreferenceBadge";
import FollowUpTimer from "@/components/FollowUpTimer";
import RequestActionModal from "@/components/RequestActionModal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatBudget } from "@/lib/currencies";
import { isAuctionLead, isLhdLead, pathnameToSource } from "@/lib/leadSource";
import { type PageSize, paginate } from "@/lib/pagination";
import { isMotorcycle } from "@/lib/vehicle-type";

/**
 * Page-size choices for the lead table. Every row mounts a full dropdown menu,
 * so rendering the whole lead list at once is what made the admin panel lock up
 * — the main thread stays busy hydrating rows and nothing on the page responds,
 * the sidebar included. 50 is the default: the caller sorts newest-first, so
 * page 1 is the 50 most recent leads.
 */
const PAGE_SIZE_OPTIONS: PageSize[] = [25, 50, 100, 200, "All"];
const DEFAULT_PAGE_SIZE = 50;

// Both lists live in src/lib/leadConversion.ts, beside the table mapping each
// sales label to the offline conversion it earns. SALES_STATUSES is re-exported
// here because RequestActionModal has always imported it from this file.
import { PIPELINE_STAGES, SALES_STATUSES } from "@/lib/leadConversion";

export { SALES_STATUSES };

const BASE_URL = "https://providenceauto.co.uk";

/**
 * Backward-compat map: leads created before the pathname-storage fix
 * have a human-readable label stored instead of a raw path.
 */
const LEGACY_LABEL_TO_PATH: Record<string, string> = {
  "Home Page": "/",
  "Request Page": "/request",
  "B2B Landing": "/b2b",
  "B2C Landing": "/b2c",
  "Import to Ireland": "/import-japanese-cars-to-ireland",
  "Ireland Calculator": "/ireland-cost-calculator",
};

/** Convert a stored source value → full URL. Works for both new (pathname) and legacy (label) formats. */
function sourceToUrl(source: string): string {
  // New format — raw pathname stored directly (e.g. "/request", "/ireland-cost-calculator")
  if (source.startsWith("/")) return `${BASE_URL}${source}`;
  // Legacy label format
  const path = LEGACY_LABEL_TO_PATH[source];
  if (path) return `${BASE_URL}${path}`;
  if (source.startsWith("Campaign: "))
    return `${BASE_URL}/campaigns/${source.replace("Campaign: ", "")}`;
  return BASE_URL;
}

/** Convert a stored source value → human-readable display label. */
const sourceToLabel = pathnameToSource;

// ADDED "sales_status" to the type definition
type ActionModalState = {
  isOpen: boolean;
  type:
    | "advance"
    | "revert"
    | "delete"
    | "details"
    | "assign"
    | "sales_status"
    | null;
  request: any | null;
  targetStage: string | null;
};

export default function RequestTableClient({
  processedRequests,
  staffUsers,
  currentUserId,
}: {
  processedRequests: any[];
  staffUsers: any[];
  currentUserId: string;
}) {
  const [modal, setModal] = useState<ActionModalState>({
    isOpen: false,
    type: null,
    request: null,
    targetStage: null,
  });

  // Pagination
  const [pageSize, setPageSize] = useState<PageSize>(DEFAULT_PAGE_SIZE);
  const [page, setPage] = useState(1);

  // Filtering upstream produces a new array, so any filter/sort change drops the
  // user back to page 1 — otherwise a narrowed result set strands them on a page
  // that no longer exists. Adjusting state during render is React's documented
  // pattern for resetting on a prop change; an effect would commit one render of
  // the wrong page first.
  const [lastRequests, setLastRequests] = useState(processedRequests);
  if (processedRequests !== lastRequests) {
    setLastRequests(processedRequests);
    setPage(1);
  }

  const {
    rows: visibleRequests,
    page: currentPage,
    totalPages,
    totalRows,
    startIndex,
    rowsPerPage,
  } = useMemo(
    () => paginate(processedRequests, pageSize, page),
    [processedRequests, pageSize, page],
  );

  // Filter & Sort States
  const [_searchQuery, _setSearchQuery] = useState("");
  const [_stageFilter, _setStageFilter] = useState("All");
  const [_statusFilter, _setStatusFilter] = useState("All");
  const [_staffFilter, _setStaffFilter] = useState("All");
  const [_carFilter, _setCarFilter] = useState("All");
  const [_sortBy, _setSortBy] = useState("newest");

  const closeDialog = () =>
    setModal({ isOpen: false, type: null, request: null, targetStage: null });

  const getNextStage = (currentStatus: string) => {
    const currentIndex = PIPELINE_STAGES.indexOf(currentStatus || "New");
    if (currentIndex === -1 || currentIndex === PIPELINE_STAGES.length - 1)
      return null;
    return PIPELINE_STAGES[currentIndex + 1];
  };

  const getPreviousStage = (currentStatus: string) => {
    const currentIndex = PIPELINE_STAGES.indexOf(currentStatus || "New");
    if (currentIndex <= 0) return null;
    return PIPELINE_STAGES[currentIndex - 1];
  };

  const isRecentLead = (createdAt: string) => {
    const createdDate = new Date(createdAt).getTime();
    const now = Date.now();

    const diffInDays = (now - createdDate) / (1000 * 60 * 60 * 24);

    return diffInDays <= 5;
  };

  const getPipelineBadge = (status: string) => {
    const current =
      status === "New" ? "Request Initiated" : status || "Action required";
    const isMiddle = [
      "Deposit Collected",
      "Vehicle Purchased",
      "Preparation",
    ].includes(current);
    const isShipping = ["Shipped", "Arrived at Port"].includes(current);
    const isDone = current === "Cleared Customs";

    if (isDone)
      return (
        <Badge className="bg-emerald-50 text-emerald-600 border-emerald-200 hover:bg-emerald-100 rounded-full px-3">
          {current}
        </Badge>
      );
    if (isShipping)
      return (
        <Badge className="bg-blue-50 text-blue-600 border-blue-200 hover:bg-blue-100 rounded-full px-3">
          {current}
        </Badge>
      );
    if (isMiddle)
      return (
        <Badge className="bg-purple-50 text-purple-600 border-purple-200 hover:bg-purple-100 rounded-full px-3">
          {current}
        </Badge>
      );

    return (
      <Badge className="bg-zinc-100 text-zinc-600 border-zinc-200 hover:bg-zinc-200 rounded-full px-3">
        {current}
      </Badge>
    );
  };

  // Color-coded Sales Status Badge
  const getSalesStatusBadge = (status: string) => {
    const current = status || "Action required";

    // A confirmed sale stands apart from every other status.
    if (current === "Sales Confirmed") {
      return (
        <Badge className="bg-gradient-to-r from-sky-500 to-violet-500 text-white border-transparent rounded-full px-3">
          {current}
        </Badge>
      );
    }

    // Combined "Bad" / Lost / Closed statuses in Red
    if (
      ["Action required", "Lead Lost", "Lead Closed", "Not Qualified"].includes(
        current,
      )
    ) {
      return (
        <Badge className="bg-red-50 text-red-600 border-red-200 hover:bg-red-100 rounded-full px-3">
          {current}
        </Badge>
      );
    }

    // Middle-ground statuses in Yellow
    if (["No Response", "Stopped Responding"].includes(current)) {
      return (
        <Badge className="bg-yellow-50 text-yellow-600 border-yellow-200 hover:bg-yellow-100 rounded-full px-3">
          {current}
        </Badge>
      );
    }

    // Positive statuses in Emerald
    if (
      [
        "Replied (Email)",
        "Replied (WhatsApp)",
        "Replied (Both)",
        "Active Conversation",
        "SQL: Moved to vehicle offering stage",
      ].includes(current)
    ) {
      return (
        <Badge className="bg-emerald-50 text-emerald-600 border-emerald-200 hover:bg-emerald-100 rounded-full px-3">
          {current}
        </Badge>
      );
    }

    return (
      <Badge className="bg-zinc-100 text-zinc-500 border-zinc-200 hover:bg-zinc-200 rounded-full px-3">
        {current}
      </Badge>
    );
  };

  return (
    <div className="w-full flex flex-col gap-4">
      {/* --- TABLE AREA --- */}
      <div className="overflow-x-auto w-full pb-4">
        {processedRequests.length === 0 ? (
          <div className="p-16 text-center text-zinc-500 font-medium bg-white border border-black/5 rounded-[2rem] mt-4">
            No requests match your current filters. Try adjusting your search or
            clearing the dropdowns.
          </div>
        ) : (
          <Table className="min-w-[800px]">
            <TableHeader className="bg-zinc-50">
              <TableRow className="border-black/5">
                <TableHead className="text-zinc-500 font-semibold py-4 pl-6">
                  Client Info
                </TableHead>
                <TableHead className="text-zinc-500 font-semibold">
                  Requested Vehicle
                </TableHead>
                <TableHead className="text-zinc-500 font-semibold">
                  Pipeline Stage
                </TableHead>
                <TableHead className="text-zinc-500 font-semibold">
                  Sales Status
                </TableHead>
                <TableHead className="text-zinc-500 font-semibold hidden md:table-cell">
                  Key Details
                </TableHead>
                <TableHead className="w-[60px] pr-6"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {visibleRequests.map((req: any) => {
                const nextStage = getNextStage(req.status || "New");
                const prevStage = getPreviousStage(req.status || "New");
                const currentSalesStatus = req.leadStatus || "Action required";

                // Clean up phone for WhatsApp link
                const cleanPhone = req.phone?.replace(/[^0-9]/g, "");
                const cleanCountryCode = req.countryCode?.replace(
                  /[^0-9]/g,
                  "",
                );

                return (
                  <TableRow
                    key={req._id}
                    className="border-b border-black/5 hover:bg-zinc-50/50 transition-colors bg-white"
                  >
                    <TableCell className="py-4 pl-6 align-top">
                      <div className="flex items-center gap-2">
                        <div className="font-bold text-black text-sm">
                          {req.name}
                        </div>

                        {isRecentLead(req.createdAt) && (
                          <div className="relative flex h-2.5 w-2.5">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-orange-500"></span>
                          </div>
                        )}
                      </div>
                      <div className="text-xs text-zinc-500 mb-1">
                        {req.email}
                      </div>

                      {/* WhatsApp Link integration */}
                      <a
                        href={`https://wa.me/${cleanCountryCode}${cleanPhone}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs text-emerald-600 hover:text-emerald-700 hover:underline font-medium mb-1 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100 transition-colors"
                      >
                        <MessageCircle size={12} /> {req.countryCode}{" "}
                        {req.phone}
                      </a>

                      <div className="text-[10px] uppercase font-bold text-zinc-400 mt-1">
                        Import to: {req.countryOfImport}
                      </div>
                      <div className="text-[10px] text-zinc-400 mt-0.5">
                        Timeline:{" "}
                        {req.importTimeline || (
                          <span className="text-zinc-300">—</span>
                        )}
                      </div>
                      <div className="text-[10px] text-zinc-400 mt-0.5">
                        Budget:{" "}
                        {formatBudget(req.budgetAmount, req.budgetCurrency) || (
                          <span className="text-zinc-300">—</span>
                        )}
                      </div>
                      <div className="text-[10px] text-zinc-400 mt-0.5">
                        Created: {new Date(req.createdAt).toLocaleString()}
                      </div>
                    </TableCell>

                    <TableCell className="align-top">
                      <span className="font-bold text-black text-sm">
                        {req.make} {req.vehicle_model}
                      </span>
                      {/* The grade the customer picked, beside the model —
                          a Ti and a Ti-L Reserve are different quotes, and
                          the agent has to see which one before they call. */}
                      {req.grade && (
                        <span className="ml-1.5 inline-flex items-center px-1.5 py-0.5 bg-violet-100 text-violet-700 border border-violet-200 rounded text-[10px] font-bold tracking-wide align-middle">
                          {req.grade}
                        </span>
                      )}
                      <br />
                      <div className="flex flex-wrap gap-1 mt-1.5">
                        {/* Prefer what the customer actually selected on the
                            car page; fall back to inferring it from the
                            landing page they arrived through. */}
                        {(req.steering
                          ? req.steering === "LHD"
                          : isLhdLead(req.source)) && (
                          <span className="px-1.5 py-0.5 bg-red-600 text-white rounded text-[10px] font-bold tracking-wide">
                            LHD
                          </span>
                        )}
                        {req.steering === "RHD" && (
                          <span className="px-1.5 py-0.5 bg-zinc-800 text-white rounded text-[10px] font-bold tracking-wide">
                            RHD
                          </span>
                        )}
                        {/* A bike lead: a different make list, different
                            shipping, and no grade or inspection standard to
                            quote against. */}
                        {isMotorcycle(req) && (
                          <span className="px-1.5 py-0.5 bg-amber-500 text-white rounded text-[10px] font-bold tracking-wide">
                            Motorcycle
                          </span>
                        )}
                        {/* Pre-order rather than a car we can quote today —
                            the agent needs to see this before they call. */}
                        {/* A bid on a car at auction: the agent has until
                            the auction day to set the maximum. */}
                        {isAuctionLead(req.source) && (
                          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-violet-600 text-white rounded text-[10px] font-bold tracking-wide">
                            <Gavel size={9} /> Auction Car
                          </span>
                        )}
                        {req.isUpcomingVehicle && (
                          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-sky-600 text-white rounded text-[10px] font-bold tracking-wide">
                            <CalendarClock size={9} /> Upcoming Car
                          </span>
                        )}
                        {req.condition === "Used" ? (
                          <>
                            <span className="px-1.5 py-0.5 bg-zinc-100 border border-black/5 rounded text-[10px] text-zinc-600 font-medium">
                              Pre-Owned
                            </span>
                            <span className="text-xs text-zinc-500 self-center">
                              {req.yearFrom || "Any"} - {req.yearTo || "Any"} |
                              Max {req.mileage || "Any"}
                            </span>
                          </>
                        ) : (
                          <span className="px-1.5 py-0.5 bg-black/5 border border-black/10 rounded text-[10px] text-black font-medium">
                            Brand New
                          </span>
                        )}
                      </div>

                      {/* Colour choices. Always rendered, with an em dash when
                          the customer didn't pick one, so "not asked for" is
                          distinguishable from a field nobody has looked at. */}
                      <div className="mt-2 flex flex-wrap gap-x-3 gap-y-0.5 text-[10px] text-zinc-500">
                        <span>
                          <span className="font-bold uppercase tracking-wide text-zinc-400">
                            Ext:
                          </span>{" "}
                          {req.exteriorColor || "—"}
                        </span>
                        <span>
                          <span className="font-bold uppercase tracking-wide text-zinc-400">
                            Int:
                          </span>{" "}
                          {req.interiorColor || "—"}
                        </span>
                      </div>

                      {req.source && (
                        <div className="mt-2">
                          <a
                            href={sourceToUrl(req.source)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-violet-50 border border-violet-100 rounded text-[10px] text-violet-600 font-medium hover:bg-violet-100 hover:border-violet-300 transition-colors"
                          >
                            <MapPin size={9} /> {sourceToLabel(req.source)}
                          </a>
                        </div>
                      )}
                    </TableCell>

                    <TableCell className="align-top">
                      <div className="flex flex-col items-start gap-2 mt-1">
                        <button
                          onClick={() =>
                            setModal({
                              isOpen: true,
                              type: "advance",
                              request: req,
                              targetStage: nextStage,
                            })
                          }
                          className="block hover:opacity-80 transition-opacity focus:outline-none"
                          title="Click to advance stage"
                        >
                          {getPipelineBadge(req.status)}
                        </button>

                        <button
                          onClick={() =>
                            setModal({
                              isOpen: true,
                              type: "assign",
                              request: req,
                              targetStage: null,
                            })
                          }
                          className="block hover:opacity-80 transition-opacity focus:outline-none"
                          title="Click to change Asignee"
                        >
                          {req.assignedToName ? (
                            <div className="inline-flex items-center gap-1.5 text-[11px] text-blue-600 bg-blue-50 px-2 py-0.5 rounded border border-blue-100 font-medium">
                              <User size={10} /> {req.assignedToName}
                            </div>
                          ) : (
                            <div className="inline-flex items-center gap-1.5 text-[11px] text-zinc-400 bg-zinc-50 px-2 py-0.5 rounded border border-zinc-200">
                              Unassigned
                            </div>
                          )}
                        </button>
                      </div>
                    </TableCell>

                    <TableCell className="align-top">
                      <div className="mt-1">
                        {/* Wrap the badge in a button for accessibility and click handling */}
                        <button
                          onClick={() =>
                            setModal({
                              isOpen: true,
                              type: "sales_status",
                              request: req,
                              targetStage: null,
                            })
                          }
                          className="block hover:opacity-80 transition-opacity focus:outline-none"
                          title="Click to change sales status"
                        >
                          {getSalesStatusBadge(currentSalesStatus)}
                        </button>

                        {/* Timestamp for status change */}
                        {(req.statusUpdatedAt || req.updatedAt) && (
                          <div className="text-[10px] text-zinc-400 mt-1 ml-1">
                            Updated:{" "}
                            {new Date(
                              req.statusUpdatedAt || req.updatedAt,
                            ).toLocaleDateString()}
                          </div>
                        )}

                        {/* Quick action row: Live Tracker · Notes · Reminder — uniform aligned pills */}
                        <div className="flex flex-wrap items-center gap-1.5 mt-2">
                          <Link
                            href={`/track/${req._id}`}
                            target="_blank"
                            className="inline-flex items-center justify-center gap-1.5 h-8 px-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 hover:bg-emerald-100 text-[11px] font-semibold transition-colors"
                            title="Open Live Tracker"
                          >
                            <ExternalLink size={15} className="shrink-0" />
                            <span className="hidden sm:inline">Tracker</span>
                          </Link>
                          <button
                            onClick={() =>
                              setModal({
                                isOpen: true,
                                type: "details",
                                request: req,
                                targetStage: null,
                              })
                            }
                            className="inline-flex items-center justify-center gap-1.5 h-8 px-2.5 rounded-lg bg-sky-50 border border-sky-200 text-sky-700 hover:bg-sky-100 text-[11px] font-semibold transition-colors"
                            title="View Details & Notes"
                          >
                            <Eye size={15} className="shrink-0" />
                            <span className="hidden sm:inline">Notes</span>
                          </button>
                          <FollowUpTimer
                            requestId={req._id}
                            followUpAt={req.followUpAt}
                            followUpSetAt={req.followUpSetAt}
                          />
                          <ContactPreferenceBadge
                            contactMethods={req.contactMethods}
                            contactDays={req.contactDays}
                            contactTimeWindow={req.contactTimeWindow}
                            contactTimezone={req.contactTimezone}
                            contactTimezoneLabel={req.contactTimezoneLabel}
                            preferredContactAt={req.preferredContactAt}
                          />
                        </div>

                        {/* --- ADDED: LATEST COMMENT SNIPPET DISPLAY --- */}
                        {(() => {
                          // Find the most recent history log entry that actually has a comment text string
                          const historyLogs = req.statusHistory || [];
                          const latestLogWithComment = [...historyLogs]
                            .reverse()
                            .find(
                              (log: any) =>
                                log.comment && log.comment.trim() !== "",
                            );

                          if (!latestLogWithComment) return null;

                          // Truncate cleanly at 55 characters so it fits neatly in a table cell row
                          const rawComment = latestLogWithComment.comment;
                          const truncatedComment =
                            rawComment.length > 55
                              ? `${rawComment.substring(0, 55)}...`
                              : rawComment;

                          return (
                            <div
                              className="text-[11px] text-zinc-500 italic max-w-[200px] bg-zinc-50 border border-black/5 rounded-md px-2 py-1 mt-1 font-light leading-tight truncate"
                              title={rawComment} // Hover shows the full un-truncated note
                            >
                              "{truncatedComment}"
                            </div>
                          );
                        })()}
                      </div>
                    </TableCell>

                    <TableCell className="align-top hidden md:table-cell">
                      <div className="flex flex-col gap-1.5 mt-1">
                        {/* PAYMENT INFO DISPLAY */}
                        {req.paymentType === "Full payment" ? (
                          <div className="flex flex-col text-xs text-emerald-700 bg-emerald-50 px-2 py-1 rounded border border-emerald-100">
                            <div className="font-bold mb-0.5">Full Payment</div>
                            <div className="flex items-center gap-1">
                              <DollarSign size={12} /> Total: $
                              {(
                                req.totalAmount ||
                                req.agreedPrice ||
                                0
                              ).toLocaleString()}
                            </div>
                          </div>
                        ) : req.paymentType === "Partial Payments" ? (
                          <div className="flex flex-col text-xs text-blue-700 bg-blue-50 px-2 py-1 rounded border border-blue-100">
                            <div className="font-bold mb-0.5">
                              Partial Payments
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-zinc-600">Total:</span>{" "}
                              <span>
                                $
                                {(
                                  req.totalAmount ||
                                  req.agreedPrice ||
                                  0
                                ).toLocaleString()}
                              </span>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-zinc-600">Advance:</span>{" "}
                              <span>
                                $
                                {(
                                  req.advancePaymentAmount || 0
                                ).toLocaleString()}
                              </span>
                            </div>
                            <div className="flex flex-col mt-0.5 pt-0.5 border-t border-blue-200/50">
                              <div className="flex justify-between items-center font-medium">
                                <span>Balance:</span>{" "}
                                <span>
                                  $
                                  {(
                                    req.balancePaymentAmount || 0
                                  ).toLocaleString()}
                                </span>
                              </div>
                              <div className="text-[9px] text-blue-500 uppercase font-bold mt-0.5">
                                Due: {req.balancePaymentStage || "TBD"}
                              </div>
                            </div>
                          </div>
                        ) : req.agreedPrice ? (
                          // Fallback for older leads before Payment Type was added
                          <div className="flex items-center gap-1.5 text-xs text-emerald-700">
                            <DollarSign size={12} /> Price: $
                            {req.agreedPrice.toLocaleString()}
                          </div>
                        ) : (
                          <div className="text-xs text-zinc-400 italic">
                            No pricing terms set
                          </div>
                        )}

                        {/* SHIPPING INFO DISPLAY */}
                        {(req.status === "Shipped" ||
                          req.status === "Arrived at Port" ||
                          req.status === "Cleared Customs") && (
                          <div className="mt-1 pt-1 border-t border-black/5 flex flex-col gap-1 text-xs">
                            {req.vesselName && (
                              <div className="flex items-center gap-1.5 text-blue-600">
                                <Ship size={12} /> {req.vesselName}
                                {req.eta && (
                                  <span className="text-[10px] text-zinc-400">
                                    (ETA:{" "}
                                    {new Date(req.eta).toLocaleDateString()})
                                  </span>
                                )}
                              </div>
                            )}
                            {req.containerNumber && (
                              <div className="flex items-center gap-1.5 text-zinc-600">
                                <Box size={12} className="text-zinc-400" />{" "}
                                Cont:{" "}
                                <span className="font-medium text-black">
                                  {req.containerNumber}
                                </span>
                              </div>
                            )}
                            {req.portOfArrival && (
                              <div className="flex items-center gap-1.5 text-zinc-600">
                                <MapPin size={12} className="text-zinc-400" />{" "}
                                Port:{" "}
                                <span className="font-medium text-black">
                                  {req.portOfArrival}
                                </span>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </TableCell>

                    <TableCell className="pr-6 align-top pt-5">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="ghost"
                            className="h-8 w-8 p-0 text-zinc-400 hover:text-black hover:bg-black/5 border-0 rounded-lg"
                          >
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent
                          align="end"
                          className="bg-white border-black/5 text-black shadow-xl rounded-xl w-56 p-2"
                        >
                          {/* NEW: Update Sales Status Button */}
                          <DropdownMenuItem
                            onClick={() =>
                              setModal({
                                isOpen: true,
                                type: "sales_status",
                                request: req,
                                targetStage: null,
                              })
                            }
                            className="font-bold text-blue-600 hover:bg-blue-50 focus:bg-blue-50 cursor-pointer rounded-lg mb-1 py-2"
                          >
                            <Activity className="mr-2 h-4 w-4" /> Update Sales
                            Status
                          </DropdownMenuItem>

                          <DropdownMenuSeparator className="bg-black/5 my-1" />

                          {nextStage && (
                            <DropdownMenuItem
                              onClick={() =>
                                setModal({
                                  isOpen: true,
                                  type: "advance",
                                  request: req,
                                  targetStage: nextStage,
                                })
                              }
                              className="font-bold text-black hover:bg-black/5 focus:bg-black/5 cursor-pointer rounded-lg mb-1 py-2"
                            >
                              <ArrowRight className="mr-2 h-4 w-4" /> Advance
                              to: {nextStage}
                            </DropdownMenuItem>
                          )}

                          {prevStage && (
                            <DropdownMenuItem
                              onClick={() =>
                                setModal({
                                  isOpen: true,
                                  type: "revert",
                                  request: req,
                                  targetStage: prevStage,
                                })
                              }
                              className="font-bold text-amber-600 hover:bg-amber-50 focus:bg-amber-50 cursor-pointer rounded-lg mb-1 py-2"
                            >
                              <ArrowLeft className="mr-2 h-4 w-4" /> Revert to:{" "}
                              {prevStage}
                            </DropdownMenuItem>
                          )}

                          <DropdownMenuItem
                            onClick={() =>
                              setModal({
                                isOpen: true,
                                type: "assign",
                                request: req,
                                targetStage: null,
                              })
                            }
                            className="hover:bg-black/5 focus:bg-black/5 cursor-pointer rounded-lg"
                          >
                            <UserPlus className="mr-2 h-4 w-4 text-zinc-500" />{" "}
                            Assign Staff
                          </DropdownMenuItem>

                          <DropdownMenuItem
                            onClick={() =>
                              setModal({
                                isOpen: true,
                                type: "details",
                                request: req,
                                targetStage: null,
                              })
                            }
                            className="hover:bg-black/5 focus:bg-black/5 cursor-pointer rounded-lg"
                          >
                            <Eye className="mr-2 h-4 w-4 text-zinc-500" /> View
                            Details & Notes
                          </DropdownMenuItem>

                          <DropdownMenuItem
                            asChild
                            className="hover:bg-black/5 focus:bg-black/5 cursor-pointer rounded-lg"
                          >
                            <Link href={`/track/${req._id}`} target="_blank">
                              <ExternalLink className="mr-2 h-4 w-4 text-emerald-500" />{" "}
                              Live Tracker
                            </Link>
                          </DropdownMenuItem>

                          <DropdownMenuSeparator className="bg-black/5 my-2" />

                          <DropdownMenuItem
                            onClick={() =>
                              setModal({
                                isOpen: true,
                                type: "delete",
                                request: req,
                                targetStage: null,
                              })
                            }
                            className="text-red-500 focus:text-red-600 hover:bg-red-50 focus:bg-red-50 cursor-pointer rounded-lg"
                          >
                            <Trash className="mr-2 h-4 w-4" /> Delete Lead
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        )}
      </div>

      {/* --- PAGINATION --- */}
      {totalRows > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 pb-4">
          <div className="flex items-center gap-3">
            <p className="text-sm text-zinc-500 font-medium">
              Showing{" "}
              <span className="text-black font-semibold">
                {startIndex + 1}–{Math.min(startIndex + rowsPerPage, totalRows)}
              </span>{" "}
              of <span className="text-black font-semibold">{totalRows}</span>{" "}
              {totalRows === 1 ? "lead" : "leads"}
            </p>

            <label className="flex items-center gap-2 text-sm text-zinc-500 font-medium">
              <span className="hidden sm:inline">Show</span>
              <select
                value={String(pageSize)}
                onChange={(e) => {
                  const next = e.target.value;
                  setPageSize(next === "All" ? "All" : Number(next));
                  setPage(1);
                }}
                className="pl-3 pr-8 py-2 text-sm bg-white border border-zinc-200 hover:border-zinc-300 rounded-xl text-zinc-600 font-semibold cursor-pointer outline-none transition-feedback appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20width%3D%2220%22%20height%3D%2220%22%20viewBox%3D%220%200%2020%2020%22%20fill%3D%22none%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cpath%20d%3D%22M5%207.5L10%2012.5L15%207.5%22%20stroke%3D%22%2371717a%22%20stroke-width%3D%221.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22/%3E%3C/svg%3E')] bg-[length:1.25rem_1.25rem] bg-[right_0.5rem_center] bg-no-repeat"
              >
                {PAGE_SIZE_OPTIONS.map((opt) => (
                  <option key={opt} value={String(opt)}>
                    {opt}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {totalPages > 1 && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="flex items-center gap-1.5 px-3 py-2 text-sm font-semibold bg-white border border-zinc-200 rounded-xl text-zinc-600 hover:border-zinc-300 transition-colors disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-zinc-200"
              >
                <ArrowLeft size={16} />
                <span className="hidden sm:inline">Previous</span>
              </button>

              <span className="text-sm text-zinc-500 font-medium px-1">
                Page{" "}
                <span className="text-black font-semibold">{currentPage}</span>{" "}
                of{" "}
                <span className="text-black font-semibold">{totalPages}</span>
              </span>

              <button
                type="button"
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="flex items-center gap-1.5 px-3 py-2 text-sm font-semibold bg-white border border-zinc-200 rounded-xl text-zinc-600 hover:border-zinc-300 transition-colors disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-zinc-200"
              >
                <span className="hidden sm:inline">Next</span>
                <ArrowRight size={16} />
              </button>
            </div>
          )}
        </div>
      )}

      <RequestActionModal
        modal={modal}
        onClose={closeDialog}
        staffUsers={staffUsers}
        currentUserId={currentUserId}
      />

      <style jsx global>{`
                .hide-scrollbar::-webkit-scrollbar {
                    display: none;
                }
                .hide-scrollbar {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
            `}</style>
    </div>
  );
}
