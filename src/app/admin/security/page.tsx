"use client";

import { motion } from "framer-motion";
import { Check, LockKeyhole, Shield, ShieldCheck, UserPlus, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";

type Role = "SUPER_ADMIN" | "ADMIN" | "MANAGER" | "CONTENT_EDITOR";

interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: Role;
  lastLogin: string;
  isActive: boolean;
  twoFactor: boolean;
}

const MOCK_USERS: AdminUser[] = [
  { id: "1", name: "Aarav Mehta", email: "aarav@rishtacafe.com", role: "SUPER_ADMIN", lastLogin: "2026-05-15 10:30 AM", isActive: true, twoFactor: true },
  { id: "2", name: "Priya Sharma", email: "priya@rishtacafe.com", role: "ADMIN", lastLogin: "2026-05-15 09:15 AM", isActive: true, twoFactor: true },
  { id: "3", name: "Rahul Verma", email: "rahul@rishtacafe.com", role: "MANAGER", lastLogin: "2026-05-14 06:45 PM", isActive: true, twoFactor: false },
  { id: "4", name: "Sneha Patel", email: "sneha@rishtacafe.com", role: "CONTENT_EDITOR", lastLogin: "2026-05-13 02:20 PM", isActive: true, twoFactor: false },
  { id: "5", name: "Vikram Nair", email: "vikram@rishtacafe.com", role: "CONTENT_EDITOR", lastLogin: "2026-05-10 11:00 AM", isActive: false, twoFactor: false },
];

const PERMISSIONS: { module: string; superAdmin: boolean; admin: boolean; manager: boolean; editor: boolean }[] = [
  { module: "CMS Builder", superAdmin: true, admin: true, manager: true, editor: true },
  { module: "Hero Manager", superAdmin: true, admin: true, manager: false, editor: true },
  { module: "Menu Studio", superAdmin: true, admin: true, manager: true, editor: true },
  { module: "Reservations", superAdmin: true, admin: true, manager: true, editor: false },
  { module: "Events", superAdmin: true, admin: true, manager: true, editor: false },
  { module: "Gallery", superAdmin: true, admin: true, manager: true, editor: true },
  { module: "Analytics", superAdmin: true, admin: true, manager: true, editor: false },
  { module: "Customers", superAdmin: true, admin: true, manager: true, editor: false },
  { module: "SEO Settings", superAdmin: true, admin: true, manager: false, editor: true },
  { module: "Theme Control", superAdmin: true, admin: true, manager: false, editor: false },
  { module: "Security", superAdmin: true, admin: false, manager: false, editor: false },
  { module: "Notifications", superAdmin: true, admin: true, manager: true, editor: false },
];

const roleStyles: Record<Role, string> = {
  SUPER_ADMIN: "border-gold/30 bg-gold/10 text-gold",
  ADMIN: "border-blue-400/25 bg-blue-400/10 text-blue-200",
  MANAGER: "border-purple-400/25 bg-purple-400/10 text-purple-200",
  CONTENT_EDITOR: "border-emerald-400/25 bg-emerald-400/10 text-emerald-200",
};

const ACTIVITY_LOG = [
  { action: "SUPER_ADMIN changed hero video schedule", time: "2 min ago", ip: "192.168.1.1" },
  { action: "MANAGER approved 7 reservation requests", time: "15 min ago", ip: "192.168.1.4" },
  { action: "CONTENT_EDITOR reordered gallery assets", time: "1 hour ago", ip: "192.168.1.5" },
  { action: "ADMIN published Friday DJ event", time: "3 hours ago", ip: "192.168.1.2" },
  { action: "SYSTEM optimized 24 Cloudinary assets", time: "5 hours ago", ip: "system" },
  { action: "SUPER_ADMIN updated SEO settings for /menu", time: "Yesterday", ip: "192.168.1.1" },
];

