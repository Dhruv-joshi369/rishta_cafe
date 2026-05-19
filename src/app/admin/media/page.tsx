"use client";

import { motion } from "framer-motion";
import { CloudUpload, Film, FileImage, Folder, Search, Tag, Trash2, X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";

interface MediaAsset {
  id: string;
  type: "image" | "video";
  title: string;
  folder: string;
  tags: string[];
  size: string;
  dimensions: string;
  url: string;
  uploadedAt: string;
}

const MOCK_MEDIA: MediaAsset[] = [
  { id: "1", type: "image", title: "hero-cafe.jpeg", folder: "Hero", tags: ["hero", "main"], size: "2.4 MB", dimensions: "1920×1080", url: "/rista/hero-cafe.jpeg", uploadedAt: "2026-05-10" },
  { id: "2", type: "image", title: "interior-dining.jpeg", folder: "Gallery", tags: ["interior", "dining"], size: "1.8 MB", dimensions: "1600×900", url: "/rista/interior-dining.jpeg", uploadedAt: "2026-05-08" },
  { id: "3", type: "image", title: "interior-table.jpeg", folder: "Gallery", tags: ["interior", "table"], size: "1.6 MB", dimensions: "1600×900", url: "/rista/interior-table.jpeg", uploadedAt: "2026-05-08" },
  { id: "4", type: "image", title: "menu.jpeg", folder: "Menu", tags: ["food", "menu"], size: "3.1 MB", dimensions: "2000×1333", url: "/rista/menu.jpeg", uploadedAt: "2026-05-05" },
  { id: "5", type: "image", title: "offers.jpeg", folder: "Promotions", tags: ["offers", "promo"], size: "1.2 MB", dimensions: "1200×800", url: "/rista/offers.jpeg", uploadedAt: "2026-05-01" },
];

const FOLDERS = ["All", "Hero", "Gallery", "Menu", "Events", "Promotions", "Team"];

export default function MediaPage() {
  const [assets, setAssets] = useState<MediaAsset[]>(MOCK_MEDIA);
  const [folder, setFolder] = useState("All");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<MediaAsset | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const { success } = useToast();

  const filtered = assets.filter((a) => {
    const matchFolder = folder === "All" || a.folder === folder;
    const matchSearch = a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
    return matchFolder && matchSearch;
  });

  const deleteAsset = (id: string) => {
    setAssets((prev) => prev.filter((a) => a.id !== id));
    if (selected?.id === id) setSelected(null);
    success("Asset deleted from library");
  };

  const totalSize = assets.reduce((sum, a) => sum + parseFloat(a.size), 0).toFixed(1);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-4">
        {[
          { label: "Total Assets", value: assets.length },
          { label: "Images", value: assets.filter((a) => a.type === "image").length },
          { label: "Videos", value: assets.filter((a) => a.type === "video").length },
          { label: "Storage Used", value: `${totalSize} MB` },
        ].map((stat, i) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
            className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
            <p className="text-3xl font-bold text-gold">{stat.value}</p>
            <p className="mt-1 text-xs text-muted">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Upload Zone */}
      <div
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => { e.preventDefault(); setDragOver(false); }}
        className={cn(
          "rounded-xl border-2 border-dashed p-8 text-center transition-all",
          dragOver ? "border-gold/60 bg-gold/5" : "border-white/20 hover:border-white/30",
        )}
      >
        <CloudUpload size={36} className={cn("mx-auto", dragOver ? "text-gold" : "text-muted")} />
        <p className="mt-3 font-medium">Drag & drop files to upload</p>
        <p className="mt-1 text-sm text-muted">or click to browse · JPG, PNG, MP4, WebP · Max 50MB per file</p>
        <Button variant="glass" className="mt-4">Browse Files</Button>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3 py-2">
          <Search size={14} className="text-muted" />
          <input className="w-40 bg-transparent text-sm outline-none placeholder:text-muted/60" placeholder="Search media..." value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <div className="flex items-center gap-2 overflow-x-auto">
          {FOLDERS.map((f) => (
            <button key={f} onClick={() => setFolder(f)}
              className={cn("flex items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1.5 text-xs transition-all",
                folder === f ? "border-gold/40 bg-gold/10 text-gold" : "border-white/10 text-muted hover:text-white")}>
              <Folder size={11} /> {f}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid gap-4 sm:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
        {filtered.map((asset, i) => (
          <motion.div key={asset.id} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.05 }}
            className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] cursor-pointer"
            onClick={() => setSelected(asset)}>
            <div className="relative aspect-square bg-white/5">
              {asset.type === "image" ? (
                <Image src={asset.url} alt={asset.title} fill sizes="200px" className="object-cover" />
              ) : (
                <div className="flex h-full items-center justify-center">
                  <Film size={32} className="text-muted" />
                </div>
              )}
              <div className="absolute inset-0 bg-black/60 opacity-0 transition-opacity group-hover:opacity-100 flex items-center justify-center">
                <button onClick={(e) => { e.stopPropagation(); deleteAsset(asset.id); }}
                  className="grid size-9 place-items-center rounded-full border border-white/20 bg-black/60 text-white hover:text-red-400">
                  <Trash2 size={14} />
                </button>
              </div>
              <div className="absolute left-2 top-2">
                {asset.type === "image"
                  ? <FileImage size={14} className="text-white/60" />
                  : <Film size={14} className="text-white/60" />}
              </div>
            </div>
            <div className="p-2.5">
              <p className="truncate text-xs font-medium">{asset.title}</p>
              <p className="text-[10px] text-muted">{asset.size} · {asset.folder}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Detail Panel */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-lg rounded-2xl border border-white/10 bg-[#0d0d0d] p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-display text-xl">Asset Details</h3>
              <button onClick={() => setSelected(null)} className="grid size-9 place-items-center rounded-full border border-white/10"><X size={16} /></button>
            </div>
            <div className="relative aspect-video overflow-hidden rounded-xl border border-white/10">
              <Image src={selected.url} alt={selected.title} fill sizes="500px" className="object-cover" />
            </div>
            <div className="mt-4 space-y-2 text-sm">
              {[
                { label: "Filename", value: selected.title },
                { label: "Folder", value: selected.folder },
                { label: "Dimensions", value: selected.dimensions },
                { label: "File Size", value: selected.size },
                { label: "Uploaded", value: selected.uploadedAt },
              ].map((row) => (
                <div key={row.label} className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5">
                  <span className="text-xs text-muted">{row.label}</span>
                  <span className="text-xs font-medium">{row.value}</span>
                </div>
              ))}
              <div className="flex flex-wrap gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5">
                <Tag size={12} className="text-gold mt-0.5" />
                {selected.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] text-muted">#{tag}</span>
                ))}
              </div>
            </div>
            <div className="mt-4 flex gap-2">
              <Button variant="glass" className="flex-1" onClick={() => { void navigator.clipboard.writeText(selected.url); success("URL copied to clipboard"); }}>Copy URL</Button>
              <button onClick={() => deleteAsset(selected.id)} className="flex items-center gap-1.5 rounded-full border border-red-400/25 bg-red-400/10 px-4 py-2 text-xs text-red-300 hover:bg-red-400/20">
                <Trash2 size={12} /> Delete
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
