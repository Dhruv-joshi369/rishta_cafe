"use client";

import { motion } from "framer-motion";
import { Clock, Globe, Palette, Save, Type } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";
import { useAdminAuth } from "@/hooks/use-admin-auth";
import { adminFetch } from "@/hooks/use-admin-data";

const FONT_OPTIONS = ["Playfair Display", "Cormorant Garamond", "Libre Baskerville", "Lora", "Merriweather"];
const BODY_FONTS = ["Inter", "Poppins", "DM Sans", "Nunito", "Raleway"];

interface SiteSetting { id: string; key: string; value: unknown; }

export default function ThemePage() {
  const { token } = useAdminAuth();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { success, error: toastError } = useToast();

  const [colors, setColors] = useState({ primary: "#D4AF37", background: "#050505", text: "#FFFFFF", muted: "#B3B3B3", accent: "#335CFF" });
  const [fonts, setFonts] = useState({ display: "Playfair Display", body: "Inter", ui: "Poppins" });
  const [settings, setSettings] = useState({
    siteName: "Rishta Cafe", tagline: "Good Food, Great Mood",
    phone: "+91 98765 43210", whatsapp: "+91 98765 43210",
    email: "hello@rishtacafe.com", address: "123 Luxury Lane, Mumbai",
    instagram: "@rishtacafe", facebook: "rishtacafe",
    twitter: "@rishtacafe", mapsUrl: "https://maps.google.com",
    openTime: "12:00 PM", closeTime: "2:00 AM",
  });

  // Load live settings
  useEffect(() => {
    if (!token) return;
    adminFetch<SiteSetting[]>("/settings/site", token)
      .then((data) => {
        const map: Record<string, unknown> = {};
        data.forEach((s) => { map[s.key] = s.value; });
        setSettings((prev) => ({ ...prev, ...map as typeof settings }));
        if (map.primaryColor) setColors((c) => ({ ...c, primary: map.primaryColor as string }));
      })
      .catch(() => { /* use defaults */ })
      .finally(() => setLoading(false));
  }, [token]);

  const save = async () => {
    if (!token) return;
    setSaving(true);
    try {
      // Save all settings as key-value pairs
      const allSettings = { ...settings, primaryColor: colors.primary, backgroundColor: colors.background };
      await Promise.all(
        Object.entries(allSettings).map(([key, value]) =>
          adminFetch(`/settings/site/${key}`, token, { method: "PUT", body: { value } })
        )
      );
      success("Theme & settings saved", "All changes are live");
    } catch { toastError("Failed to save some settings"); }
    finally { setSaving(false); }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-2xl">Theme & Settings</h2>
          <p className="mt-1 text-sm text-muted">Control brand colors, fonts, and site-wide settings</p>
        </div>
        <Button onClick={save} disabled={saving}><Save size={14} /> {saving ? "Saving..." : "Save All"}</Button>
      </div>

      {loading ? (
        <div className="flex h-40 items-center justify-center text-muted text-sm">Loading settings...</div>
      ) : (
        <div className="grid gap-6 xl:grid-cols-2">
          {/* Brand Colors */}
          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-5">
            <h3 className="mb-4 flex items-center gap-2 font-display text-xl"><Palette size={18} className="text-gold" /> Brand Colors</h3>
            <div className="space-y-4">
              {Object.entries(colors).map(([key, value]) => (
                <div key={key} className="flex items-center gap-4">
                  <input type="color" value={value} onChange={(e) => setColors((c) => ({ ...c, [key]: e.target.value }))}
                    className="size-10 cursor-pointer rounded-xl border border-white/10 bg-transparent p-0.5" />
                  <div className="flex-1">
                    <p className="text-xs uppercase tracking-[0.16em] text-muted capitalize">{key} Color</p>
                    <p className="mt-0.5 font-mono text-sm">{value}</p>
                  </div>
                  <div className="size-8 rounded-full border border-white/10" style={{ background: value }} />
                </div>
              ))}
            </div>
            {/* Preview */}
            <div className="mt-5 rounded-xl border border-white/10 p-4" style={{ background: colors.background }}>
              <p className="text-xs uppercase tracking-[0.2em]" style={{ color: colors.primary }}>Preview</p>
              <h4 className="mt-2 font-display text-2xl" style={{ color: colors.text }}>Rishta Cafe</h4>
              <p className="mt-1 text-sm" style={{ color: colors.muted }}>Good Food, Great Mood</p>
              <button className="mt-3 rounded-full px-4 py-2 text-xs font-semibold" style={{ background: colors.primary, color: colors.background }}>Reserve Table</button>
            </div>
          </div>

          {/* Typography */}
          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-5">
            <h3 className="mb-4 flex items-center gap-2 font-display text-xl"><Type size={18} className="text-gold" /> Typography</h3>
            <div className="space-y-4">
              {[
                { label: "Display Font (Headings)", key: "display", options: FONT_OPTIONS },
                { label: "Body Font", key: "body", options: BODY_FONTS },
                { label: "UI Font (Buttons, Labels)", key: "ui", options: BODY_FONTS },
              ].map(({ label, key, options }) => (
                <div key={key}>
                  <label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">{label}</label>
                  <select value={fonts[key as keyof typeof fonts]} onChange={(e) => setFonts((f) => ({ ...f, [key]: e.target.value }))}
                    className="w-full rounded-xl border border-white/10 bg-white/[0.055] px-4 py-2.5 text-sm text-white outline-none focus:border-gold/70">
                    {options.map((f) => <option key={f} value={f}>{f}</option>)}
                  </select>
                </div>
              ))}
            </div>
          </div>

          {/* Site Info */}
          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-5">
            <h3 className="mb-4 flex items-center gap-2 font-display text-xl"><Globe size={18} className="text-gold" /> Site Information</h3>
            <div className="space-y-3">
              {[
                { label: "Site Name", key: "siteName" }, { label: "Tagline", key: "tagline" },
                { label: "Email", key: "email" }, { label: "Phone", key: "phone" },
                { label: "WhatsApp Number", key: "whatsapp" },
              ].map(({ label, key }) => (
                <div key={key}>
                  <label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">{label}</label>
                  <Input value={settings[key as keyof typeof settings]} onChange={(e) => setSettings((s) => ({ ...s, [key]: e.target.value }))} />
                </div>
              ))}
              <div>
                <label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">Address</label>
                <textarea value={settings.address} onChange={(e) => setSettings((s) => ({ ...s, address: e.target.value }))} rows={2}
                  className="w-full rounded-xl border border-white/10 bg-white/[0.055] px-4 py-3 text-sm text-white outline-none placeholder:text-muted/60 focus:border-gold/70" />
              </div>
            </div>
          </div>

          {/* Social + Hours */}
          <div className="space-y-4">
            <div className="rounded-xl border border-white/10 bg-white/[0.04] p-5">
              <h3 className="mb-4 flex items-center gap-2 font-display text-xl"><Globe size={18} className="text-gold" /> Social Media</h3>
              <div className="space-y-3">
                {[
                  { label: "Instagram Handle", key: "instagram" }, { label: "Facebook Page", key: "facebook" },
                  { label: "Twitter Handle", key: "twitter" }, { label: "Google Maps URL", key: "mapsUrl" },
                ].map(({ label, key }) => (
                  <div key={key}>
                    <label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">{label}</label>
                    <Input value={settings[key as keyof typeof settings]} onChange={(e) => setSettings((s) => ({ ...s, [key]: e.target.value }))} />
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.04] p-5">
              <h3 className="mb-4 flex items-center gap-2 font-display text-xl"><Clock size={18} className="text-gold" /> Business Hours</h3>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">Opening Time</label>
                  <Input value={settings.openTime} onChange={(e) => setSettings((s) => ({ ...s, openTime: e.target.value }))} /></div>
                <div><label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">Closing Time</label>
                  <Input value={settings.closeTime} onChange={(e) => setSettings((s) => ({ ...s, closeTime: e.target.value }))} /></div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
