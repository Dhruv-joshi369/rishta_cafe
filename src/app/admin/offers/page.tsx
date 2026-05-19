"use client";

import { motion, AnimatePresence } from "framer-motion";
import { BadgePercent, Calendar, Copy, Plus, Trash2, X } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge, statusVariant } from "@/components/ui/badge";
import { useToast } from "@/components/ui/toast";
import { useAdminAuth } from "@/hooks/use-admin-auth";
import { adminFetch } from "@/hooks/use-admin-data";
import { cn } from "@/lib/utils";

interface Coupon { id: string; code: string; discountType: string; discountValue: string; usageLimit?: number; usedCount: number; expiresAt?: string; active: boolean; }
interface Offer { id: string; title: string; description?: string; startsAt: string; endsAt: string; status: string; coupons: Coupon[]; }

export default function OffersPage() {
  const { token } = useAdminAuth();
  const [offers, setOffers] = useState<Offer[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<Record<string, unknown>>({ discountType: "PERCENTAGE", active: true });
  const [copied, setCopied] = useState<string | null>(null);
  const { success, error: toastError } = useToast();

  const load = async () => {
    if (!token) return;
    try { setOffers(await adminFetch<Offer[]>("/offers", token)); }
    catch { toastError("Failed to load offers"); }
    finally { setLoading(false); }
  };

  useEffect(() => { void load(); }, [token]);

  const copyCode = (code: string) => {
    void navigator.clipboard.writeText(code);
    setCopied(code);
    success("Coupon code copied!", code);
    setTimeout(() => setCopied(null), 2000);
  };

  const deleteOffer = async (id: string) => {
    if (!token) return;
    try {
      await adminFetch(`/offers/${id}`, token, { method: "DELETE" });
      setOffers((prev) => prev.filter((o) => o.id !== id));
      success("Offer deleted");
    } catch { toastError("Failed to delete"); }
  };

  const saveOffer = async () => {
    if (!token) return;
    try {
      // Create offer first
      const offer = await adminFetch<Offer>("/offers", token, {
        method: "POST",
        body: {
          title: form.title,
          description: form.description,
          startsAt: form.startsAt,
          endsAt: form.endsAt,
          status: "PUBLISHED",
        },
      });
      // Create coupon linked to offer
      if (form.code) {
        await adminFetch("/offers/coupons", token, {
          method: "POST",
          body: {
            offerId: offer.id,
            code: form.code,
            discountType: form.discountType,
            discountValue: parseFloat(String(form.discountValue ?? 0)),
            usageLimit: form.usageLimit ? parseInt(String(form.usageLimit)) : null,
            active: true,
          },
        });
      }
      await load();
      setShowForm(false);
      setForm({ discountType: "PERCENTAGE", active: true });
      success("Offer created successfully");
    } catch (e) { toastError(e instanceof Error ? e.message : "Failed to create"); }
  };

  const totalRedemptions = offers.reduce((s, o) => s + o.coupons.reduce((cs, c) => cs + c.usedCount, 0), 0);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-4">
        {[
          { label: "Total Offers", value: offers.length },
          { label: "Active", value: offers.filter((o) => o.status === "PUBLISHED").length },
          { label: "Total Redemptions", value: totalRedemptions },
          { label: "Total Coupons", value: offers.reduce((s, o) => s + o.coupons.length, 0) },
        ].map((stat, i) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
            className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
            <p className="text-3xl font-bold text-gold">{stat.value}</p>
            <p className="mt-1 text-xs text-muted">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="flex items-center justify-between">
        <h2 className="font-display text-xl">Offers & Coupons</h2>
        <Button onClick={() => setShowForm(true)}><Plus size={14} /> Create Offer</Button>
      </div>

      {loading ? (
        <div className="flex h-40 items-center justify-center text-muted text-sm">Loading offers...</div>
      ) : (
        <div className="grid gap-4 xl:grid-cols-2">
          {offers.length === 0 ? (
            <div className="col-span-2 flex h-40 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-muted text-sm">No offers yet. Create your first offer!</div>
          ) : offers.map((offer, i) => (
            <motion.div key={offer.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
              className="rounded-xl border border-white/10 bg-white/[0.04] p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <BadgePercent size={16} className="text-gold" />
                    <h3 className="font-ui text-sm font-semibold uppercase tracking-[0.14em]">{offer.title}</h3>
                    <Badge variant={statusVariant(offer.status)}>{offer.status}</Badge>
                  </div>
                  {offer.description && <p className="mt-1 text-sm text-muted">{offer.description}</p>}
                </div>
                <button onClick={() => deleteOffer(offer.id)} className="grid size-8 place-items-center rounded-full border border-white/10 text-muted hover:text-red-400" aria-label="Delete">
                  <Trash2 size={13} />
                </button>
              </div>

              <div className="mt-3 flex items-center gap-2 text-xs text-muted">
                <Calendar size={11} className="text-gold" />
                {new Date(offer.startsAt).toLocaleDateString("en-IN")} → {new Date(offer.endsAt).toLocaleDateString("en-IN")}
              </div>

              {/* Coupons */}
              {offer.coupons.length > 0 && (
                <div className="mt-4 space-y-2">
                  {offer.coupons.map((coupon) => {
                    const usePct = coupon.usageLimit ? (coupon.usedCount / coupon.usageLimit) * 100 : 0;
                    return (
                      <div key={coupon.id} className="rounded-xl border border-white/10 bg-black/20 p-3">
                        <div className="flex items-center gap-3">
                          <div className="flex flex-1 items-center gap-2 rounded-lg border border-dashed border-gold/30 bg-gold/5 px-3 py-1.5">
                            <span className="font-mono text-sm font-bold text-gold">{coupon.code}</span>
                            <button onClick={() => copyCode(coupon.code)} className="ml-auto text-muted hover:text-gold" aria-label="Copy">
                              <Copy size={12} />
                            </button>
                            {copied === coupon.code && <span className="text-[10px] text-emerald-400">Copied!</span>}
                          </div>
                          <div className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-center">
                            <p className="text-sm font-bold text-gold">
                              {coupon.discountType === "PERCENTAGE" ? `${coupon.discountValue}%` : `₹${coupon.discountValue}`}
                            </p>
                          </div>
                        </div>
                        {coupon.usageLimit && (
                          <div className="mt-2">
                            <div className="flex justify-between text-xs">
                              <span className="text-muted">{coupon.usedCount} / {coupon.usageLimit} used</span>
                              <span className={usePct >= 80 ? "text-amber-400" : "text-muted"}>{usePct.toFixed(0)}%</span>
                            </div>
                            <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/10">
                              <motion.div className={cn("h-full rounded-full", usePct >= 80 ? "bg-amber-400" : "bg-gold")}
                                initial={{ width: 0 }} animate={{ width: `${usePct}%` }} transition={{ duration: 0.8 }} />
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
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
                <h3 className="font-display text-2xl">Create Offer</h3>
                <button onClick={() => setShowForm(false)} className="grid size-9 place-items-center rounded-full border border-white/10"><X size={16} /></button>
              </div>
              <div className="space-y-4">
                <div><label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">Offer Title</label>
                  <Input value={(form.title as string) ?? ""} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} placeholder="e.g. Weekend Special" /></div>
                <div><label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">Description</label>
                  <Input value={(form.description as string) ?? ""} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} placeholder="Short description" /></div>
                <div><label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">Coupon Code</label>
                  <Input value={(form.code as string) ?? ""} onChange={(e) => setForm((f) => ({ ...f, code: e.target.value.toUpperCase() }))} placeholder="e.g. WEEKEND20" /></div>
                <div className="grid grid-cols-2 gap-3">
                  <div><label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">Discount Value</label>
                    <Input type="number" value={(form.discountValue as string) ?? ""} onChange={(e) => setForm((f) => ({ ...f, discountValue: e.target.value }))} placeholder="e.g. 20" /></div>
                  <div><label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">Type</label>
                    <select value={(form.discountType as string) ?? "PERCENTAGE"} onChange={(e) => setForm((f) => ({ ...f, discountType: e.target.value }))}
                      className="w-full rounded-xl border border-white/10 bg-white/[0.055] px-4 py-2.5 text-sm text-white outline-none focus:border-gold/70">
                      <option value="PERCENTAGE">Percentage (%)</option>
                      <option value="FLAT">Flat Amount (₹)</option>
                    </select></div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div><label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">Start Date</label>
                    <Input type="date" value={(form.startsAt as string) ?? ""} onChange={(e) => setForm((f) => ({ ...f, startsAt: e.target.value }))} /></div>
                  <div><label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">End Date</label>
                    <Input type="date" value={(form.endsAt as string) ?? ""} onChange={(e) => setForm((f) => ({ ...f, endsAt: e.target.value }))} /></div>
                </div>
                <div><label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">Usage Limit</label>
                  <Input type="number" value={(form.usageLimit as string) ?? ""} onChange={(e) => setForm((f) => ({ ...f, usageLimit: e.target.value }))} placeholder="e.g. 100" /></div>
              </div>
              <div className="mt-5 flex gap-3">
                <Button onClick={saveOffer} className="flex-1"><BadgePercent size={14} /> Create Offer</Button>
                <Button variant="glass" onClick={() => setShowForm(false)} className="flex-1">Cancel</Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
