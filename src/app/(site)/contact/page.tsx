"use client";

import { motion } from "framer-motion";
import { ArrowLeft, CalendarDays, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SectionHeading } from "@/components/ui/section-heading";
import { getWhatsappHref } from "@/constants/site";
import { useSiteSettings } from "@/hooks/use-site-settings";

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const site = useSiteSettings();
  const contactInfo = [
    { icon: MapPin, label: "Visit Us", value: site.address, href: site.mapsUrl },
    { icon: Phone, label: "Call Us", value: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}` },
    { icon: MessageCircle, label: "WhatsApp", value: "Chat with us on WhatsApp", href: getWhatsappHref(site.whatsapp) },
    { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
    { icon: Clock, label: "Hours", value: site.hours, href: null },
    { icon: CalendarDays, label: "Reservations", value: "Book online or call us", href: "/reservations" },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setSent(true);
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-background pt-28 pb-24">
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_top_left,rgba(212,175,55,0.07),transparent_40rem)] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link href="/" className="mb-8 inline-flex items-center gap-2 text-sm text-muted hover:text-gold transition-colors">
          <ArrowLeft size={16} /> Back to Home
        </Link>

        <div className="mb-14">
          <SectionHeading
            eyebrow="Contact"
            title="We'd love to hear from you."
            description="For reservations, private events, feedback, or just to say hello - reach out anytime."
          />
        </div>

        <div className="grid gap-12 lg:grid-cols-[1fr_1fr]">
          <div className="space-y-4">
            {contactInfo.map(({ icon: Icon, label, value, href }) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex gap-4 rounded-[8px] border border-white/10 bg-white/[0.04] p-5"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-gold/10 text-gold">
                  <Icon size={18} />
                </span>
                <div>
                  <p className="font-ui text-xs uppercase tracking-[0.24em] text-gold">{label}</p>
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer"
                      className="mt-1.5 block text-white/85 hover:text-gold transition-colors"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="mt-1.5 text-white/85">{value}</p>
                  )}
                </div>
              </motion.div>
            ))}

            <Button asChild size="lg" className="w-full mt-2">
              <Link href={getWhatsappHref(site.whatsapp)} target="_blank" rel="noreferrer">
                <MessageCircle size={18} /> Chat on WhatsApp
              </Link>
            </Button>

            <div className="relative h-52 overflow-hidden rounded-[8px] border border-white/10 bg-white/[0.04]">
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                <MapPin size={36} className="text-gold" />
                <p className="font-display text-2xl text-white">{site.name}</p>
                <p className="text-sm text-muted text-center px-4">{site.address}</p>
                <a
                  href={site.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 rounded-full border border-gold/30 px-4 py-2 text-xs text-gold hover:bg-gold/10 transition-all"
                >
                  Open in Google Maps
                </a>
              </div>
            </div>
          </div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-[8px] border border-white/10 bg-white/[0.075] p-6 shadow-glass backdrop-blur-2xl sm:p-8"
          >
            <h2 className="mb-6 font-display text-3xl">Send a Message</h2>
            <div className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">Your Name *</label>
                  <Input placeholder="Full name" required />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">Phone / Email *</label>
                  <Input placeholder="+91 98765 43210" required />
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">Subject</label>
                <Input placeholder="e.g. Private event inquiry, feedback..." />
              </div>
              <div>
                <label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">Message *</label>
                <textarea
                  required
                  rows={6}
                  className="w-full rounded-[8px] border border-white/10 bg-white/[0.055] p-4 text-sm text-white outline-none transition-all placeholder:text-muted/65 focus:border-gold/70"
                  placeholder="Tell us how we can help..."
                />
              </div>
            </div>

            <Button className="mt-5 w-full" size="lg" type="submit" disabled={loading || sent}>
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="size-4 animate-spin rounded-full border-2 border-black/30 border-t-black" />
                  Sending...
                </span>
              ) : sent ? "Message Sent!" : "Send Message"}
            </Button>

            {sent && (
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-4 text-center text-sm text-gold">
                Thank you! We will get back to you within 24 hours.
              </motion.p>
            )}
          </motion.form>
        </div>
      </div>
    </main>
  );
}