export default function SecurityPage() {
  const [users, setUsers] = useState<AdminUser[]>(MOCK_USERS);
  const { success, error } = useToast();

  const toggleActive = (id: string) => {
    setUsers((prev) => prev.map((u) => {
      if (u.id !== id) return u;
      success(u.isActive ? "User deactivated" : "User activated");
      return { ...u, isActive: !u.isActive };
    }));
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-4">
        {[
          { label: "Admin Users", value: users.length },
          { label: "Active Sessions", value: users.filter((u) => u.isActive).length },
          { label: "2FA Enabled", value: users.filter((u) => u.twoFactor).length },
          { label: "Security Score", value: "A+" },
        ].map((stat, i) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
            className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
            <p className="text-3xl font-bold text-gold">{stat.value}</p>
            <p className="mt-1 text-xs text-muted">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_1fr]">
        {/* Admin Users */}
        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-5">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-display text-xl">Admin Users</h3>
            <Button size="default"><UserPlus size={14} /> Invite User</Button>
          </div>
          <div className="space-y-3">
            {users.map((user) => (
              <div key={user.id} className={cn("rounded-xl border p-4 transition-all", user.isActive ? "border-white/10 bg-black/20" : "border-white/5 bg-black/10 opacity-60")}>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-full bg-gold/10 text-sm font-bold text-gold">
                      {user.name.charAt(0)}
                    </span>
                    <div>
                      <p className="font-medium">{user.name}</p>
                      <p className="text-xs text-muted">{user.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={cn("rounded-full border px-2 py-0.5 text-[10px]", roleStyles[user.role])}>
                      {user.role.replace("_", " ")}
                    </span>
                    <button onClick={() => toggleActive(user.id)}
                      className={cn("relative h-5 w-9 rounded-full transition-colors", user.isActive ? "bg-emerald-500" : "bg-white/20")}>
                      <span className={cn("absolute top-0.5 size-4 rounded-full bg-white shadow transition-transform", user.isActive ? "translate-x-4" : "translate-x-0.5")} />
                    </button>
                  </div>
                </div>
                <div className="mt-2 flex items-center gap-3 text-xs text-muted">
                  <span>Last login: {user.lastLogin}</span>
                  {user.twoFactor
                    ? <span className="flex items-center gap-1 text-emerald-400"><ShieldCheck size={11} /> 2FA On</span>
                    : <span className="flex items-center gap-1 text-amber-400"><Shield size={11} /> 2FA Off</span>}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Permissions Matrix */}
        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-5">
          <h3 className="mb-4 font-display text-xl">Role Permissions</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="pb-3 text-left text-[10px] uppercase tracking-[0.16em] text-muted">Module</th>
                  {["SA", "A", "M", "CE"].map((r) => (
                    <th key={r} className="pb-3 text-center text-[10px] uppercase tracking-[0.16em] text-muted">{r}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {PERMISSIONS.map((row) => (
                  <tr key={row.module} className="border-b border-white/5">
                    <td className="py-2 text-xs">{row.module}</td>
                    {[row.superAdmin, row.admin, row.manager, row.editor].map((allowed, i) => (
                      <td key={i} className="py-2 text-center">
                        <span className={cn("inline-grid size-6 place-items-center rounded-full", allowed ? "bg-gold/20 text-gold" : "bg-white/5 text-muted")}>
                          {allowed ? <Check size={11} /> : <LockKeyhole size={10} />}
                        </span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Activity Log */}
      <div className="rounded-xl border border-white/10 bg-white/[0.04] p-5">
        <h3 className="mb-4 font-display text-xl">Activity Log</h3>
        <div className="space-y-2">
          {ACTIVITY_LOG.map((log, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
              className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/20 p-3">
              <Shield size={14} className="shrink-0 text-gold" />
              <span className="flex-1 text-sm">{log.action}</span>
              <span className="text-xs text-muted">{log.ip}</span>
              <span className="text-xs text-muted">{log.time}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
