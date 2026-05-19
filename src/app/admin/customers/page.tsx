"use client";

import { motion } from "framer-motion";
import { Crown, Phone, Search, Star } from "lucide-react";
import { useState, useEffect } from "react";
import { useReactTable, getCoreRowModel, getFilteredRowModel, getPaginationRowModel, flexRender, type ColumnDef } from "@tanstack/react-table";
import { Badge } from "@/components/ui/badge";
import { useAdminAuth } from "@/hooks/use-admin-auth";
import { adminFetch } from "@/hooks/use-admin-data";
import { cn } from "@/lib/utils";

interface Customer {
  id: string; name: string; email?: string; phone: string;
  loyaltyPoints: number; segment?: string; vipTag?: string;
  reservations?: { id: string }[];
  createdAt: string;
}

const segmentStyles: Record<string, string> = {
  VIP: "gold", Regular: "blue", Occasional: "purple", New: "emerald",
};

export default function CustomersPage() {
  const { token } = useAdminAuth();
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [globalFilter, setGlobalFilter] = useState("");

  useEffect(() => {
    if (!token) return;
    adminFetch<Customer[]>("/customers", token)
      .then(setCustomers)
      .catch(() => setCustomers([]))
      .finally(() => setLoading(false));
  }, [token]);

  const columns: ColumnDef<Customer>[] = [
    {
      accessorKey: "name",
      header: "Customer",
      cell: ({ row }) => (
        <div className="flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-full bg-gold/10 text-sm font-bold text-gold">{row.original.name.charAt(0)}</span>
          <div>
            <div className="flex items-center gap-1.5">
              <p className="font-medium">{row.original.name}</p>
              {row.original.vipTag && <Crown size={12} className="text-gold" />}
            </div>
            <p className="text-xs text-muted">{row.original.email ?? "—"}</p>
          </div>
        </div>
      ),
    },
    {
      accessorKey: "phone",
      header: "Phone",
      cell: ({ row }) => (
        <div className="flex items-center gap-1.5 text-sm text-muted">
          <Phone size={12} className="text-gold" />{row.original.phone}
        </div>
      ),
    },
    {
      accessorKey: "reservations",
      header: "Visits",
      cell: ({ row }) => <span className="font-semibold">{row.original.reservations?.length ?? 0}</span>,
    },
    {
      accessorKey: "loyaltyPoints",
      header: "Points",
      cell: ({ row }) => (
        <div className="flex items-center gap-1.5">
          <Star size={12} className="text-gold" fill="currentColor" />
          <span>{row.original.loyaltyPoints}</span>
        </div>
      ),
    },
    {
      accessorKey: "segment",
      header: "Segment",
      cell: ({ row }) => row.original.segment ? (
        <Badge variant={(segmentStyles[row.original.segment] as never) ?? "default"}>{row.original.segment}</Badge>
      ) : <span className="text-muted text-xs">—</span>,
    },
    {
      accessorKey: "createdAt",
      header: "Joined",
      cell: ({ row }) => <span className="text-sm text-muted">{new Date(row.original.createdAt).toLocaleDateString("en-IN")}</span>,
    },
  ];

  const table = useReactTable({
    data: customers,
    columns,
    state: { globalFilter },
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize: 10 } },
  });

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-4">
        {[
          { label: "Total Customers", value: customers.length },
          { label: "VIP Members", value: customers.filter((c) => c.segment === "VIP").length },
          { label: "Avg. Points", value: customers.length ? Math.round(customers.reduce((s, c) => s + c.loyaltyPoints, 0) / customers.length) : 0 },
          { label: "New This Month", value: customers.filter((c) => new Date(c.createdAt).getMonth() === new Date().getMonth()).length },
        ].map((stat, i) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
            className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
            <p className="text-3xl font-bold text-gold">{stat.value}</p>
            <p className="mt-1 text-xs text-muted">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="rounded-xl border border-white/10 bg-white/[0.04] p-5">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="font-display text-xl">Customer Directory</h2>
          <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3 py-2">
            <Search size={14} className="text-muted" />
            <input className="w-40 bg-transparent text-sm outline-none placeholder:text-muted/60" placeholder="Search customers..." value={globalFilter} onChange={(e) => setGlobalFilter(e.target.value)} />
          </div>
        </div>

        {loading ? (
          <div className="flex h-40 items-center justify-center text-muted text-sm">Loading customers...</div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-white/10">
                  {table.getHeaderGroups().map((hg) => (
                    <tr key={hg.id}>
                      {hg.headers.map((header) => (
                        <th key={header.id} className="pb-3 pr-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                          {flexRender(header.column.columnDef.header, header.getContext())}
                        </th>
                      ))}
                    </tr>
                  ))}
                </thead>
                <tbody>
                  {table.getRowModel().rows.length === 0 ? (
                    <tr><td colSpan={6} className="py-10 text-center text-muted text-sm">No customers yet</td></tr>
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
              <span>{customers.length} total customers</span>
              <div className="flex gap-2">
                <button onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()} className="rounded-full border border-white/10 px-3 py-1.5 disabled:opacity-40 hover:text-white">Prev</button>
                <button onClick={() => table.nextPage()} disabled={!table.getCanNextPage()} className="rounded-full border border-white/10 px-3 py-1.5 disabled:opacity-40 hover:text-white">Next</button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
