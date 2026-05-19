"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, CalendarCheck, Clock, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SectionHeading } from "@/components/ui/section-heading";
import { Select } from "@/components/ui/select";
import { getWhatsappHref, siteConfig } from "@/constants/site";

type ReservationDetails = {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  seating: string;
  requests: string;
};

function getFormValue(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}

function buildReservationMessage(details: ReservationDetails) {
  return [
    "New table reservation request",
    `Name: ${details.name || "Not provided"}`,
    `Phone: ${details.phone || "Not provided"}`,
    `Email: ${details.email || "Not provided"}`,
    `Date: ${details.date || "Not provided"}`,
    `Time: ${details.time || "Not provided"}`,
    `Guests: ${details.guests || "Not provided"}`,
    `Seating: ${details.seating || "Not provided"}`,
    `Special requests: ${details.requests || "None"}`,
  ].join("\n");
}

export default function ReservationsPage() {
  const [confirmed, setConfirmed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState("");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);

    const formData = new FormData(event.currentTarget);
    const details: ReservationDetails = {
      name: getFormValue(formData, "name"),
      email: getFormValue(formData, "email"),
      phone: getFormValue(formData, "phone"),
      date: getFormValue(formData, "date"),
      time: getFormValue(formData, "time"),
      guests: getFormValue(formData, "guests"),
      seating: getFormValue(formData, "seating"),
      requests: getFormValue(formData, "requests"),
    };

    setWhatsappUrl(`${getWhatsappHref(siteConfig.whatsapp)}?text=${encodeURIComponent(buildReservationMessage(details))}`);
    await new Promise((resolve) => setTimeout(resolve, 700));
    setConfirmed(true);
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-background pb-24 pt-28">
      <div className="pointer-events-none fixed inset-0 bg-[url('/rista/interior-table.jpeg')] bg-cover bg-fixed bg-center opacity-10" />
      <div className="pointer-events-none fixed inset-0 bg-black/80" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link href="/" className="mb-8 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-gold">
          <ArrowLeft size={16} /> Back to Home
        </Link>

        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <SectionHeading
              eyebrow="Reservations"
              title="Book a table for meals, meetups, and celebrations."
              description="Tell us your preferred date, time, and guest count. Our team will confirm your table and any special requests."
            />

            <div className="mt-10 space-y-4">
              {[
                { icon: CalendarCheck, label: "Easy Booking", desc: "Reserve online in under 2 minutes" },
                { icon: Clock, label: "Flexible Timings", desc: "Lunch, dinner, and late-night slots available" },
                { icon: Users, label: "Any Group Size", desc: "From intimate dinners to large celebrations" },
              ].map(({ icon: Icon, label, desc }) => (
                <div key={label} className="flex gap-4 rounded-[8px] border border-white/10 bg-white/[0.04] p-5">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-gold/10 text-gold">
                    <Icon size={20} />
                  </span>
                  <div>
                    <p className="font-ui text-sm font-semibold uppercase tracking-[0.18em] text-white">{label}</p>
                    <p className="mt-1 text-sm text-muted">{desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="relative mt-10 h-64 overflow-hidden rounded-[8px] border border-white/10">
              <Image src="/rista/interior-dining.jpeg" alt="Rishta Cafe dining" fill sizes="50vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <p className="font-display text-2xl text-white">Rishta Cafe</p>
                <p className="text-sm text-gold">{siteConfig.address}</p>
              </div>
            </div>
          </div>

          <motion.form
            onSubmit={handleSubmit}
            className="rounded-[8px] border border-white/10 bg-white/[0.075] p-6 shadow-glass backdrop-blur-2xl sm:p-8"
          >
            <h2 className="mb-6 font-display text-3xl">Reserve Your Table</h2>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">Full Name *</label>
                <Input name="name" placeholder="Your full name" required />
              </div>
              <div>
                <label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">Email</label>
                <Input name="email" type="email" placeholder="your@email.com" />
              </div>
              <div>
                <label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">Phone *</label>
                <Input name="phone" type="tel" placeholder="+91 98765 43210" required />
              </div>
              <div>
                <label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">Date *</label>
                <Input name="date" type="date" required />
              </div>
              <div>
                <label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">Time *</label>
                <Select name="time" defaultValue="20:30" required>
                  <option value="12:00">12:00 PM - Lunch</option>
                  <option value="13:30">1:30 PM - Lunch</option>
                  <option value="19:00">7:00 PM - Dinner</option>
                  <option value="20:30">8:30 PM - Dinner</option>
                  <option value="22:00">10:00 PM - Late Dinner</option>
                  <option value="23:30">11:30 PM - Late Night</option>
                </Select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">Guests *</label>
                <Select name="guests" defaultValue="2" required>
                  {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 15, 20].map((count) => (
                    <option key={count} value={count}>
                      {count} {count === 1 ? "guest" : "guests"}
                    </option>
                  ))}
                </Select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">Seating Preference</label>
                <Select name="seating" defaultValue="dining">
                  <option value="dining">Main cafe seating</option>
                  <option value="window">Window side table</option>
                  <option value="group">Group table</option>
                  <option value="private">Private area</option>
                </Select>
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">Special Requests</label>
                <textarea
                  name="requests"
                  className="min-h-28 w-full rounded-[8px] border border-white/10 bg-white/[0.055] p-4 text-sm text-white outline-none transition-all placeholder:text-muted/65 focus:border-gold/70"
                  placeholder="Occasion, dietary notes, cake arrangement, table preference..."
                />
              </div>
            </div>

            <Button className="mt-6 w-full" size="lg" type="submit" disabled={loading}>
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="size-4 animate-spin rounded-full border-2 border-black/30 border-t-black" />
                  Preparing...
                </span>
              ) : (
                <>
                  <CalendarCheck size={17} /> Request Reservation
                </>
              )}
            </Button>

            <AnimatePresence>
              {confirmed ? (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-5 rounded-[8px] border border-gold/30 bg-gold/10 px-5 py-4 text-center text-sm text-gold"
                >
                  <p>Reservation details are ready. If backend is off, send them to the cafe on WhatsApp.</p>
                  {whatsappUrl ? (
                    <Button asChild className="mt-4" variant="glass">
                      <Link href={whatsappUrl} target="_blank" rel="noreferrer">
                        Send Booking on WhatsApp
                      </Link>
                    </Button>
                  ) : null}
                </motion.div>
              ) : null}
            </AnimatePresence>

            <p className="mt-4 text-center text-xs text-muted">
              Or call us directly at{" "}
              <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="text-gold hover:underline">
                {siteConfig.phone}
              </a>
            </p>
          </motion.form>
        </div>
      </div>
    </main>
  );
}
