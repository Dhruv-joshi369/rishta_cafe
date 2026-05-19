"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ChefHat, Edit, Flame, Leaf, Plus, Search, Star, Trash2, X, Upload, ToggleLeft, ToggleRight } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";
import { useAdminAuth } from "@/hooks/use-admin-auth";
import { adminFetch } from "@/hooks/use-admin-data";
import { cn } from "@/lib/utils";

interface Category { id: string; name: string; slug: string; }
interface MenuItem {
  id: string; name: string; slug: string;
  category: Category; categoryId: string;
  price: string; description?: string;
  dietType: string; spiceLevel: number;
  isFeatured: boolean; isBestseller: boolean;
  isChefSpecial: boolean; isTrending: boolean; isSeasonal: boolean;
  available: boolean;
}

const BADGE_OPTIONS = ["Featured", "Bestseller", "Chef Special", "Trending", "Seasonal"];
const badgeStyles: Record<string, string> = {
  Featured: "bg-gold/20 text-gold border-gold/30",
  Bestseller: "bg-emerald-400/10 text-emerald-300 border-emerald-400/25",
  "Chef Special": "bg-purple-400/10 text-purple-300 border-purple-400/25",
  Trending: "bg-blue-400/10 text-blue-300 border-blue-400/25",
  Seasonal: "bg-orange-400/10 text-orange-300 border-orange-400/25",
};

function getBadges(item: MenuItem): string[] {
  const b: string[] = [];
  if (item.isFeatured) b.push("Featured");
  if (item.isBestseller) b.push("Bestseller");
  if (item.isChefSpecial) b.push("Chef Special");
  if (item.isTrending) b.push("Trending");
  if (item.isSeasonal) b.push("Seasonal");
  return b;
}

