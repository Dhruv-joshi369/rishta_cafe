"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Check, MessageSquareText, Plus, Star, Trash2, X } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge, statusVariant } from "@/components/ui/badge";
import { useToast } from "@/components/ui/toast";
import { useAdminAuth } from "@/hooks/use-admin-auth";
import { adminFetch } from "@/hooks/use-admin-data";
import { cn } from "@/lib/utils";

interface Testimonial {
  id: string; customer: string; role?: string; rating: number;
  quote: string; featured: boolean; status: string; createdAt: string;
}

export default function TestimonialsPage() {
  const { token } = useAdminAuth();
  const [items, setItems] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<Record<string, unknown>>({ rating: 5, status: "DRAFT" });
  const { success, error: toastError } = useToast();

  const load = async () => {
    if (!token) return;
    try { setItems(await adminFetch<Testimonial[]>("/testimonials", token)); }
    catch { toastError("Failed to load"); }
    finally { setLoading(false); }
  };

  useEffect(() => { void load(); }, [token]);

  const approve = async (id: string) => {
    if (!token) return;
    try {
      await adminFetch(`/testimonials/${id}/approve`, token, { method: "PATCH" });
      setItems((prev) => prev.map((t) => t.id === id ? { ...t, status: "PUBLISHED" } : t));
      success("Review approved and published");
    } catch { toastError("Failed"); }
  };

  const reject = async (id: string) => {
    if (!token) return;
    try {
      await adminFetch(`/testimonials/${id}/reject`, token, { method: "PATCH" });
      setItems((prev) => prev.map((t) => t.id === id ? { ...t, status: "ARCHIVED" } : t));
      toastError("Review rejected");
    } catch { toastError("Failed"); }
  };

  const toggleFeatured = async (id: string, current: boolean) => {
    if (!token) return;
    try {
      await adminFetch(`/testimonials/${id}/featured`, token, { method: "PATCH", body: { featured: !current } });
      setItems((prev) => prev.map((t) => {
        if (t.id !== id) return t;
        success(!current ? "Added to featured" : "Removed from featured");
        return { ...t, featured: !current };
      }));
    } catch { toastError("Failed"); }
  };

  const deleteItem = async (id: string) => {
    if (!token) return;
    try {
      await adminFetch(`/testimonials/${id}`, token, { method: "DELETE" });
      setItems((prev) => prev.filter((t) => t.id !== id));
      success("Review deleted");
    } catch { toastError("Failed"); }
  };

  const save = async () => {
    if (!token) return;
    try {
      const created = await adminFetch<Testimonial>("/testimonials", token, { method: "POST", body: form });
      setItems((prev) => [...prev, created]);
      setShowForm(false);
      setForm({ rating: 5, status: "DRAFT" });
      success("Review added for moderation");
    } catch (e) { toastError(e instanceof Error ? e.message : "Failed"); }
  };

  const avgRating = items.length ? (items.reduce((s, t) => s + t.rating, 0) / items.length).toFixed(1) : "0";

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-4">
        {[
          { label: "Total Reviews", value: items.length },
          { label: "Published", value: items.filter((t) => t.status === "PUBLISHED").length },
          { label: "Pending", value: items.filter((t) => t.status === "DRAFT").length },
          { label: "Avg. Rating", value: avgRating },
        ].map((stat, i) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
            className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
            <p className="text-3xl font-bold text-gold">{stat.value}</p>
            <p className="mt-1 text-xs text-muted">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="flex items-center justify-between">
        <h2 className="font-display text-xl">Testimonials</h2>
        <Button onClick={() => setShowForm(true)}><Plus size={14} /> Add Review</Button>
      </div>

      {loading ? (
        <div className="flex h-40 items-center justify-center text-muted text-sm">Loading reviews...</div>
      ) : (
        <div className="grid gap-4 xl:grid-cols-2">
          {items.length === 0 ? (
            <div className="col-span-2 flex h-40 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-muted text-sm">No reviews yet</div>
          ) : items.map((item, i) => (
            <motion.div key={item.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
              className="rounded-xl border border-white/10 bg-white/[0.04] p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-full bg-gold/10 text-sm font-bold text-gold">{item.customer.charAt(0)}</span>
                  <div>
                    <p className="font-semibold">{item.customer}</p>
                    <p className="text-xs text-muted">{item.role ?? "Guest"} · {new Date(item.createdAt).toLocaleDateString("en-IN")}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <Badge variant={statusVariant(item.status)}>{item.status}</Badge>
                  {item.featured && <Badge variant="gold">Featured</Badge>}
                </div>
              </div>
              <div className="mt-3 flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} className={i < item.rating ? "text-gold" : "text-white/20"} fill={i < item.rating ? "currentColor" : "none"} />
                ))}
              </div>
              <p className="mt-3 text-sm leading-6 text-muted">&quot;{item.quote}&quot;</p>
              <div className="mt-4 flex gap-2">
                {item.status === "DRAFT" && (
                  <>
                    <button onClick={() => approve(item.id)} className="flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1.5 text-xs text-emerald-300 hover:bg-emerald-400/20">
                      <Check size={11} /> Approve
                    </button>
                    <button onClick={() => reject(item.id)} className="flex items-center gap-1.5 rounded-full border border-red-400/25 bg-red-400/10 px-3 py-1.5 text-xs text-red-300 hover:bg-red-400/20">
                      <X size={11} /> Reject
                    </button>
                  </>
                )}
                <button onClick={() => toggleFeatured(item.id, item.featured)}
                  className={cn("flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs transition-all", item.featured ? "border-gold/30 bg-gold/10 text-gold" : "border-white/10 text-muted hover:text-white")}>
                  <Star size={11} fill={item.featured ? "currentColor" : "none"} /> {item.featured ? "Unfeature" : "Feature"}
                </button>
                <button onClick={() => deleteItem(item.id)} className="ml-auto grid size-7 place-items-center rounded-full border border-white/10 text-muted hover:text-red-400">
                  <Trash2 size={12} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      <AnimatePresence>
        {showForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-lg rounded-2xl border border-white/10 bg-[#0d0d0d] p-6">
              <div className="mb-5 flex items-center justify-between">
                <h3 className="font-display text-2xl">Add Testimonial</h3>
                <button onClick={() => setShowForm(false)} className="grid size-9 place-items-center rounded-full border border-white/10"><X size={16} /></button>
              </div>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div><label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">Customer Name</label>
                    <Input value={(form.customer as string) ?? ""} onChange={(e) => setForm((f) => ({ ...f, customer: e.target.value }))} placeholder="Name" /></div>
                  <div><label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">Role / Title</label>
                    <Input value={(form.role as string) ?? ""} onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))} placeholder="e.g. Food Blogger" /></div>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">Rating</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((r) => (
                      <button key={r} type="button" onClick={() => setForm((f) => ({ ...f, rating: r }))}>
                        <Star size={22} className={(form.rating as number) >= r ? "text-gold" : "text-white/20"} fill={(form.rating as number) >= r ? "currentColor" : "none"} />
                      </button>
                    ))}
                  </div>
                </div>
                <div><label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">Review</label>
                  <textarea value={(form.quote as string) ?? ""} onChange={(e) => setForm((f) => ({ ...f, quote: e.target.value }))} rows={4}
                    className="w-full rounded-xl border border-white/10 bg-white/[0.055] px-4 py-3 text-sm text-white outline-none placeholder:text-muted/60 focus:border-gold/70" placeholder="Customer review..." /></div>
              </div>
              <div className="mt-5 flex gap-3">
                <Button onClick={save} className="flex-1"><MessageSquareText size={14} /> Add Review</Button>
                <Button variant="glass" onClick={() => setShowForm(false)} className="flex-1">Cancel</Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
