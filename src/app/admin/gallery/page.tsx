"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  CloudUpload, Edit, Filter, GripVertical, Image as ImageIcon,
  Plus, Search, Star, Trash2, X, Tag,
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";

interface GalleryItem {
  id: string;
  src: string;
  caption: string;
  category: string;
  tags: string[];
  featured: boolean;
  order: number;
}

const MOCK_GALLERY: GalleryItem[] = [
  { id: "1", src: "/rista/hero-cafe.jpeg", caption: "Main dining area", category: "Interior", tags: ["dining", "ambiance"], featured: true, order: 1 },
  { id: "2", src: "/rista/interior-dining.jpeg", caption: "Intimate dining setup", category: "Interior", tags: ["dining", "intimate"], featured: false, order: 2 },
  { id: "3", src: "/rista/interior-table.jpeg", caption: "Table setting", category: "Interior", tags: ["table", "decor"], featured: true, order: 3 },
  { id: "4", src: "/rista/menu.jpeg", caption: "Signature dishes", category: "Food", tags: ["food", "menu"], featured: false, order: 4 },
  { id: "5", src: "/rista/offers.jpeg", caption: "Special offers", category: "Promotions", tags: ["offers", "deals"], featured: false, order: 5 },
];

const CATEGORIES = ["All", "Interior", "Food", "Events", "Promotions", "Team"];

export default function GalleryPage() {
  const [items, setItems] = useState<GalleryItem[]>(MOCK_GALLERY);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<GalleryItem | null>(null);
  const [showUpload, setShowUpload] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const { success } = useToast();

  const filtered = items.filter((item) => {
    const matchCat = category === "All" || item.category === category;
    const matchSearch = item.caption.toLowerCase().includes(search.toLowerCase()) ||
      item.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
    return matchCat && matchSearch;
  });

  const toggleFeatured = (id: string) => {
    setItems((prev) => prev.map((i) => {
      if (i.id !== id) return i;
      success(i.featured ? "Removed from featured" : "Marked as featured");
      return { ...i, featured: !i.featured };
    }));
  };

  const deleteItem = (id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
    if (selected?.id === id) setSelected(null);
    success("Media deleted");
  };

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-4">
        {[
          { label: "Total Media", value: items.length },
          { label: "Featured", value: items.filter((i) => i.featured).length },
          { label: "Categories", value: CATEGORIES.length - 1 },
          { label: "Storage Used", value: "2.4 GB" },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            className="rounded-xl border border-white/10 bg-white/[0.04] p-4"
          >
            <p className="text-3xl font-bold text-gold">{stat.value}</p>
            <p className="mt-1 text-xs text-muted">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3 py-2">
          <Search size={14} className="text-muted" />
          <input
            className="w-40 bg-transparent text-sm outline-none placeholder:text-muted/60"
            placeholder="Search gallery..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2 overflow-x-auto">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={cn(
                "whitespace-nowrap rounded-full border px-3 py-1.5 text-xs transition-all",
                category === cat ? "border-gold/40 bg-gold/10 text-gold" : "border-white/10 text-muted hover:text-white",
              )}
            >
              {cat}
            </button>
          ))}
        </div>
        <Button onClick={() => setShowUpload(true)}>
          <CloudUpload size={14} /> Upload Media
        </Button>
      </div>

      {/* Grid */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
        {filtered.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.04]"
          >
            <div className="relative aspect-square">
              <Image src={item.src} alt={item.caption} fill sizes="300px" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

              {/* Overlay actions */}
              <div className="absolute inset-0 flex items-end justify-between p-3 opacity-0 transition-opacity group-hover:opacity-100">
                <div className="flex gap-1.5">
                  <button
                    onClick={() => toggleFeatured(item.id)}
                    className={cn("grid size-8 place-items-center rounded-full border", item.featured ? "border-gold/40 bg-gold/20 text-gold" : "border-white/20 bg-black/60 text-white")}
                    aria-label="Toggle featured"
                  >
                    <Star size={13} fill={item.featured ? "currentColor" : "none"} />
                  </button>
                  <button
                    onClick={() => setSelected(item)}
                    className="grid size-8 place-items-center rounded-full border border-white/20 bg-black/60 text-white hover:text-gold"
                    aria-label="Edit"
                  >
                    <Edit size={13} />
                  </button>
                  <button
                    onClick={() => deleteItem(item.id)}
                    className="grid size-8 place-items-center rounded-full border border-white/20 bg-black/60 text-white hover:text-red-400"
                    aria-label="Delete"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
                <button className="cursor-grab text-white/40 hover:text-white" aria-label="Drag to reorder">
                  <GripVertical size={16} />
                </button>
              </div>

              {item.featured && (
                <div className="absolute left-2 top-2 flex items-center gap-1 rounded-full bg-gold/90 px-2 py-0.5 text-[10px] font-semibold text-black">
                  <Star size={9} fill="currentColor" /> Featured
                </div>
              )}
            </div>
            <div className="p-3">
              <p className="text-sm font-medium">{item.caption}</p>
              <div className="mt-1.5 flex flex-wrap gap-1">
                {item.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] text-muted">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}

        {/* Upload placeholder */}
        <button
          onClick={() => setShowUpload(true)}
          className="flex aspect-square flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-white/20 bg-white/[0.02] text-muted transition-all hover:border-gold/40 hover:text-gold"
        >
          <Plus size={28} />
          <span className="text-xs">Add Media</span>
        </button>
      </div>

      {/* Upload Modal */}
      <AnimatePresence>
        {showUpload && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-md rounded-2xl border border-white/10 bg-[#0d0d0d] p-6"
            >
              <div className="mb-5 flex items-center justify-between">
                <h3 className="font-display text-2xl">Upload Media</h3>
                <button onClick={() => setShowUpload(false)} className="grid size-9 place-items-center rounded-full border border-white/10">
                  <X size={16} />
                </button>
              </div>
              <div
                onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={(e) => { e.preventDefault(); setDragOver(false); }}
                className={cn(
                  "rounded-xl border-2 border-dashed p-10 text-center transition-all",
                  dragOver ? "border-gold/60 bg-gold/5" : "border-white/20",
                )}
              >
                <CloudUpload size={40} className={cn("mx-auto", dragOver ? "text-gold" : "text-muted")} />
                <p className="mt-3 text-sm font-medium">Drag & drop files here</p>
                <p className="mt-1 text-xs text-muted">or click to browse · JPG, PNG, MP4 · Max 50MB</p>
                <Button variant="glass" className="mt-4">Browse Files</Button>
              </div>
              <div className="mt-4 space-y-3">
                <div>
                  <label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">Caption</label>
                  <input className="w-full rounded-xl border border-white/10 bg-white/[0.055] px-4 py-2.5 text-sm text-white outline-none placeholder:text-muted/60 focus:border-gold/70" placeholder="Add a caption..." />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">Category</label>
                  <select className="w-full rounded-xl border border-white/10 bg-white/[0.055] px-4 py-2.5 text-sm text-white outline-none focus:border-gold/70">
                    {CATEGORIES.filter((c) => c !== "All").map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-muted">
                    <Tag size={11} /> Tags (comma separated)
                  </label>
                  <input className="w-full rounded-xl border border-white/10 bg-white/[0.055] px-4 py-2.5 text-sm text-white outline-none placeholder:text-muted/60 focus:border-gold/70" placeholder="dining, ambiance, food..." />
                </div>
              </div>
              <Button className="mt-5 w-full">
                <CloudUpload size={14} /> Upload to Cloudinary
              </Button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
