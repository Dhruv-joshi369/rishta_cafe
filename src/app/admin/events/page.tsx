"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Clock, Edit, Music, Plus, Ticket, Trash2, Users, X, Upload, Eye, EyeOff } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge, statusVariant } from "@/components/ui/badge";
import { useToast } from "@/components/ui/toast";
import { useAdminAuth } from "@/hooks/use-admin-auth";
import { adminFetch } from "@/hooks/use-admin-data";
import { cn } from "@/lib/utils";

interface Event {
  id: string; title: string; slug: string; performer?: string;
  startsAt: string; endsAt?: string; ticketPrice?: string;
  bookingLimit?: number; status: string; description?: string;
}

export default function EventsPage() {
  const { token } = useAdminAuth();
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Event | null>(null);
  const [form, setForm] = useState<Record<string, unknown>>({ status: "DRAFT" });
  const { success, error: toastError } = useToast();

  const load = async () => {
    if (!token) return;
    try {
      const data = await adminFetch<Event[]>("/events", token);
      setEvents(data);
    } catch { toastError("Failed to load events"); }
    finally { setLoading(false); }
  };

  useEffect(() => { void load(); }, [token]);

  const toggleStatus = async (id: string, current: string) => {
    if (!token) return;
    try {
      const updated = await adminFetch<Event>(`/events/${id}/toggle-status`, token, { method: "PATCH" });
      setEvents((prev) => prev.map((e) => e.id === id ? updated : e));
      success(updated.status === "PUBLISHED" ? "Event published" : "Event unpublished");
    } catch { toastError("Failed to update"); }
  };

  const deleteEvent = async (id: string) => {
    if (!token) return;
    try {
      await adminFetch(`/events/${id}`, token, { method: "DELETE" });
      setEvents((prev) => prev.filter((e) => e.id !== id));
      success("Event deleted");
    } catch { toastError("Failed to delete"); }
  };

  const saveEvent = async () => {
    if (!token) return;
    try {
      if (editing) {
        const updated = await adminFetch<Event>(`/events/${editing.id}`, token, { method: "PATCH", body: form });
        setEvents((prev) => prev.map((e) => e.id === editing.id ? updated : e));
        success("Event updated");
      } else {
        const slug = String(form.title ?? "event").toLowerCase().replace(/\s+/g, "-") + "-" + Date.now();
        const created = await adminFetch<Event>("/events", token, { method: "POST", body: { ...form, slug } });
        setEvents((prev) => [...prev, created]);
        success("Event created");
      }
      setShowForm(false);
    } catch (e) { toastError(e instanceof Error ? e.message : "Failed to save"); }
  };

  const openEdit = (event: Event) => { setEditing(event); setForm({ ...event }); setShowForm(true); };
  const openNew = () => { setEditing(null); setForm({ status: "DRAFT" }); setShowForm(true); };

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-4">
        {[
          { label: "Total Events", value: events.length },
          { label: "Published", value: events.filter((e) => e.status === "PUBLISHED").length },
          { label: "Draft", value: events.filter((e) => e.status === "DRAFT").length },
          { label: "Scheduled", value: events.filter((e) => e.status === "SCHEDULED").length },
        ].map((stat, i) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
            className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
            <p className="text-3xl font-bold text-gold">{stat.value}</p>
            <p className="mt-1 text-xs text-muted">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="flex items-center justify-between">
        <h2 className="font-display text-xl">All Events</h2>
        <Button onClick={openNew}><Plus size={14} /> Create Event</Button>
      </div>

      {loading ? (
        <div className="flex h-40 items-center justify-center text-muted text-sm">Loading events...</div>
      ) : (
        <div className="grid gap-4 xl:grid-cols-2">
          {events.length === 0 ? (
            <div className="col-span-2 flex h-40 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-muted text-sm">
              No events yet. Create your first event!
            </div>
          ) : events.map((event, i) => (
            <motion.div key={event.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
              className="rounded-xl border border-white/10 bg-white/[0.04] p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-lg">{event.title}</h3>
                    <Badge variant={statusVariant(event.status)}>{event.status}</Badge>
                  </div>
                  {event.performer && <p className="mt-1 text-sm text-gold">{event.performer}</p>}
                  {event.description && <p className="mt-1 text-xs text-muted">{event.description}</p>}
                </div>
                <div className="flex gap-1.5">
                  <button onClick={() => toggleStatus(event.id, event.status)} className="grid size-8 place-items-center rounded-full border border-white/10 text-muted hover:text-white" aria-label="Toggle">
                    {event.status === "PUBLISHED" ? <EyeOff size={13} /> : <Eye size={13} />}
                  </button>
                  <button onClick={() => openEdit(event)} className="grid size-8 place-items-center rounded-full border border-white/10 text-muted hover:text-gold" aria-label="Edit"><Edit size={13} /></button>
                  <button onClick={() => deleteEvent(event.id)} className="grid size-8 place-items-center rounded-full border border-white/10 text-muted hover:text-red-400" aria-label="Delete"><Trash2 size={13} /></button>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-3 text-xs">
                <div className="flex items-center gap-1.5 text-muted"><Calendar size={12} className="text-gold" />{new Date(event.startsAt).toLocaleDateString("en-IN")}</div>
                <div className="flex items-center gap-1.5 text-muted"><Clock size={12} className="text-gold" />{new Date(event.startsAt).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}</div>
                {event.ticketPrice && <div className="flex items-center gap-1.5 text-muted"><Ticket size={12} className="text-gold" />₹{event.ticketPrice}</div>}
              </div>
              {event.bookingLimit && (
                <div className="mt-3 text-xs text-muted flex items-center gap-1.5">
                  <Users size={12} /> Limit: {event.bookingLimit} guests
                </div>
              )}
            </motion.div>
          ))}
        </div>
      )}

      {/* Form Modal */}
      <AnimatePresence>
        {showForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-lg rounded-2xl border border-white/10 bg-[#0d0d0d] p-6 max-h-[90vh] overflow-y-auto">
              <div className="mb-5 flex items-center justify-between">
                <h3 className="font-display text-2xl">{editing ? "Edit Event" : "Create Event"}</h3>
                <button onClick={() => setShowForm(false)} className="grid size-9 place-items-center rounded-full border border-white/10"><X size={16} /></button>
              </div>
              <div className="space-y-4">
                <div><label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">Event Title</label>
                  <Input value={(form.title as string) ?? ""} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} placeholder="e.g. Friday Night Jazz" /></div>
                <div><label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">Performer / DJ</label>
                  <Input value={(form.performer as string) ?? ""} onChange={(e) => setForm((f) => ({ ...f, performer: e.target.value }))} placeholder="e.g. DJ Riya" /></div>
                <div className="grid grid-cols-2 gap-3">
                  <div><label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">Start Date & Time</label>
                    <Input type="datetime-local" value={(form.startsAt as string) ?? ""} onChange={(e) => setForm((f) => ({ ...f, startsAt: e.target.value }))} /></div>
                  <div><label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">Ticket Price (₹)</label>
                    <Input type="number" value={(form.ticketPrice as string) ?? ""} onChange={(e) => setForm((f) => ({ ...f, ticketPrice: e.target.value }))} placeholder="e.g. 1500" /></div>
                </div>
                <div><label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">Booking Limit</label>
                  <Input type="number" value={(form.bookingLimit as string) ?? ""} onChange={(e) => setForm((f) => ({ ...f, bookingLimit: parseInt(e.target.value) }))} placeholder="e.g. 100" /></div>
                <div><label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">Description</label>
                  <textarea value={(form.description as string) ?? ""} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} rows={3}
                    className="w-full rounded-xl border border-white/10 bg-white/[0.055] px-4 py-3 text-sm text-white outline-none placeholder:text-muted/60 focus:border-gold/70" placeholder="Event description..." /></div>
                <div><label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">Status</label>
                  <select value={(form.status as string) ?? "DRAFT"} onChange={(e) => setForm((f) => ({ ...f, status: e.target.value }))}
                    className="w-full rounded-xl border border-white/10 bg-white/[0.055] px-4 py-2.5 text-sm text-white outline-none focus:border-gold/70">
                    <option value="DRAFT">Draft</option>
                    <option value="PUBLISHED">Published</option>
                    <option value="SCHEDULED">Scheduled</option>
                  </select></div>
              </div>
              <div className="mt-5 flex gap-3">
                <Button onClick={saveEvent} className="flex-1"><Music size={14} /> {editing ? "Save Changes" : "Create Event"}</Button>
                <Button variant="glass" onClick={() => setShowForm(false)} className="flex-1">Cancel</Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
