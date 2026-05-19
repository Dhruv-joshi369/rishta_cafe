"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight, Check, ChevronRight, CloudUpload, Eye,
  GripVertical, LockKeyhole, MoreHorizontal, Settings,
  Shield, SlidersHorizontal, Sparkles, Upload, RefreshCw,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type React from "react";
import { useMemo, useState, useEffect } from "react";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, LineChart, Line,
} from "recharts";
import { Button } from "@/components/ui/button";
import {
  activityLog, analyticsSeries, kpis as mockKpis, menuItems,
  permissionsMatrix, reservations, websiteSections,
} from "@/data/admin-dashboard";
import { useAdminAuth } from "@/hooks/use-admin-auth";
import { adminFetch } from "@/hooks/use-admin-data";
import { cn } from "@/lib/utils";

const statusStyles: Record<string, string> = {
  Published: "border-emerald-400/25 bg-emerald-400/10 text-emerald-200",
  Scheduled: "border-blue-400/25 bg-blue-400/10 text-blue-200",
  Review: "border-amber-400/25 bg-amber-400/10 text-amber-200",
  Pending: "border-amber-400/25 bg-amber-400/10 text-amber-200",
  Confirmed: "border-emerald-400/25 bg-emerald-400/10 text-emerald-200",
  Completed: "border-white/15 bg-white/10 text-white",
  Rejected: "border-red-400/25 bg-red-400/10 text-red-200",
  Cancelled: "border-red-400/25 bg-red-400/10 text-red-200",
};

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number; name: string }>; label?: string }) => {
  if (active && payload?.length) {
    return (
      <div className="rounded-lg border border-white/10 bg-black/90 p-3 text-xs backdrop-blur-xl">
        <p className="mb-1 font-semibold text-gold">{label}</p>
        {payload.map((p) => (
          <p key={p.name} className="text-muted">
            {p.name}: <span className="text-white">{p.value}</span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function AdminDashboardPage() {
  const { token } = useAdminAuth();
  const [sections, setSections] = useState(websiteSections);
  const [liveKpis, setLiveKpis] = useState(mockKpis);
  const [liveChart, setLiveChart] = useState(analyticsSeries);

  // Load live analytics
  useEffect(() => {
    if (!token) return;
    adminFetch<{ visitors: { total: number; today: number }; reservations: { total: number; today: number; pending: number }; customers: { total: number }; content: { menuItems: number } }>("/analytics/overview", token)
      .then((data) => {
        setLiveKpis([
          { label: "Total Visitors", value: data.visitors.total.toLocaleString(), delta: `+${data.visitors.today} today`, tone: "gold" },
          { label: "Reservations", value: data.reservations.total.toLocaleString(), delta: `${data.reservations.pending} pending`, tone: "emerald" },
          { label: "Customers", value: data.customers.total.toLocaleString(), delta: "Registered", tone: "blue" },
          { label: "Menu Items", value: data.content.menuItems.toLocaleString(), delta: "Active", tone: "violet" },
        ]);
      })
      .catch(() => { /* keep mock data */ });

    adminFetch<typeof analyticsSeries>("/analytics/weekly", token)
      .then((data) => { if (data?.length) setLiveChart(data); })
      .catch(() => { /* keep mock */ });
  }, [token]);

  const moveSection = (from: number, direction: -1 | 1) => {
    const to = from + direction;
    if (to < 0 || to >= sections.length) return;
    setSections((current) => {
      const copy = [...current];
      const [item] = copy.splice(from, 1);
      copy.splice(to, 0, item);
      return copy.map((s, i) => ({ ...s, order: i + 1 }));
    });
  };

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {liveKpis.map((kpi, index) => (
          <motion.article
            key={kpi.label}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.07 }}
            className="rounded-xl border border-white/10 bg-white/[0.055] p-5 shadow-glass"
          >
            <div className="flex items-start justify-between">
              <p className="text-sm text-muted">{kpi.label}</p>
              <span className="rounded-full border border-gold/20 bg-gold/10 px-2 py-0.5 text-xs text-gold">{kpi.delta}</span>
            </div>
            <p className="mt-4 font-display text-4xl">{kpi.value}</p>
            <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full bg-gold"
                initial={{ width: 0 }}
                animate={{ width: `${60 + index * 9}%` }}
                transition={{ duration: 0.9, delay: index * 0.07 }}
              />
            </div>
          </motion.article>
        ))}
      </section>

      {/* Analytics + Live Preview */}
      <section className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
        <Panel title="Revenue Analytics" action="Recharts Live">
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={analyticsSeries} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="goldGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#D4AF37" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
              <XAxis dataKey="day" tick={{ fill: "#B3B3B3", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#B3B3B3", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="revenue" name="Revenue" stroke="#D4AF37" strokeWidth={2} fill="url(#goldGrad)" />
              <Line type="monotone" dataKey="reservations" name="Reservations" stroke="#60a5fa" strokeWidth={1.5} dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </Panel>

        <Panel title="Live Preview" action="Open Site">
          <div className="relative min-h-64 overflow-hidden rounded-xl border border-white/10">
            <Image src="/rista/hero-cafe.jpeg" alt="Live website preview" fill sizes="35vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-4">
              <p className="text-[10px] uppercase tracking-[0.28em] text-gold">Homepage Preview</p>
              <h2 className="mt-2 font-display text-3xl">Good Food Great Mood.</h2>
              <p className="mt-1 text-xs text-muted">Manage hero, sections, SEO & theme without code.</p>
            </div>
            <button className="absolute right-3 top-3 grid size-9 place-items-center rounded-full border border-white/15 bg-black/50" aria-label="Preview">
              <Eye size={15} />
            </button>
          </div>
        </Panel>
      </section>

      {/* Visitor + Reservation Charts */}
      <section className="grid gap-6 xl:grid-cols-2">
        <Panel title="Weekly Visitors" action="Traffic">
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={analyticsSeries} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
              <XAxis dataKey="day" tick={{ fill: "#B3B3B3", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#B3B3B3", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="visitors" name="Visitors" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Panel>

        <Panel title="Reservation Trend" action="Bookings">
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={analyticsSeries} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
              <XAxis dataKey="day" tick={{ fill: "#B3B3B3", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#B3B3B3", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="reservations" name="Reservations" stroke="#D4AF37" strokeWidth={2} dot={{ fill: "#D4AF37", r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </Panel>
      </section>

      {/* CMS Builder + Hero Controls */}
      <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <Panel title="CMS Homepage Builder" action="Drag & Publish">
          <div className="space-y-3">
            {sections.map((section, index) => (
              <div
                key={section.title}
                draggable
                className="grid gap-3 rounded-xl border border-white/10 bg-black/30 p-4 lg:grid-cols-[auto_1fr_auto] lg:items-center"
              >
                <div className="flex items-center gap-3">
                  <GripVertical className="text-muted" size={16} />
                  <span className="grid size-8 place-items-center rounded-full bg-white/10 text-xs">{section.order}</span>
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-ui text-sm font-semibold uppercase tracking-[0.16em]">{section.title}</h3>
                    <StatusBadge value={section.status} />
                  </div>
                  <p className="mt-1 text-xs text-muted">{section.control} · {section.updated}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    className="rounded-full border border-white/10 px-2.5 py-1.5 text-xs text-muted hover:text-white"
                    onClick={() => moveSection(index, -1)}
                  >↑</button>
                  <button
                    className="rounded-full border border-white/10 px-2.5 py-1.5 text-xs text-muted hover:text-white"
                    onClick={() => moveSection(index, 1)}
                  >↓</button>
                  <button className="grid size-9 place-items-center rounded-full border border-white/10">
                    <MoreHorizontal size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <Link href="/admin/cms">
            <Button variant="glass" className="mt-4 w-full">
              Open Full CMS Builder <ChevronRight size={14} />
            </Button>
          </Link>
        </Panel>

        <Panel title="Hero & Theme Controls" action="Autosaved">
          <div className="space-y-3">
            <ControlRow icon={<Upload size={16} />} title="Hero Video" value="hero-cafe.mp4 · mobile + desktop" />
            <ControlRow icon={<Sparkles size={16} />} title="Animated Headline" value="Rotating luxury dining copy enabled" />
            <ControlRow icon={<SlidersHorizontal size={16} />} title="Brand Colors" value="Gold, obsidian, pearl text palette" />
          </div>
          <Link href="/admin/hero">
            <Button variant="glass" className="mt-4 w-full">
              Open Hero Manager <ChevronRight size={14} />
            </Button>
          </Link>
        </Panel>
      </section>

      {/* Reservations + Menu */}
      <section className="grid gap-6 xl:grid-cols-2">
        <Panel title="Recent Reservations" action="Calendar">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[36rem] text-left text-sm">
              <thead className="border-b border-white/10 text-[10px] uppercase tracking-[0.18em] text-muted">
                <tr>
                  <th className="pb-3">Guest</th>
                  <th>Time</th>
                  <th>Guests</th>
                  <th>Table</th>
                  <th>Status</th>
                  <th>Spend</th>
                </tr>
              </thead>
              <tbody>
                {reservations.map((row) => (
                  <tr key={row.guest} className="border-b border-white/5">
                    <td className="py-3 font-medium">{row.guest}</td>
                    <td className="text-muted">{row.time}</td>
                    <td className="text-muted">{row.guests}</td>
                    <td className="text-muted">{row.table}</td>
                    <td><StatusBadge value={row.status} /></td>
                    <td className="font-semibold text-gold">{row.spend}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Link href="/admin/reservations">
            <Button variant="glass" className="mt-4 w-full">
              Manage All Reservations <ChevronRight size={14} />
            </Button>
          </Link>
        </Panel>

        <Panel title="Menu Studio" action="82 Items">
          <div className="space-y-3">
            {menuItems.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] p-3"
              >
                <div>
                  <p className="font-ui text-sm font-semibold">{item.name}</p>
                  <p className="mt-0.5 text-xs text-muted">{item.category} · {item.badges.join(", ")}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-semibold text-gold">{item.price}</span>
                  <span className={cn("size-2.5 rounded-full", item.available ? "bg-emerald-400" : "bg-red-400")} />
                </div>
              </div>
            ))}
          </div>
          <Link href="/admin/menu">
            <Button variant="glass" className="mt-4 w-full">
              Open Menu Studio <ChevronRight size={14} />
            </Button>
          </Link>
        </Panel>
      </section>

      {/* Security + Activity */}
      <section className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
        <Panel title="Role Permissions" action="JWT + 2FA">
          <div className="space-y-2">
            <div className="grid grid-cols-[1fr_repeat(4,2rem)] gap-2 px-3 text-[10px] uppercase tracking-[0.14em] text-muted">
              <span>Module</span>
              <span className="text-center">SA</span>
              <span className="text-center">A</span>
              <span className="text-center">M</span>
              <span className="text-center">CE</span>
            </div>
            {permissionsMatrix.map((row) => (
              <div
                key={row.module}
                className="grid grid-cols-[1fr_repeat(4,2rem)] items-center gap-2 rounded-xl border border-white/10 bg-black/30 p-3 text-sm"
              >
                <span className="text-xs">{row.module}</span>
                {[row.superAdmin, row.admin, row.manager, row.editor].map((allowed, i) => (
                  <span
                    key={i}
                    className={cn(
                      "grid size-7 place-items-center rounded-full",
                      allowed ? "bg-gold text-black" : "bg-white/10 text-muted",
                    )}
                  >
                    {allowed ? <Check size={12} /> : <LockKeyhole size={11} />}
                  </span>
                ))}
              </div>
            ))}
          </div>
          <Link href="/admin/security">
            <Button variant="glass" className="mt-4 w-full">
              Security Settings <ChevronRight size={14} />
            </Button>
          </Link>
        </Panel>

        <Panel title="Activity & Media" action="Audit Trail">
          <div className="grid gap-4 lg:grid-cols-2">
            <div className="rounded-xl border border-dashed border-gold/35 bg-gold/10 p-5 text-center">
              <CloudUpload className="mx-auto text-gold" size={30} />
              <p className="mt-3 font-ui text-xs font-semibold uppercase tracking-[0.18em]">Cloudinary Media Library</p>
              <p className="mt-2 text-xs leading-5 text-muted">Upload, tag, compress, search, reuse images & videos.</p>
              <Link href="/admin/media">
                <Button variant="glass" className="mt-3 w-full text-[10px]">Open Library</Button>
              </Link>
            </div>
            <div className="space-y-2">
              {activityLog.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2 rounded-xl border border-white/10 bg-white/[0.04] p-3 text-xs text-muted"
                >
                  <Shield className="mt-0.5 shrink-0 text-gold" size={13} />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </Panel>
      </section>
    </div>
  );
}

function Panel({ title, action, children }: { title: string; action: string; children: React.ReactNode }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-xl border border-white/10 bg-white/[0.045] p-5 shadow-glass backdrop-blur-xl"
    >
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 className="font-display text-xl">{title}</h2>
        <span className="flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] text-gold">
          {action} <ArrowUpRight size={11} />
        </span>
      </div>
      {children}
    </motion.article>
  );
}

function StatusBadge({ value }: { value: string }) {
  return (
    <span className={cn("inline-flex rounded-full border px-2 py-0.5 text-[10px] font-medium", statusStyles[value] ?? "border-white/10 bg-white/10 text-white")}>
      {value}
    </span>
  );
}

function ControlRow({ icon, title, value }: { icon: React.ReactNode; title: string; value: string }) {
  return (
    <div className="flex gap-3 rounded-xl border border-white/10 bg-black/30 p-3">
      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-gold/10 text-gold">{icon}</span>
      <div className="min-w-0 flex-1">
        <p className="font-ui text-[10px] font-semibold uppercase tracking-[0.2em]">{title}</p>
        <p className="mt-0.5 truncate text-xs text-muted">{value}</p>
      </div>
      <button className="grid size-8 shrink-0 place-items-center rounded-full border border-white/10" aria-label={`Configure ${title}`}>
        <Settings size={13} />
      </button>
    </div>
  );
}
