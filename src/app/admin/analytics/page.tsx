"use client";

import { motion } from "framer-motion";
import { AreaChart, Area, BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { TrendingUp, Users, Calendar, Eye, ArrowUpRight, ArrowDownRight, RefreshCw } from "lucide-react";
import { useEffect, useState } from "react";
import { useAdminAuth } from "@/hooks/use-admin-auth";
import { adminFetch } from "@/hooks/use-admin-data";
import { cn } from "@/lib/utils";

interface Overview {
  visitors: { total: number; today: number };
  reservations: { total: number; today: number; pending: number; confirmed: number; monthGrowth: string };
  events: { total: number; published: number };
  customers: { total: number };
  content: { menuItems: number; galleryItems: number; testimonials: number };
}

interface WeeklyRow { day: string; visitors: number; reservations: number; }

const deviceData = [
  { name: "Mobile", value: 62, color: "#D4AF37" },
  { name: "Desktop", value: 28, color: "#3b82f6" },
  { name: "Tablet", value: 10, color: "#8b5cf6" },
];

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number; name: string; color: string }>; label?: string }) => {
  if (active && payload?.length) {
    return (
      <div className="rounded-xl border border-white/10 bg-black/90 p-3 text-xs backdrop-blur-xl">
        <p className="mb-2 font-semibold text-gold">{label}</p>
        {payload.map((p) => <p key={p.name} style={{ color: p.color }}>{p.name}: <span className="text-white font-medium">{p.value}</span></p>)}
      </div>
    );
  }
  return null;
};

export default function AnalyticsPage() {
  const { token } = useAdminAuth();
  const [overview, setOverview] = useState<Overview | null>(null);
  const [weekly, setWeekly] = useState<WeeklyRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const load = async () => {
    if (!token) return;
    try {
      const [ov, wk] = await Promise.all([
        adminFetch<Overview>("/analytics/overview", token),
        adminFetch<WeeklyRow[]>("/analytics/weekly", token),
      ]);
      setOverview(ov);
      setWeekly(wk);
    } catch { /* use fallback */ }
    finally { setLoading(false); setRefreshing(false); }
  };

  useEffect(() => { void load(); }, [token]);

  const refresh = () => { setRefreshing(true); void load(); };

  const kpis = overview ? [
    { label: "Total Visitors", value: overview.visitors.total.toLocaleString(), delta: `+${overview.visitors.today} today`, up: true, icon: Eye },
    { label: "Total Reservations", value: overview.reservations.total.toLocaleString(), delta: overview.reservations.monthGrowth !== "N/A" ? `${overview.reservations.monthGrowth}% MoM` : "New", up: true, icon: Calendar },
    { label: "Total Customers", value: overview.customers.total.toLocaleString(), delta: "Registered", up: true, icon: Users },
    { label: "Menu Items", value: overview.content.menuItems.toLocaleString(), delta: `${overview.events.published} events live`, up: true, icon: TrendingUp },
  ] : [];

  return (
    <div className="space-y-6">
      {/* Refresh */}
      <div className="flex justify-end">
        <button onClick={refresh} className={cn("flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs text-muted hover:text-white transition-all", refreshing && "animate-spin")}>
          <RefreshCw size={13} /> {refreshing ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      {/* KPI Cards */}
      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-32 animate-pulse rounded-xl border border-white/10 bg-white/[0.04]" />
          ))}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {kpis.map((kpi, i) => (
            <motion.div key={kpi.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
              className="rounded-xl border border-white/10 bg-white/[0.04] p-5">
              <div className="flex items-start justify-between">
                <div className="grid size-10 place-items-center rounded-full bg-gold/10"><kpi.icon size={18} className="text-gold" /></div>
                <span className={cn("flex items-center gap-1 text-xs font-medium", kpi.up ? "text-emerald-400" : "text-red-400")}>
                  {kpi.up ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}{kpi.delta}
                </span>
              </div>
              <p className="mt-4 font-display text-3xl">{kpi.value}</p>
              <p className="mt-1 text-xs text-muted">{kpi.label}</p>
            </motion.div>
          ))}
        </div>
      )}

      {/* Weekly Chart */}
      {weekly.length > 0 && (
        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-5">
          <h2 className="mb-4 font-display text-xl">Weekly Activity</h2>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={weekly} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="visGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#D4AF37" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="resGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
              <XAxis dataKey="day" tick={{ fill: "#B3B3B3", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#B3B3B3", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: "11px", color: "#B3B3B3" }} />
              <Area type="monotone" dataKey="visitors" name="Visitors" stroke="#D4AF37" strokeWidth={2} fill="url(#visGrad)" />
              <Area type="monotone" dataKey="reservations" name="Reservations" stroke="#3b82f6" strokeWidth={2} fill="url(#resGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Stats grid */}
      {overview && (
        <div className="grid gap-6 xl:grid-cols-3">
          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-5">
            <h2 className="mb-4 font-display text-xl">Reservations</h2>
            <div className="space-y-3">
              {[
                { label: "Total", value: overview.reservations.total, color: "text-white" },
                { label: "Today", value: overview.reservations.today, color: "text-gold" },
                { label: "Pending", value: overview.reservations.pending, color: "text-amber-400" },
                { label: "Confirmed", value: overview.reservations.confirmed, color: "text-emerald-400" },
              ].map((row) => (
                <div key={row.label} className="flex items-center justify-between rounded-xl border border-white/10 bg-black/20 px-4 py-3">
                  <span className="text-sm text-muted">{row.label}</span>
                  <span className={cn("text-lg font-bold", row.color)}>{row.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-5">
            <h2 className="mb-4 font-display text-xl">Content</h2>
            <div className="space-y-3">
              {[
                { label: "Menu Items", value: overview.content.menuItems },
                { label: "Gallery Items", value: overview.content.galleryItems },
                { label: "Testimonials", value: overview.content.testimonials },
                { label: "Events", value: overview.events.total },
              ].map((row) => (
                <div key={row.label} className="flex items-center justify-between rounded-xl border border-white/10 bg-black/20 px-4 py-3">
                  <span className="text-sm text-muted">{row.label}</span>
                  <span className="text-lg font-bold text-gold">{row.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-5">
            <h2 className="mb-4 font-display text-xl">Device Split</h2>
            <ResponsiveContainer width="100%" height={160}>
              <PieChart>
                <Pie data={deviceData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value">
                  {deviceData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip formatter={(v) => `${v}%`} contentStyle={{ background: "#0d0d0d", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", fontSize: "12px" }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-2 space-y-1.5">
              {deviceData.map((d) => (
                <div key={d.name} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2"><span className="size-2.5 rounded-full" style={{ background: d.color }} /><span className="text-muted">{d.name}</span></div>
                  <span className="font-semibold">{d.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