export default function MenuPage() {
  const { token } = useAdminAuth();
  const [items, setItems] = useState<MenuItem[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<MenuItem | null>(null);
  const [form, setForm] = useState<Record<string, unknown>>({ dietType: "VEG", spiceLevel: 1, available: true });
  const { success, error: toastError } = useToast();

  const load = async () => {
    if (!token) return;
    setLoading(true);
    try {
      const [itemsData, catsData] = await Promise.all([
        adminFetch<MenuItem[]>("/menu/items", token),
        adminFetch<Category[]>("/menu/categories", token),
      ]);
      setItems(itemsData);
      setCategories(catsData);
    } catch { toastError("Failed to load menu"); }
    finally { setLoading(false); }
  };

  useEffect(() => { void load(); }, [token]);

  const filtered = items.filter((item) => {
    const matchSearch = item.name.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === "All" || item.category?.name === category;
    return matchSearch && matchCat;
  });

  const toggleAvailable = async (id: string, current: boolean) => {
    if (!token) return;
    try {
      await adminFetch(`/menu/items/${id}`, token, { method: "PATCH", body: { available: !current } });
      setItems((prev) => prev.map((i) => i.id === id ? { ...i, available: !current } : i));
      success(!current ? "Item marked available" : "Item marked unavailable");
    } catch { toastError("Failed to update"); }
  };

  const deleteItem = async (id: string) => {
    if (!token) return;
    try {
      await adminFetch(`/menu/items/${id}`, token, { method: "DELETE" });
      setItems((prev) => prev.filter((i) => i.id !== id));
      success("Item deleted");
    } catch { toastError("Failed to delete"); }
  };

  const saveItem = async () => {
    if (!token) return;
    try {
      if (editing) {
        const updated = await adminFetch<MenuItem>(`/menu/items/${editing.id}`, token, { method: "PATCH", body: form });
        setItems((prev) => prev.map((i) => i.id === editing.id ? updated : i));
        success("Item updated");
      } else {
        const created = await adminFetch<MenuItem>("/menu/items", token, { method: "POST", body: form });
        setItems((prev) => [...prev, created]);
        success("Item added to menu");
      }
      setShowForm(false);
    } catch (e) { toastError(e instanceof Error ? e.message : "Failed to save"); }
  };

  const openEdit = (item: MenuItem) => {
    setEditing(item);
    setForm({ ...item, categoryId: item.categoryId ?? item.category?.id, price: parseFloat(item.price) });
    setShowForm(true);
  };

  const openNew = () => {
    setEditing(null);
    setForm({ dietType: "VEG", spiceLevel: 1, available: true, isFeatured: false, isBestseller: false, isChefSpecial: false, isTrending: false, isSeasonal: false });
    setShowForm(true);
  };

  const allCategories = ["All", ...categories.map((c) => c.name)];

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-4">
        {[
          { label: "Total Items", value: items.length, color: "text-white" },
          { label: "Available", value: items.filter((i) => i.available).length, color: "text-emerald-400" },
          { label: "Unavailable", value: items.filter((i) => !i.available).length, color: "text-red-400" },
          { label: "Categories", value: categories.length, color: "text-gold" },
        ].map((stat, i) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
            className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
            <p className={cn("text-3xl font-bold", stat.color)}>{stat.value}</p>
            <p className="mt-1 text-xs text-muted">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3 py-2">
          <Search size={14} className="text-muted" />
          <input className="w-44 bg-transparent text-sm outline-none placeholder:text-muted/60" placeholder="Search menu..." value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <div className="flex items-center gap-2 overflow-x-auto">
          {allCategories.map((cat) => (
            <button key={cat} onClick={() => setCategory(cat)}
              className={cn("whitespace-nowrap rounded-full border px-3 py-1.5 text-xs transition-all", category === cat ? "border-gold/40 bg-gold/10 text-gold" : "border-white/10 text-muted hover:text-white")}>
              {cat}
            </button>
          ))}
        </div>
        <Button onClick={openNew}><Plus size={14} /> Add Item</Button>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="flex h-40 items-center justify-center text-muted text-sm">Loading menu...</div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((item, i) => (
            <motion.div key={item.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              className="rounded-xl border border-white/10 bg-white/[0.04] overflow-hidden">
              <div className="relative h-36 bg-white/5 flex items-center justify-center">
                <ChefHat size={36} className="text-white/10" />
                <div className="absolute left-3 top-3">
                  {item.dietType === "VEG"
                    ? <span className="rounded border-2 border-emerald-500 p-0.5"><Leaf size={10} className="text-emerald-500" /></span>
                    : <span className="rounded border-2 border-red-500 p-0.5"><Flame size={10} className="text-red-500" /></span>}
                </div>
                <div className="absolute right-3 top-3 flex gap-1.5">
                  <button onClick={() => openEdit(item)} className="grid size-7 place-items-center rounded-full bg-black/60 text-white hover:text-gold"><Edit size={12} /></button>
                  <button onClick={() => deleteItem(item.id)} className="grid size-7 place-items-center rounded-full bg-black/60 text-white hover:text-red-400"><Trash2 size={12} /></button>
                </div>
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-ui text-sm font-semibold">{item.name}</h3>
                    <p className="mt-0.5 text-xs text-muted">{item.category?.name}</p>
                  </div>
                  <span className="text-sm font-bold text-gold">₹{item.price}</span>
                </div>
                {item.description && <p className="mt-2 text-xs leading-5 text-muted line-clamp-2">{item.description}</p>}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {getBadges(item).map((badge) => (
                    <span key={badge} className={cn("rounded-full border px-2 py-0.5 text-[10px]", badgeStyles[badge] ?? "border-white/10 bg-white/10 text-white")}>{badge}</span>
                  ))}
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 3 }).map((_, i) => (
                      <Flame key={i} size={12} className={i < item.spiceLevel ? "text-orange-400" : "text-white/20"} />
                    ))}
                  </div>
                  <button onClick={() => toggleAvailable(item.id, item.available)} className="flex items-center gap-1.5 text-xs">
                    {item.available
                      ? <><ToggleRight size={18} className="text-emerald-400" /><span className="text-emerald-400">Available</span></>
                      : <><ToggleLeft size={18} className="text-red-400" /><span className="text-red-400">Unavailable</span></>}
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
          {filtered.length === 0 && !loading && (
            <div className="col-span-3 flex h-40 items-center justify-center text-muted text-sm">No items found</div>
          )}
        </div>
      )}

      {/* Form Modal */}
      <AnimatePresence>
        {showForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-lg rounded-2xl border border-white/10 bg-[#0d0d0d] p-6 max-h-[90vh] overflow-y-auto">
              <div className="mb-5 flex items-center justify-between">
                <h3 className="font-display text-2xl">{editing ? "Edit Item" : "Add Menu Item"}</h3>
                <button onClick={() => setShowForm(false)} className="grid size-9 place-items-center rounded-full border border-white/10"><X size={16} /></button>
              </div>
              <div className="space-y-4">
                <div><label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">Item Name</label>
                  <Input value={(form.name as string) ?? ""} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} placeholder="e.g. Paneer Tikka Roll" /></div>
                <div className="grid grid-cols-2 gap-3">
                  <div><label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">Category</label>
                    <select value={(form.categoryId as string) ?? ""} onChange={(e) => setForm((f) => ({ ...f, categoryId: e.target.value }))}
                      className="w-full rounded-xl border border-white/10 bg-white/[0.055] px-4 py-2.5 text-sm text-white outline-none focus:border-gold/70">
                      <option value="">Select category</option>
                      {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select></div>
                  <div><label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">Price (₹)</label>
                    <Input type="number" value={(form.price as string) ?? ""} onChange={(e) => setForm((f) => ({ ...f, price: parseFloat(e.target.value) }))} placeholder="e.g. 365" /></div>
                </div>
                <div><label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">Description</label>
                  <textarea value={(form.description as string) ?? ""} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} rows={3}
                    className="w-full rounded-xl border border-white/10 bg-white/[0.055] px-4 py-3 text-sm text-white outline-none placeholder:text-muted/60 focus:border-gold/70" placeholder="Short description..." /></div>
                <div>
                  <label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">Badges</label>
                  <div className="flex flex-wrap gap-2">
                    {BADGE_OPTIONS.map((badge) => {
                      const key = badge === "Chef Special" ? "isChefSpecial" : `is${badge.replace(" ", "")}`;
                      return (
                        <button key={badge} type="button" onClick={() => setForm((f) => ({ ...f, [key]: !f[key] }))}
                          className={cn("rounded-full border px-3 py-1 text-xs transition-all", form[key] ? "border-gold/40 bg-gold/10 text-gold" : "border-white/10 text-muted hover:text-white")}>
                          {badge}
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex-1"><label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">Diet Type</label>
                    <div className="flex gap-2">
                      {["VEG", "NON_VEG"].map((type) => (
                        <button key={type} type="button" onClick={() => setForm((f) => ({ ...f, dietType: type }))}
                          className={cn("flex-1 rounded-xl border py-2 text-xs transition-all", form.dietType === type ? (type === "VEG" ? "border-emerald-400/40 bg-emerald-400/10 text-emerald-300" : "border-red-400/40 bg-red-400/10 text-red-300") : "border-white/10 text-muted")}>
                          {type === "VEG" ? "🟢 Veg" : "🔴 Non-Veg"}
                        </button>
                      ))}
                    </div></div>
                  <div><label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">Spice</label>
                    <div className="flex gap-1.5 pt-1">
                      {[1, 2, 3].map((level) => (
                        <button key={level} type="button" onClick={() => setForm((f) => ({ ...f, spiceLevel: level }))}>
                          <Flame size={20} className={(form.spiceLevel as number) >= level ? "text-orange-400" : "text-white/20"} />
                        </button>
                      ))}
                    </div></div>
                </div>
              </div>
              <div className="mt-5 flex gap-3">
                <Button onClick={saveItem} className="flex-1"><Star size={14} /> {editing ? "Save Changes" : "Add to Menu"}</Button>
                <Button variant="glass" onClick={() => setShowForm(false)} className="flex-1">Cancel</Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
