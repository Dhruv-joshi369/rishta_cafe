"use client";

import { motion } from "framer-motion";
import { Calendar, Eye, Save, Smartphone, Upload, Video } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";

export default function HeroPage() {
  const [form, setForm] = useState({
    title: "Good Food, Great Mood.",
    subtitle: "Experience luxury dining at its finest",
    cta1: "Reserve a Table",
    cta2: "Explore Menu",
    cta1Link: "/reservations",
    cta2Link: "/menu",
    videoUrl: "hero-cafe.mp4",
    mobileVideoUrl: "hero-cafe-mobile.mp4",
    animatedText: "Authentic Flavors · Live Music · Premium Ambiance",
    overlayOpacity: 50,
    textAlign: "center",
    scheduledFrom: "",
    scheduledTo: "",
  });
  const [saved, setSaved] = useState(false);
  const { success } = useToast();

  const save = () => {
    setSaved(true);
    success("Hero section published", "Changes are live on the website");
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-2xl">Hero Section Manager</h2>
          <p className="mt-1 text-sm text-muted">Control the main banner, video, headlines, and CTAs</p>
        </div>
        <div className="flex gap-2">
          <Button variant="glass"><Eye size={14} /> Preview</Button>
          <Button onClick={save}><Save size={14} /> {saved ? "Saved!" : "Publish"}</Button>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        {/* Content */}
        <div className="space-y-4">
          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-5">
            <h3 className="mb-4 font-display text-xl">Hero Content</h3>
            <div className="space-y-4">
              <div><label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">Main Headline</label>
                <Input value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} /></div>
              <div><label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">Subtitle</label>
                <Input value={form.subtitle} onChange={(e) => setForm((f) => ({ ...f, subtitle: e.target.value }))} /></div>
              <div><label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">Animated Rotating Text</label>
                <Input value={form.animatedText} onChange={(e) => setForm((f) => ({ ...f, animatedText: e.target.value }))} placeholder="Text1 · Text2 · Text3" /></div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">CTA Button 1</label>
                  <Input value={form.cta1} onChange={(e) => setForm((f) => ({ ...f, cta1: e.target.value }))} /></div>
                <div><label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">CTA Link 1</label>
                  <Input value={form.cta1Link} onChange={(e) => setForm((f) => ({ ...f, cta1Link: e.target.value }))} /></div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">CTA Button 2</label>
                  <Input value={form.cta2} onChange={(e) => setForm((f) => ({ ...f, cta2: e.target.value }))} /></div>
                <div><label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">CTA Link 2</label>
                  <Input value={form.cta2Link} onChange={(e) => setForm((f) => ({ ...f, cta2Link: e.target.value }))} /></div>
              </div>
              <div>
                <label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">Text Alignment</label>
                <div className="flex gap-2">
                  {["left", "center", "right"].map((align) => (
                    <button key={align} type="button" onClick={() => setForm((f) => ({ ...f, textAlign: align }))}
                      className={cn("flex-1 rounded-xl border py-2 text-xs capitalize transition-all",
                        form.textAlign === align ? "border-gold/40 bg-gold/10 text-gold" : "border-white/10 text-muted hover:text-white")}>
                      {align}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Schedule */}
          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-5">
            <h3 className="mb-4 flex items-center gap-2 font-display text-xl"><Calendar size={16} className="text-gold" /> Schedule Banner</h3>
            <div className="grid grid-cols-2 gap-3">
              <div><label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">Active From</label>
                <Input type="datetime-local" value={form.scheduledFrom} onChange={(e) => setForm((f) => ({ ...f, scheduledFrom: e.target.value }))} /></div>
              <div><label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">Active Until</label>
                <Input type="datetime-local" value={form.scheduledTo} onChange={(e) => setForm((f) => ({ ...f, scheduledTo: e.target.value }))} /></div>
            </div>
          </div>
        </div>

        {/* Media + Preview */}
        <div className="space-y-4">
          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-5">
            <h3 className="mb-4 flex items-center gap-2 font-display text-xl"><Video size={16} className="text-gold" /> Background Media</h3>
            <div className="space-y-3">
              <div className="rounded-xl border border-dashed border-white/20 p-5 text-center hover:border-gold/40 transition-all cursor-pointer">
                <Upload size={28} className="mx-auto text-muted" />
                <p className="mt-2 text-sm font-medium">Desktop Video / Image</p>
                <p className="mt-1 text-xs text-muted">Current: {form.videoUrl}</p>
                <p className="mt-1 text-xs text-muted">MP4, WebM, JPG · Max 100MB</p>
              </div>
              <div className="rounded-xl border border-dashed border-white/20 p-5 text-center hover:border-gold/40 transition-all cursor-pointer">
                <Smartphone size={28} className="mx-auto text-muted" />
                <p className="mt-2 text-sm font-medium">Mobile Video / Image</p>
                <p className="mt-1 text-xs text-muted">Current: {form.mobileVideoUrl}</p>
                <p className="mt-1 text-xs text-muted">Optimized for mobile screens</p>
              </div>
              <div>
                <label className="mb-1.5 flex items-center justify-between text-xs uppercase tracking-[0.16em] text-muted">
                  <span>Overlay Opacity</span>
                  <span className="text-gold">{form.overlayOpacity}%</span>
                </label>
                <input type="range" min="0" max="90" value={form.overlayOpacity}
                  onChange={(e) => setForm((f) => ({ ...f, overlayOpacity: Number(e.target.value) }))}
                  className="w-full accent-gold" />
              </div>
            </div>
          </div>

          {/* Live Preview */}
          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-5">
            <h3 className="mb-4 font-display text-xl">Live Preview</h3>
            <div className="relative overflow-hidden rounded-xl" style={{ aspectRatio: "16/9" }}>
              <div className="absolute inset-0 bg-gradient-to-br from-black/80 to-black/40" style={{ opacity: form.overlayOpacity / 100 + 0.3 }} />
              <div className="absolute inset-0 bg-[#1a1a1a]" />
              <div className={cn("absolute inset-0 flex flex-col items-center justify-center p-6 text-center", form.textAlign === "left" && "items-start text-left", form.textAlign === "right" && "items-end text-right")}>
                <p className="text-[10px] uppercase tracking-[0.3em] text-gold">{form.animatedText.split("·")[0]?.trim()}</p>
                <h2 className="mt-2 font-display text-2xl">{form.title}</h2>
                <p className="mt-1 text-xs text-muted">{form.subtitle}</p>
                <div className="mt-4 flex gap-2">
                  <span className="rounded-full bg-gold px-3 py-1.5 text-[10px] font-semibold text-black">{form.cta1}</span>
                  <span className="rounded-full border border-white/20 px-3 py-1.5 text-[10px]">{form.cta2}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
