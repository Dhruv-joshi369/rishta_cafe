"use client";

import { motion } from "framer-motion";
import { Calendar, Check, ChevronDown, Clock, Filter, MoreHorizontal, Phone, Plus, Search, Users, X, MessageSquare } from "lucide-react";
import type React from "react";
import { useState, useMemo, useEffect } from "react";
import { useReactTable, getCoreRowModel, getFilteredRowModel, getPaginationRowModel, getSortedRowModel, flexRender, type ColumnDef, type SortingState } from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { Badge, statusVariant } from "@/components/ui/badge";
import { useToast } from "@/components/ui/toast";
import { useAdminAuth } from "@/hooks/use-admin-auth";
import { adminFetch } from "@/hooks/use-admin-data";
import { cn } from "@/lib/utils";

type ReservationStatus = "Pending" | "Confirmed" | "Rejected" | "Completed" | "Cancelled";

interface Reservation {
  id: string;
  guestName: string;
  email?: string;
  phone: string;
  reservationAt: string;
  guestCount: number;
  tableCode?: string;
  status: string;
  estimatedSpend?: string;
  specialRequest?: string;
  source?: string;
}

const STATUS_TABS = ["All", "Pending", "Confirmed", "Completed", "Rejected", "Cancelled"] as const;

export default function ReservationsPage() {
  const { token } = useAdminAuth();
  const [data, setData] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);
  const [globalFilter, setGlobalFilter] = useState("");
  const [sorting, setSorting] = useState<SortingState>([]);
  const [statusFilter, setStatusFilter] = useState("All");
  const [selected, setSelected] = useState<Reservation | null>(null);
  const { success, error: toastError } = useToast();

  // Load reservations from backend
  useEffect(() => {
    if (!token) return;
    setLoading(true);
    adminFetch<Reservation[]>("/reservations", token)
      .then(setData)
      .catch(() => setData([]))
      .finally(() => setLoading(false));
  }, [token]);

  const counts = useMemo(() => {
    const c: Record<string, number> = { All: data.length };
    STATUS_TABS.slice(1).forEach((s) => { c[s] = data.filter((r) => r.status.toLowerCase() === s.toLowerCase()).length; });
    return c;
  }, [data]);

  const filteredData = useMemo(
    () => statusFilter === "All" ? data : data.filter((r) => r.status.toLowerCase() === statusFilter.toLowerCase()),
    [data, statusFilter],
  );

  const updateStatus = async (id: string, status: string) => {
    if (!token) return;
    try {
      await adminFetch(`/reservations/${id}/status`, token, { method: "PATCH", body: { status: status.toUpperCase() } });
      setData((prev) => prev.map((r) => r.id === id ? { ...r, status } : r));
      setSelected(null);
      if (status === "Confirmed") success("Reservation Confirmed", "Guest has been notified.");
      if (status === "Rejected") toastError("Reservation Rejected");
      if (status === "Completed") success("Marked as Completed");
    } catch {
      toastError("Failed to update status");
    }
  };

  const columns: ColumnDef<Reservation>[] = [
    {
      accessorKey: "guestName",
      header: "Guest",
      cell: ({ row }) => (
        <div>
          <p className="font-medium">{row.original.guestName}</p>
          <p className="text-xs text-muted">{row.original.email ?? row.original.phone}</p>
        </div>
      ),
    },
    {
      accessorKey: "reservationAt",
      header: "Date & Time",
      cell: ({ row }) => {
        const d = new Date(row.original.reservationAt);
        return (
          <div>
            <p className="text-sm">{d.toLocaleDateString("en-IN")}</p>
            <p className="text-xs text-muted">{d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}</p>
          </div>
        );
      },
    },
    {
      accessorKey: "guestCount",
      header: "Guests",
      cell: ({ row }) => (
        <div className="flex items-center gap-1.5">
          <Users size={13} className="text-muted" />
          <span>{row.original.guestCount}</span>
        </div>
      ),
    },
    { accessorKey: "tableCode", header: "Table", cell: ({ row }) => <span className="text-muted">{row.original.tableCode ?? "—"}</span> },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => <Badge variant={statusVariant(row.original.status)}>{row.original.status}</Badge>,
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => (
        <div className="flex items-center gap-1.5">
          {row.original.status === "PENDING" || row.original.status === "Pending" ? (
            <>
              <button onClick={() => updateStatus(row.original.id, "Confirmed")} className="grid size-7 place-items-center rounded-full bg-emerald-400/10 text-emerald-400 hover:bg-emerald-400/20" aria-label="Confirm"><Check size={12} /></button>
              <button onClick={() => updateStatus(row.original.id, "Rejected")} className="grid size-7 place-items-center rounded-full bg-red-400/10 text-red-400 hover:bg-red-400/20" aria-label="Reject"><X size={12} /></button>
            </>
          ) : null}
          <button onClick={() => setSelected(row.original)} className="grid size-7 place-items-center rounded-full border border-white/10 text-muted hover:text-white" aria-label="Details"><MoreHorizontal size={12} /></button>
        </div>
      ),
    },
  ];

  const table = useReactTable({
    data: filteredData,
    columns,
    state: { globalFilter, sorting },
    onGlobalFilterChange: setGlobalFilter,
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    initialState: { pagination: { pageSize: 10 } },
  });

  return (
    <div className="space-y-6">
      {/* Status tabs */}
      <div className="grid gap-3 sm:grid-cols-3 xl:grid-cols-6">
        {STATUS_TABS.map((s, i) => (
          <motion.button key={s} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            onClick={() => setStatusFilter(s)}
            className={cn("rounded-xl border p-4 text-left transition-all", statusFilter === s ? "border-gold/40 bg-gold/10" : "border-white/10 bg-white/[0.04] hover:border-white/20")}>
            <p className="text-2xl font-bold">{counts[s] ?? 0}</p>
            <p className="mt-1 text-xs text-muted">{s}</p>
          </motion.button>
        ))}
      </div>

      {/* Table */}
      <div className="rounded-xl border border-white/10 bg-white/[0.04] p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-xl">All Reservations</h2>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3 py-2">
              <Search size={14} className="text-muted" />
              <input className="w-40 bg-transparent text-sm outline-none placeholder:text-muted/60" placeholder="Search guests..." value={globalFilter} onChange={(e) => setGlobalFilter(e.target.value)} />
            </div>
            <Button size="default"><Plus size={14} /> New Booking</Button>
          </div>
        </div>

        {loading ? (
          <div className="flex h-40 items-center justify-center text-muted text-sm">Loading reservations...</div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-white/10">
                  {table.getHeaderGroups().map((hg) => (
                    <tr key={hg.id}>
                      {hg.headers.map((header) => (
                        <th key={header.id} className="pb-3 pr-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted cursor-pointer" onClick={header.column.getToggleSortingHandler()}>
                          <span className="flex items-center gap-1">
                            {flexRender(header.column.columnDef.header, header.getContext())}
                            {header.column.getIsSorted() === "asc" && <ChevronDown size={11} className="rotate-180" />}
                            {header.column.getIsSorted() === "desc" && <ChevronDown size={11} />}
                          </span>
                        </th>
                      ))}
                    </tr>
                  ))}
                </thead>
                <tbody>
                  {table.getRowModel().rows.length === 0 ? (
                    <tr><td colSpan={6} className="py-10 text-center text-muted text-sm">No reservations found</td></tr>
                  ) : table.getRowModel().rows.map((row) => (
                    <tr key={row.id} className="border-b border-white/5 hover:bg-white/[0.02]">
                      {row.getVisibleCells().map((cell) => (
                        <td key={cell.id} className="py-3 pr-4">{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-4 flex items-center justify-between text-xs text-muted">
              <span>Page {table.getState().pagination.pageIndex + 1} of {table.getPageCount()} · {filteredData.length} total</span>
              <div className="flex gap-2">
                <button onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()} className="rounded-full border border-white/10 px-3 py-1.5 disabled:opacity-40 hover:text-white">Prev</button>
                <button onClick={() => table.nextPage()} disabled={!table.getCanNextPage()} className="rounded-full border border-white/10 px-3 py-1.5 disabled:opacity-40 hover:text-white">Next</button>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Detail Modal */}
      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected?.guestName ?? ""} description={selected?.email ?? selected?.phone} size="md">
        {selected && (
          <>
            <div className="grid gap-3 text-sm">
              <InfoRow icon={<Calendar size={14} />} label="Date & Time" value={new Date(selected.reservationAt).toLocaleString("en-IN")} />
              <InfoRow icon={<Users size={14} />} label="Party Size" value={`${selected.guestCount} guests`} />
              <InfoRow icon={<Clock size={14} />} label="Table" value={selected.tableCode ?? "Not assigned"} />
              <InfoRow icon={<Phone size={14} />} label="Phone" value={selected.phone} />
              <InfoRow icon={<MessageSquare size={14} />} label="Special Request" value={selected.specialRequest ?? "None"} />
            </div>
            <div className="mt-5 flex gap-2">
              {(selected.status === "PENDING" || selected.status === "Pending") && (
                <>
                  <Button onClick={() => updateStatus(selected.id, "Confirmed")} className="flex-1"><Check size={14} /> Confirm</Button>
                  <Button variant="glass" onClick={() => updateStatus(selected.id, "Rejected")} className="flex-1"><X size={14} /> Reject</Button>
                </>
              )}
              {(selected.status === "CONFIRMED" || selected.status === "Confirmed") && (
                <Button onClick={() => updateStatus(selected.id, "Completed")} className="flex-1">Mark Completed</Button>
              )}
            </div>
          </>
        )}
      </Modal>
    </div>
  );
}

function InfoRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-3">
      <span className="mt-0.5 text-gold">{icon}</span>
      <div>
        <p className="text-[10px] uppercase tracking-[0.16em] text-muted">{label}</p>
        <p className="mt-0.5">{value}</p>
      </div>
    </div>
  );
}
