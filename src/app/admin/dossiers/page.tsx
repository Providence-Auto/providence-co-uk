"use client";

import {
  Car,
  Check,
  ChevronDown,
  Copy,
  Edit3,
  ExternalLink,
  Globe,
  Link2,
  Loader2,
  MoreHorizontal,
  Plus,
  Search,
  Tag,
  Trash2,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useState, useTransition } from "react";
import { toast } from "sonner";
// Actions
import {
  deleteSpecDossier,
  getAllSpecDossiers,
  updateDossierStatus,
} from "@/actions/spec-actions";
import { Badge } from "@/components/ui/badge";
// UI Components
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { isAuctionListing } from "@/lib/listing-audience";
import {
  DOSSIER_STATUSES,
  type DossierStatus,
  galleryPathForDossier,
  isLiveStatus,
} from "@/lib/vehicle";

export default function InventoryPage() {
  const [dossiers, setDossiers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [isPending, startTransition] = useTransition();

  // 1. Fetch Data on Mount
  // useCallback keeps the function reference stable so the effect below runs
  // once on mount instead of looping (a new function each render would keep
  // re-triggering the effect and re-fetching forever).
  const fetchDossiers = useCallback(async () => {
    setLoading(true);
    // `finally` is what keeps the spinner from becoming permanent: a rejected
    // server action (expired session, redeploy, network blip) would otherwise
    // skip setLoading(false) entirely.
    try {
      const res = await getAllSpecDossiers();
      if (res.success) setDossiers(res.data);
    } catch (err) {
      console.error("[admin/dossiers] Failed to load dossiers:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDossiers();
  }, [fetchDossiers]);

  // 2. Delete Handler
  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure? This will permanently remove this template."))
      return;

    startTransition(async () => {
      const res = await deleteSpecDossier(id);
      if (res.success) {
        setDossiers((prev) => prev.filter((d) => d._id !== id));
      } else {
        alert(res.message);
      }
    });
  };

  // 2b. Quick status change from the badge. The row shows the new status at
  // once and goes back if the server refuses (an auction car missing its
  // details, a listing with no slug), with the server's reason in a toast.
  const [statusSavingId, setStatusSavingId] = useState<string | null>(null);
  const handleStatusChange = async (id: string, status: DossierStatus) => {
    const previous = dossiers.find((d) => d._id === id)?.status;
    if ((previous || "Draft") === status) return;
    setStatusSavingId(id);
    setDossiers((prev) =>
      prev.map((d) => (d._id === id ? { ...d, status } : d)),
    );
    try {
      const res = await updateDossierStatus(id, status);
      if (!res.success) throw new Error(res.message);
      toast.success(res.message);
    } catch (err) {
      setDossiers((prev) =>
        prev.map((d) => (d._id === id ? { ...d, status: previous } : d)),
      );
      toast.error(
        err instanceof Error && err.message
          ? err.message
          : "Failed to update status.",
      );
    } finally {
      setStatusSavingId(null);
    }
  };

  // 3. Dynamic Filter Logic
  const filteredDossiers = dossiers.filter((d) => {
    const query = search.toLowerCase();
    return (
      d.make?.toLowerCase().includes(query) ||
      d.model?.toLowerCase().includes(query) ||
      d.year?.toLowerCase().includes(query) ||
      d.trim?.toLowerCase().includes(query) ||
      d.countryOfOrigin?.toLowerCase().includes(query)
    );
  });

  // 4. Calculate Stats (checks for both new and legacy statuses)
  const activeCount = dossiers.filter(
    (d) => d.status === "Active" || d.status === "Published",
  ).length;
  const draftCount = dossiers.filter(
    (d) => d.status === "Draft" || !d.status,
  ).length;

  // Helper: Safe Image Resolver
  const getThumbnail = (d: any) => {
    if (d.images && d.images.length > 0) return d.images[0];
    return null;
  };

  // Helper: Badge Color Mapping
  const getStatusColor = (status: string) => {
    // Handles new "Active" and legacy "Published"
    if (status === "Active" || status === "Published") {
      return "bg-emerald-100 text-emerald-800 border-emerald-200";
    }
    // Handles new "Archived" and legacy "Sold"
    if (status === "Archived" || status === "Sold") {
      return "bg-zinc-800 text-white border-zinc-800";
    }
    // Default (Draft)
    return "bg-amber-100 text-amber-800 border-amber-200";
  };

  return (
    <div className="p-6 lg:p-10 space-y-8 max-w-[1600px] mx-auto pb-24">
      {/* HEADER */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900">
            Spec Templates
          </h1>
          <p className="text-zinc-500 mt-1">
            Master Vehicle Blueprints | Providence Auto
          </p>
        </div>

        <Link href="/admin/specs">
          <Button className="rounded-2xl bg-black text-white h-12 px-8 hover:scale-[1.02] transition-feedback gap-2 shadow-xl shadow-black/5">
            <Plus size={18} /> New Template
          </Button>
        </Link>
      </div>

      {/* SEARCH & STATS STRIP */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-8 relative">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400"
            size={18}
          />
          <Input
            placeholder="Search by Make, Model, Year, or Origin..."
            className="pl-12 h-14 rounded-[1.5rem] border-black/5 bg-white shadow-sm focus:ring-black"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="lg:col-span-4 flex gap-4">
          <div className="flex-1 bg-zinc-900 rounded-[1.5rem] p-4 text-white shadow-sm">
            <p className="text-[9px] uppercase font-bold text-zinc-400 tracking-[0.2em]">
              Active Specs
            </p>
            <p className="text-2xl font-black italic text-white">
              {activeCount}
            </p>
          </div>
          <div className="flex-1 bg-white border border-black/5 rounded-[1.5rem] p-4 shadow-sm">
            <p className="text-[9px] uppercase font-bold text-zinc-400 tracking-[0.2em]">
              Drafts
            </p>
            <p className="text-2xl font-black italic text-zinc-900">
              {draftCount}
            </p>
          </div>
        </div>
      </div>

      {/* DATA TABLE */}
      <div className="bg-white border border-black/5 rounded-[2.5rem] overflow-hidden shadow-sm min-h-[400px]">
        {loading ? (
          <div className="flex flex-col items-center justify-center h-[400px] gap-3 text-zinc-400">
            <Loader2 className="animate-spin" size={32} />
            <p className="font-medium">Accessing Database...</p>
          </div>
        ) : filteredDossiers.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-[400px] text-zinc-400">
            <Car size={48} strokeWidth={1} className="mb-4 opacity-20" />
            <p className="font-medium">
              No templates found matching your search.
            </p>
          </div>
        ) : (
          <Table>
            <TableHeader className="bg-zinc-50/50 border-b border-black/5">
              <TableRow className="border-black/5 hover:bg-transparent">
                <TableHead className="py-6 pl-10 text-[11px] font-black uppercase text-zinc-400 tracking-widest">
                  Template Overview
                </TableHead>
                <TableHead className="text-[11px] font-black uppercase text-zinc-400 tracking-widest">
                  Powertrain & Specs
                </TableHead>
                <TableHead className="text-[11px] font-black uppercase text-zinc-400 tracking-widest">
                  Status
                </TableHead>
                <TableHead className="text-[11px] font-black uppercase text-zinc-400 tracking-widest text-right pr-10">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredDossiers.map((d) => {
                const thumb = getThumbnail(d);

                // Public path: clean slug for live templates, _id fallback for drafts.
                const publicPath = galleryPathForDossier(d);
                const publicUrl = publicPath
                  ? typeof window !== "undefined"
                    ? `${window.location.origin}${publicPath}`
                    : publicPath
                  : "";
                const live = isLiveStatus(d.status);

                return (
                  <TableRow
                    key={d._id}
                    className="border-black/5 group hover:bg-zinc-50/50 transition-colors"
                  >
                    {/* Template Overview Column */}
                    <TableCell className="py-6 pl-10">
                      <div className="flex items-center gap-4">
                        {thumb ? (
                          <div className="w-16 h-12 rounded-xl bg-zinc-100 overflow-hidden relative shrink-0 border border-black/5">
                            <img
                              src={thumb}
                              alt="Template thumbnail"
                              className="w-full h-full object-cover"
                            />
                          </div>
                        ) : (
                          <div className="w-16 h-12 rounded-xl bg-zinc-100 flex items-center justify-center text-zinc-400 shrink-0 border border-black/5 group-hover:bg-zinc-900 group-hover:text-white transition-colors">
                            <Car size={20} />
                          </div>
                        )}
                        <div>
                          <h4 className="font-black text-zinc-900 text-base">
                            {d.year || "Year"} {d.make || "Make"}{" "}
                            {d.model || "Model"}
                          </h4>
                          <p className="text-xs text-zinc-500 font-medium mt-0.5">
                            {d.trim || "Base Trim"}
                          </p>
                          {isAuctionListing(d.audience) ? (
                            <span className="mt-1.5 inline-block rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-bold text-amber-800">
                              Auction
                              {d.auction?.date ? ` · ${d.auction.date}` : ""}
                            </span>
                          ) : null}
                        </div>
                      </div>
                    </TableCell>

                    {/* Powertrain Column */}
                    <TableCell>
                      <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-2">
                          <Zap size={14} className="text-zinc-400 shrink-0" />
                          <span className="font-medium text-sm text-zinc-700">
                            {d.engineConfig || "Engine N/A"}{" "}
                            {d.displacement ? `(${d.displacement})` : ""}
                          </span>
                        </div>
                        <div className="flex gap-2">
                          <Badge
                            variant="outline"
                            className="text-[10px] bg-white border-black/10 text-zinc-500 px-2 py-0 gap-1"
                          >
                            <Globe size={10} /> {d.countryOfOrigin || "Global"}
                          </Badge>
                          <Badge
                            variant="outline"
                            className="text-[10px] bg-white border-black/10 text-zinc-500 px-2 py-0 gap-1"
                          >
                            <Tag size={10} /> {d.features?.length || 0} Features
                          </Badge>
                        </div>
                      </div>
                    </TableCell>

                    {/* Status Column — click the badge to change it */}
                    <TableCell>
                      <div className="flex flex-col items-start gap-1.5">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <button
                              type="button"
                              disabled={statusSavingId === d._id}
                              aria-label={`Status: ${d.status || "Draft"}. Change status`}
                              className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider cursor-pointer hover:brightness-95 transition-feedback disabled:cursor-wait disabled:opacity-70 ${getStatusColor(d.status)}`}
                            >
                              {statusSavingId === d._id ? (
                                <Loader2 size={10} className="animate-spin" />
                              ) : null}
                              {d.status || "Draft"}
                              <ChevronDown size={10} className="opacity-60" />
                            </button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent
                            align="start"
                            className="w-40 rounded-2xl p-2 shadow-2xl border-black/5 bg-white"
                          >
                            <DropdownMenuLabel className="text-[10px] font-black uppercase text-zinc-400 px-3 py-2">
                              Set status
                            </DropdownMenuLabel>
                            <DropdownMenuSeparator className="bg-black/5" />
                            {DOSSIER_STATUSES.map((s) => {
                              const current = (d.status || "Draft") === s;
                              return (
                                <DropdownMenuItem
                                  key={s}
                                  disabled={current}
                                  onClick={() => handleStatusChange(d._id, s)}
                                  className="gap-2 rounded-xl cursor-pointer py-2 font-medium hover:bg-zinc-50"
                                >
                                  <span
                                    className={`h-2 w-2 rounded-full border ${getStatusColor(s)}`}
                                  />
                                  {s}
                                  {current ? (
                                    <Check
                                      size={14}
                                      className="ml-auto text-zinc-500"
                                    />
                                  ) : null}
                                </DropdownMenuItem>
                              );
                            })}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </TableCell>

                    {/* Actions */}
                    <TableCell className="pr-10 text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="ghost"
                            className="h-10 w-10 p-0 rounded-xl hover:bg-zinc-900 hover:text-white transition-colors"
                          >
                            <MoreHorizontal className="h-5 w-5" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent
                          align="end"
                          className="w-56 rounded-2xl p-2 shadow-2xl border-black/5 bg-white"
                        >
                          <DropdownMenuLabel className="text-[10px] font-black uppercase text-zinc-400 px-3 py-2">
                            Template Control
                          </DropdownMenuLabel>
                          <DropdownMenuSeparator className="bg-black/5" />

                          {/* Updated Edit Route */}
                          <Link href={`/admin/specs?editId=${d._id}`}>
                            <DropdownMenuItem className="gap-3 rounded-xl cursor-pointer py-3 font-medium hover:bg-zinc-50">
                              <Edit3 size={16} className="text-zinc-500" /> Edit
                              Blueprint
                            </DropdownMenuItem>
                          </Link>

                          {/* View the public page — clean slug URL for live templates,
                                                        _id preview for drafts. */}
                          <DropdownMenuItem
                            asChild
                            className="gap-3 rounded-xl cursor-pointer py-3 font-medium hover:bg-zinc-50"
                          >
                            <Link
                              href={publicPath || "#"}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <ExternalLink
                                size={16}
                                className="text-zinc-500"
                              />
                              {live ? "View Live Page" : "Preview Draft Page"}
                            </Link>
                          </DropdownMenuItem>

                          {/* Show + copy the exact URL that was created. */}
                          <div className="px-3 py-2">
                            <p className="text-[9px] font-black uppercase text-zinc-400 tracking-widest mb-1 flex items-center gap-1">
                              <Link2 size={11} />{" "}
                              {live ? "Live URL" : "Draft URL"}
                            </p>
                            <p className="text-[11px] text-zinc-600 font-mono break-all leading-snug">
                              {publicPath || "—"}
                            </p>
                          </div>
                          <DropdownMenuItem
                            onClick={() => {
                              if (!publicUrl) return;
                              navigator.clipboard?.writeText(publicUrl);
                            }}
                            disabled={!publicPath}
                            className="gap-3 rounded-xl cursor-pointer py-3 font-medium hover:bg-zinc-50"
                          >
                            <Copy size={16} className="text-zinc-500" /> Copy
                            URL
                          </DropdownMenuItem>

                          <DropdownMenuSeparator className="bg-black/5" />
                          <DropdownMenuItem
                            onClick={() => handleDelete(d._id)}
                            disabled={isPending}
                            className="gap-3 rounded-xl cursor-pointer py-3 text-red-600 focus:bg-red-50 focus:text-red-600 font-bold"
                          >
                            <Trash2 size={16} /> Delete Template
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
    </div>
  );
}
