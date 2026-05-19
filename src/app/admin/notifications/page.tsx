"use client";

import { motion } from "framer-motion";
import { Bell, Mail, MessageSquare, Plus, Send, Smartphone, X } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/components/ui/toast";
import { useAdminAuth } from "@/hooks/use-admin-auth";
import { adminFetch } from "@/hooks/use-admin-data";
import { cn } from "@/lib/utils";

type Channel = "whatsapp" | "email" | "push";

interface Notification {
  id: string; channel: string; audience: string;
  title: string; body: string; sentAt?: string; createdAt: string;
}

const channelIcons: Record<Channel, React.ReactNode> = {
  whatsapp: <MessageSquare size={14} />,
  email: <Mail size={14} />,
  push: <Smartphone size={14} />,
};

const channelStyles: Record<Channel, string> = {
  whatsapp: "border-emerald-400/25 bg-emerald-400/10 text-emerald-200",
  email: "border-blue-400/25 bg-blue-400/10 text-blue-200",
  push: "border-purple-400/25 bg-purple-400/10 text-purple-200",
};

export default function NotificationsPage() {
  const { token } = useAdminAuth();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<{ channel: Channel; audience: string; title: string; body: string }>({
    channel: "whatsapp", audience: "All Customers", title: "", body: "",
  });
  const [sending, setSending] = useState(false);
  const { success, error: toastError } = useToast();

  useEffect(() => {
    if (!token) return;
    adminFetch<Notification[]>("/notifications", token)
      .then(setNotifications)
      .catch(() => setNotifications([]))
      .finally(() => setLoading(false));
  }, [token]);

  const send = async () => {
    if (!token) return;
    setSending(true);
    try {
      const created = await adminFetch<Notification>("/notifications", token, {
        method: "POST",
        body: { ...form, sendNow: true },
      });
      setNotifications((prev) => [created, ...prev]);
      setShowForm(false);
      setForm({ channel: "whatsapp", audience: "All Customers", title: "", body: "" });
      success("Notification sent", `Delivered to ${form.audience}`);
    } catch { toastError("Failed to send notification"); }
    finally { setSending(false); }
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-4">
        {[
          { label: "Total Sent", value: notifications.filter((n) => n.sentAt).length },
          { label: "WhatsApp", value: notifications.filter((n) => n.channel === "whatsapp").length },
          { label: "Email", value: notifications.filter((n) => n.channel === "email").length },
          { label: "Push", value: notifications.filter((n) => n.channel === "push").length },
        ].map((stat, i) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
            className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
            <p className="text-3xl font-bold text-gold">{stat.value}</p>
            <p className="mt-1 text-xs text-muted">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Quick Send */}
      <div className="grid gap-4 sm:grid-cols-3">
        {(["whatsapp", "email", "push"] as Channel[]).map((ch, i) => (
          <motion.button key={ch} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
            onClick={() => { setForm((f) => ({ ...f, channel: ch })); setShowForm(true); }}
            className="rounded-xl border border-white/10 bg-white/[0.04] p-5 text-left hover:border-white/20 transition-all">
            <div className={cn("grid size-10 place-items-center rounded-full border", channelStyles[ch])}>
              {channelIcons[ch]}
            </div>
            <p className="mt-3 font-ui text-sm font-semibold uppercase tracking-[0.14em]">
              {ch === "whatsapp" ? "WhatsApp Blast" : ch === "email" ? "Email Campaign" : "Push Notification"}
            </p>
            <p className="mt-1 text-xs text-muted">
              {ch === "whatsapp" ? "Send to all customers via WhatsApp" : ch === "email" ? "Send promotional emails" : "Send push notifications"}
            </p>
          </motion.button>
        ))}
      </div>

      <div className="flex items-center justify-between">
        <h2 className="font-display text-xl">Notification History</h2>
        <Button onClick={() => setShowForm(true)}><Plus size={14} /> New Notification</Button>
      </div>

      {loading ? (
        <div className="flex h-40 items-center justify-center text-muted text-sm">Loading notifications...</div>
      ) : (
        <div className="space-y-3">
          {notifications.length === 0 ? (
            <div className="flex h-40 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-muted text-sm">No notifications sent yet</div>
          ) : notifications.map((notif, i) => (
            <motion.div key={notif.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
              className="flex items-start gap-4 rounded-xl border border-white/10 bg-white/[0.04] p-4">
              <div className={cn("grid size-9 shrink-0 place-items-center rounded-full border", channelStyles[(notif.channel as Channel)] ?? "border-white/10 bg-white/10 text-white")}>
                {channelIcons[(notif.channel as Channel)] ?? <Bell size={14} />}
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-medium">{notif.title}</p>
                  <Badge variant={notif.sentAt ? "emerald" : "amber"}>{notif.sentAt ? "Sent" : "Draft"}</Badge>
                  <Badge variant="default">{notif.channel}</Badge>
                </div>
                <p className="mt-1 text-sm text-muted">{notif.body}</p>
                <div className="mt-1.5 flex items-center gap-3 text-xs text-muted">
                  <span>To: {notif.audience}</span>
                  {notif.sentAt && <span>{new Date(notif.sentAt).toLocaleString("en-IN")}</span>}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-lg rounded-2xl border border-white/10 bg-[#0d0d0d] p-6">
            <div className="mb-5 flex items-center justify-between">
              <h3 className="font-display text-2xl">New Notification</h3>
              <button onClick={() => setShowForm(false)} className="grid size-9 place-items-center rounded-full border border-white/10"><X size={16} /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">Channel</label>
                <div className="flex gap-2">
                  {(["whatsapp", "email", "push"] as Channel[]).map((ch) => (
                    <button key={ch} type="button" onClick={() => setForm((f) => ({ ...f, channel: ch }))}
                      className={cn("flex flex-1 items-center justify-center gap-1.5 rounded-xl border py-2.5 text-xs transition-all capitalize",
                        form.channel === ch ? channelStyles[ch] : "border-white/10 text-muted hover:text-white")}>
                      {channelIcons[ch]} {ch}
                    </button>
                  ))}
                </div>
              </div>
              <div><label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">Title</label>
                <Input value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} placeholder="Notification title" /></div>
              <div><label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">Message</label>
                <textarea value={form.body} onChange={(e) => setForm((f) => ({ ...f, body: e.target.value }))} rows={3}
                  className="w-full rounded-xl border border-white/10 bg-white/[0.055] px-4 py-3 text-sm text-white outline-none placeholder:text-muted/60 focus:border-gold/70" placeholder="Notification message..." /></div>
              <div><label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">Audience</label>
                <select value={form.audience} onChange={(e) => setForm((f) => ({ ...f, audience: e.target.value }))}
                  className="w-full rounded-xl border border-white/10 bg-white/[0.055] px-4 py-2.5 text-sm text-white outline-none focus:border-gold/70">
                  {["All Customers", "VIP Members", "Confirmed Bookings", "New Customers"].map((a) => <option key={a} value={a}>{a}</option>)}
                </select></div>
            </div>
            <div className="mt-5 flex gap-3">
              <Button onClick={send} disabled={sending} className="flex-1">
                <Send size={14} /> {sending ? "Sending..." : "Send Now"}
              </Button>
              <Button variant="glass" onClick={() => setShowForm(false)} className="flex-1">Cancel</Button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
