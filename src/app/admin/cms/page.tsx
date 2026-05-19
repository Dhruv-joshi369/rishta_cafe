"use client";

import { motion, AnimatePresence, Reorder } from "framer-motion";
import {
  Eye, EyeOff, GripVertical, MoreHorizontal, Plus, Save, Settings, X, Edit,
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";

type SectionStatus = "Published" | "Scheduled" | "Review" | "Draft";

interface Section {
  id: string;
  title: string;
  subtitle: string;
  type: string;
  status: SectionStatus;
  enabled: boolean;
  order: number;
  control: string;
  updated: string;
}

const INITIAL_SECTIONS: Section[] = [
  { id: "1", title: "Hero Section", subtitle: "Main banner with video background", type: "hero", status: "Published", enabled: true, order: 1, control: "Video, title, CTA, schedule", updated: "2 min ago" },
  { id: "2", title: "Featured Dishes", subtitle: "Showcase top menu items", type: "menu-grid", status: "Published", enabled: true, order: 2, control: "Cards, prices, badges", updated: "18 min ago" },
  { id: "3", title: "Events Section", subtitle: "Upcoming events and performances", type: "events", status: "Scheduled", enabled: true, order: 3, control: "Posters, countdowns, tickets", updated: "1 hour ago" },
  { id: "4", title: "Gallery", subtitle: "Photo and video gallery", type: "gallery", status: "Published", enabled: true, order: 4, control: "Drag sort, captions, tags", updated: "Today" },
  { id: "5", title: "About Section", subtitle: "Restaurant story and values", type: "about", status: "Published", enabled: true, order: 5, control: "Text, images, team", updated: "Yesterday" },
  { id: "6", title: "Testimonials", subtitle: "Customer reviews and ratings", type: "testimonials", status: "Review", enabled: true, order: 6, control: "Moderation, ratings", updated: "Yesterday" },
  { id: "7", title: "Offers Section", subtitle: "Current promotions and deals", type: "offers", status: "Published", enabled: true, order: 7, control: "Banners, coupons, timers", updated: "3 days ago" },
  { id: "8", title: "Reservation CTA", subtitle: "Book a table call-to-action", type: "cta", status: "Published", enabled: true, order: 8, control: "Copy, slots, WhatsApp", updated: "Yesterday" },
  { id: "9", title: "Instagram Feed", subtitle: "Live Instagram integration", type: "instagram", status: "Draft", enabled: false, order: 9, control: "Handle, count, layout", updated: "1 week ago" },
];

const statusStyles: Record<SectionStatus, string> = {
  Published: "border-emerald-400/25 bg-emerald-400/10 text-emerald-200",
  Scheduled: "border-blue-400/25 bg-blue-400/10 text-blue-200",
  Review: "border-amber-400/25 bg-amber-400/10 text-amber-200",
  Draft: "border-white/15 bg-white/10 text-white",
};

export default function CmsPage() {
  const [sections, setSections] = useState<Section[]>(INITIAL_SECTIONS);
  const [editing, setEditing] = useState<Section | null>(null);
  const [saved, setSaved] = useState(false);
  const { success } = useToast();

  const toggleEnabled = (id: string) => {
    setSections((prev) => prev.map((s) => {
      if (s.id !== id) return s;
      success(s.enabled ? `"${s.title}" hidden` : `"${s.title}" visible`);
      return { ...s, enabled: !s.enabled };
    }));
  };

  const saveOrder = () => {
    setSaved(true);
    success("Changes published", "Homepage updated successfully");
    setTimeout(() => setSaved(false), 2000);
  };

  const saveEdit = () => {
    if (!editing) return;
    setSections((prev) => prev.map((s) => s.id === editing.id ? editing : s));
    setEditing(null);
    success("Section updated");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl">Homepage Builder</h2>
          <p className="mt-1 text-sm text-muted">Drag to reorder sections · Toggle visibility · Edit content</p>
        </div>
        <div className="flex gap-2">
          <Button variant="glass">
            <Eye size={14} /> Preview Site
          </Button>
          <Button onClick={saveOrder}>
            <Save size={14} /> {saved ? "Saved!" : "Publish Changes"}
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-4">
        {[
          { label: "Total Sections", value: sections.length },
          { label: "Published", value: sections.filter((s) => s.status === "Published").length },
          { label: "Enabled", value: sections.filter((s) => s.enabled).length },
          { label: "Pending Review", value: sections.filter((s) => s.status === "Review").length },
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

      {/* Reorderable Sections */}
      <div className="rounded-xl border border-white/10 bg-white/[0.04] p-5">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-display text-xl">Section Order</h3>
          <button className="flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 text-xs text-muted hover:text-white">
            <Plus size={12} /> Add Section
          </button>
        </div>

        <Reorder.Group axis="y" values={sections} onReorder={setSections} className="space-y-3">
          {sections.map((section) => (
            <Reorder.Item key={section.id} value={section}>
              <div className={cn(
                "grid gap-4 rounded-xl border p-4 transition-all lg:grid-cols-[auto_1fr_auto] lg:items-center",
                section.enabled ? "border-white/10 bg-black/30" : "border-white/5 bg-black/10 opacity-60",
              )}>
                <div className="flex items-center gap-3">
                  <GripVertical className="cursor-grab text-muted active:cursor-grabbing" size={18} />
                  <span className="grid size-8 place-items-center rounded-full bg-white/10 text-xs font-bold">{section.order}</span>
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="font-ui text-sm font-semibold uppercase tracking-[0.14em]">{section.title}</h4>
                    <span className={cn("rounded-full border px-2 py-0.5 text-[10px] font-medium", statusStyles[section.status])}>
                      {section.status}
                    </span>
                    {!section.enabled && (
                      <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] text-muted">Hidden</span>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-muted">{section.subtitle}</p>
                  <p className="mt-0.5 text-[10px] text-muted/60">{section.control} · {section.updated}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => toggleEnabled(section.id)}
                    className={cn(
                      "grid size-9 place-items-center rounded-full border transition-all",
                      section.enabled
                        ? "border-emerald-400/25 bg-emerald-400/10 text-emerald-400"
                        : "border-white/10 text-muted hover:text-white",
                    )}
                    aria-label="Toggle visibility"
                  >
                    {section.enabled ? <Eye size={14} /> : <EyeOff size={14} />}
                  </button>
                  <button
                    onClick={() => setEditing(section)}
                    className="grid size-9 place-items-center rounded-full border border-white/10 text-muted hover:text-gold"
                    aria-label="Edit section"
                  >
                    <Edit size={14} />
                  </button>
                  <button className="grid size-9 place-items-center rounded-full border border-white/10 text-muted hover:text-white" aria-label="More options">
                    <MoreHorizontal size={14} />
                  </button>
                </div>
              </div>
            </Reorder.Item>
          ))}
        </Reorder.Group>
      </div>

      {/* Edit Modal */}
      <AnimatePresence>
        {editing && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-lg rounded-2xl border border-white/10 bg-[#0d0d0d] p-6"
            >
              <div className="mb-5 flex items-center justify-between">
                <h3 className="font-display text-2xl">Edit Section</h3>
                <button onClick={() => setEditing(null)} className="grid size-9 place-items-center rounded-full border border-white/10">
                  <X size={16} />
                </button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">Section Title</label>
                  <Input
                    value={editing.title}
                    onChange={(e) => setEditing((s) => s ? { ...s, title: e.target.value } : s)}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">Subtitle</label>
                  <Input
                    value={editing.subtitle}
                    onChange={(e) => setEditing((s) => s ? { ...s, subtitle: e.target.value } : s)}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">Status</label>
                  <select
                    value={editing.status}
                    onChange={(e) => setEditing((s) => s ? { ...s, status: e.target.value as SectionStatus } : s)}
                    className="w-full rounded-xl border border-white/10 bg-white/[0.055] px-4 py-2.5 text-sm text-white outline-none focus:border-gold/70"
                  >
                    {(["Published", "Scheduled", "Review", "Draft"] as SectionStatus[]).map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] p-4">
                  <div>
                    <p className="text-sm font-medium">Section Visibility</p>
                    <p className="text-xs text-muted">Show or hide this section on the website</p>
                  </div>
                  <button
                    onClick={() => setEditing((s) => s ? { ...s, enabled: !s.enabled } : s)}
                    className={cn(
                      "relative h-6 w-11 rounded-full transition-colors",
                      editing.enabled ? "bg-gold" : "bg-white/20",
                    )}
                  >
                    <span className={cn(
                      "absolute top-0.5 size-5 rounded-full bg-white shadow transition-transform",
                      editing.enabled ? "translate-x-5" : "translate-x-0.5",
                    )} />
                  </button>
                </div>
              </div>
              <div className="mt-5 flex gap-3">
                <Button onClick={saveEdit} className="flex-1">
                  <Save size={14} /> Save Changes
                </Button>
                <Button variant="glass" onClick={() => setEditing(null)} className="flex-1">Cancel</Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
