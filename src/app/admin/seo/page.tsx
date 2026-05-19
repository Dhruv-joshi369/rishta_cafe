"use client";

import { motion } from "framer-motion";
import { Globe, Save } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";
import { useAdminAuth } from "@/hooks/use-admin-auth";
import { adminFetch } from "@/hooks/use-admin-data";

interface SEORoute {
  id: string; route: string; metaTitle: string;
  metaDescription: string; keywords: string[];
  robots: string; sitemapPriority: number;
}

export default function SEOPage() {
  const { token } = useAdminAuth();
  const [routes, setRoutes] = useState<SEORoute[]>([]);
  const [selected, setSelected] = useState<SEORoute | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { success, error: toastError } = useToast();

  useEffect(() => {
    if (!token) return;
    adminFetch<SEORoute[]>("/seo", token)
      .then((data) => { setRoutes(data); if (data.length) setSelected(data[0]); })
      .catch(() => toastError("Failed to load SEO settings"))
      .finally(() => setLoading(false));
  }, [token]);

  const save = async () => {
    if (!token || !selected) return;
    setSaving(true);
    try {
      const updated = await adminFetch<SEORoute>("/seo", token, {
        method: "PUT",
        body: {
          route: selected.route,
          metaTitle: selected.metaTitle,
          metaDescription: selected.metaDescription,
          keywords: typeof selected.keywords === "string" ? (selected.keywords as string).split(",").map((k) => k.trim()) : selected.keywords,
          robots: selected.robots,
          sitemapPriority: selected.sitemapPriority,
        },
      });
      setRoutes((prev) => prev.map((r) => r.id === updated.id ? updated : r));
      setSelected(updated);
      success("SEO settings saved", `Updated meta for ${selected.route}`);
    } catch { toastError("Failed to save"); }
    finally { setSaving(false); }
  };

  const titleLen = selected?.metaTitle.length ?? 0;
  const descLen = selected?.metaDescription.length ?? 0;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-4">
        {[
          { label: "Total Routes", value: routes.length },
          { label: "Indexed", value: routes.filter((r) => r.robots?.includes("index")).length },
          { label: "Avg. Title Length", value: routes.length ? `${Math.round(routes.reduce((s, r) => s + r.metaTitle.length, 0) / routes.length)} chars` : "—" },
          { label: "SEO Score", value: "94/100" },
        ].map((stat, i) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
            className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
            <p className="text-2xl font-bold text-gold">{stat.value}</p>
            <p className="mt-1 text-xs text-muted">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {loading ? (
        <div className="flex h-40 items-center justify-center text-muted text-sm">Loading SEO settings...</div>
      ) : (
        <div className="grid gap-6 xl:grid-cols-[0.35fr_0.65fr]">
          {/* Route List */}
          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
            <h3 className="mb-3 font-display text-lg">Pages</h3>
            <div className="space-y-2">
              {routes.map((route) => (
                <button key={route.id} onClick={() => setSelected(route)}
                  className={`w-full rounded-xl border p-3 text-left transition-all ${selected?.id === route.id ? "border-gold/40 bg-gold/10" : "border-white/10 hover:border-white/20"}`}>
                  <div className="flex items-center gap-2">
                    <Globe size={13} className="text-gold" />
                    <span className="font-mono text-sm">{route.route}</span>
                  </div>
                  <p className="mt-1 truncate text-xs text-muted">{route.metaTitle}</p>
                </button>
              ))}
              {routes.length === 0 && <p className="text-center text-xs text-muted py-4">No SEO routes configured</p>}
            </div>
          </div>

          {/* Editor */}
          {selected && (
            <div className="rounded-xl border border-white/10 bg-white/[0.04] p-5">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-display text-xl">Edit SEO — <span className="text-gold font-mono">{selected.route}</span></h3>
                <Button onClick={save} disabled={saving}><Save size={14} /> {saving ? "Saving..." : "Save"}</Button>
              </div>
              <div className="space-y-4">
                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <label className="text-xs uppercase tracking-[0.16em] text-muted">Meta Title</label>
                    <span className={`text-xs ${titleLen > 60 ? "text-red-400" : titleLen > 50 ? "text-amber-400" : "text-emerald-400"}`}>{titleLen}/60</span>
                  </div>
                  <Input value={selected.metaTitle} onChange={(e) => setSelected((s) => s ? { ...s, metaTitle: e.target.value } : s)} />
                </div>
                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <label className="text-xs uppercase tracking-[0.16em] text-muted">Meta Description</label>
                    <span className={`text-xs ${descLen > 160 ? "text-red-400" : descLen > 140 ? "text-amber-400" : "text-emerald-400"}`}>{descLen}/160</span>
                  </div>
                  <textarea value={selected.metaDescription} onChange={(e) => setSelected((s) => s ? { ...s, metaDescription: e.target.value } : s)} rows={3}
                    className="w-full rounded-xl border border-white/10 bg-white/[0.055] px-4 py-3 text-sm text-white outline-none placeholder:text-muted/60 focus:border-gold/70" />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">Keywords (comma separated)</label>
                  <Input value={Array.isArray(selected.keywords) ? selected.keywords.join(", ") : selected.keywords}
                    onChange={(e) => setSelected((s) => s ? { ...s, keywords: e.target.value.split(",").map((k) => k.trim()) } : s)} placeholder="keyword1, keyword2..." />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">Robots</label>
                    <select value={selected.robots} onChange={(e) => setSelected((s) => s ? { ...s, robots: e.target.value } : s)}
                      className="w-full rounded-xl border border-white/10 bg-white/[0.055] px-4 py-2.5 text-sm text-white outline-none focus:border-gold/70">
                      <option value="index, follow">index, follow</option>
                      <option value="noindex, follow">noindex, follow</option>
                      <option value="noindex, nofollow">noindex, nofollow</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">Sitemap Priority</label>
                    <Input type="number" min="0" max="1" step="0.1" value={selected.sitemapPriority}
                      onChange={(e) => setSelected((s) => s ? { ...s, sitemapPriority: parseFloat(e.target.value) } : s)} />
                  </div>
                </div>
                {/* SERP Preview */}
                <div className="rounded-xl border border-white/10 bg-black/30 p-4">
                  <p className="mb-3 text-xs uppercase tracking-[0.16em] text-muted">SERP Preview</p>
                  <p className="text-xs text-muted">rishta-cafe.com{selected.route}</p>
                  <p className="text-base text-blue-400">{selected.metaTitle}</p>
                  <p className="text-sm text-muted leading-5">{selected.metaDescription}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
