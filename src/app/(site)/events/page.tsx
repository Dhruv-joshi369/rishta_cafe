"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Calendar, Clock, MapPin, Ticket } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { events } from "@/data/restaurant";
import { siteConfig } from "@/constants/site";

export default function EventsPage() {
  return (
    <main className="min-h-screen bg-background pt-28 pb-24">
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_top_left,rgba(212,175,55,0.08),transparent_40rem)] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link href="/" className="mb-8 inline-flex items-center gap-2 text-sm text-muted hover:text-gold transition-colors">
          <ArrowLeft size={16} /> Back to Home
        </Link>

        <div className="mb-14">
          <SectionHeading
            eyebrow="Cafe Events"
            title="Family dinners, meetups, and simple celebrations."
            description="Reserve a warm table for birthdays, friends' plans, and relaxed evenings at Rishta Cafe."
          />
        </div>

        {/* Events Grid */}
        <div className="grid gap-8 lg:grid-cols-2 xl:grid-cols-3">
          {events.map((event, i) => {
            const date = new Date(event.date);
            const daysLeft = Math.max(0, Math.ceil((date.getTime() - Date.now()) / 86400000));
            return (
              <motion.article
                key={event.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="group overflow-hidden rounded-[8px] border border-white/10 bg-card"
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <Image src={event.image} alt={event.title} fill sizes="(min-width: 1280px) 33vw, (min-width: 1024px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  <div className="absolute left-4 top-4 rounded-full border border-gold/40 bg-gold/10 px-3 py-1 font-ui text-xs uppercase tracking-[0.2em] text-gold">
                    {daysLeft === 0 ? "Tonight" : daysLeft === 1 ? "Tomorrow" : `${daysLeft} days`}
                  </div>
                  <div className="absolute bottom-4 left-4">
                    <p className="font-ui text-xs uppercase tracking-[0.28em] text-gold">{event.accent}</p>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h2 className="font-display text-3xl text-white">{event.title}</h2>
                  <p className="mt-3 text-sm leading-7 text-muted">{event.description}</p>

                  <div className="mt-5 space-y-2">
                    <div className="flex items-center gap-2 text-sm text-muted">
                      <Calendar size={14} className="text-gold" />
                      {date.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted">
                      <Clock size={14} className="text-gold" />
                      {event.time}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted">
                      <MapPin size={14} className="text-gold" />
                      Rishta Cafe, India
                    </div>
                  </div>

                  <div className="mt-6 flex gap-3">
                    <Button asChild size="default" className="flex-1">
                      <Link href="/reservations">
                        <Ticket size={15} /> Book Table
                      </Link>
                    </Button>
                    <Button asChild size="default" variant="glass">
                      <Link href={siteConfig.whatsapp}>WhatsApp</Link>
                    </Button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Private Events CTA */}
        <div className="mt-16 rounded-[8px] border border-gold/20 bg-gold/5 p-10 text-center">
          <h2 className="font-display text-4xl">Host a Private Event</h2>
          <p className="mt-3 max-w-xl mx-auto text-muted">
            Birthday parties, family dinners, and small celebrations. Tell us the plan and we will help with the table.
          </p>
          <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Button asChild size="lg"><Link href="/reservations">Make a Reservation</Link></Button>
            <Button asChild size="lg" variant="glass"><Link href="/contact">Contact Us</Link></Button>
          </div>
        </div>
      </div>
    </main>
  );
}
