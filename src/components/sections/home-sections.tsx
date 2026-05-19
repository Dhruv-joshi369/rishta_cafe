"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  CalendarCheck,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPinned,
  MessageCircle,
  Mouse,
  Sparkles,
  Star,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import type { Variants } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SectionHeading } from "@/components/ui/section-heading";
import { Select } from "@/components/ui/select";
import { getWhatsappHref } from "@/constants/site";
import { contactCards, events, experiences, gallery, menuPoster, menuSections, stats, testimonials } from "@/data/restaurant";
import { useGsapReveal } from "@/hooks/use-gsap-reveal";
import { useSiteSettings } from "@/hooks/use-site-settings";
import { cn } from "@/lib/utils";

export function HomeSections() {
  const scope = useRef<HTMLElement | null>(null);
  useGsapReveal(scope);

  return (
    <main ref={scope} className="relative z-10 overflow-hidden">
      <HeroSection />
      <ExperienceSection />
      <MenuSection />
      <EventsSection />
      <GallerySection />
      <ReservationSection />
      <TestimonialsSection />
      <AboutSection />
      <ContactSection />
    </main>
  );
}

function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen overflow-hidden bg-background">
      <video
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        poster="/rista/hero-cafe.jpeg"
      >
        <source src="https://videos.pexels.com/video-files/3195650/3195650-uhd_2560_1440_25fps.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.86),rgba(0,0,0,0.44),rgba(0,0,0,0.75))]" />
      <div className="absolute inset-0 bg-gold-radial opacity-80" />
      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-4 pb-24 pt-28 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.13 } } }}
          className="max-w-3xl"
        >
          <motion.p
            variants={textReveal}
            className="mb-5 font-ui text-xs font-semibold uppercase tracking-[0.42em] text-gold"
          >
            Rishta Cafe - good food, great mood
          </motion.p>
          <h1 className="font-display text-5xl leading-[0.96] text-white sm:text-7xl lg:text-8xl">
            Fresh plates, warm tables, easy evenings.
          </h1>
          <motion.p variants={textReveal} className="mt-8 max-w-2xl text-base leading-8 text-muted sm:text-xl">
            A cozy place to eat, relax, celebrate, and make memories with fresh food and handcrafted beverages.
          </motion.p>
          <motion.div variants={textReveal} className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/reservations">Reserve Table <ArrowUpRight size={16} /></Link>
            </Button>
            <Button asChild size="lg" variant="glass">
              <Link href="/menu">Explore Menu <ArrowUpRight size={16} /></Link>
            </Button>
          </motion.div>
        </motion.div>

        <div className="absolute bottom-8 left-4 right-4 flex items-end justify-between sm:left-6 sm:right-6 lg:left-8 lg:right-8">
          <div className="hidden rounded-full border border-white/10 bg-white/[0.05] px-5 py-3 font-ui text-xs uppercase tracking-[0.24em] text-white/70 backdrop-blur-xl sm:block">
            Open daily - lunch to dinner
          </div>
          <Link href="#experience" className="flex items-center gap-3 text-sm text-white/75">
            <span className="grid size-12 place-items-center rounded-full border border-white/15 bg-white/[0.04]">
              <Mouse size={18} />
            </span>
            Scroll
          </Link>
        </div>
      </div>
    </section>
  );
}

const textReveal: Variants = {
  hidden: { opacity: 0, y: 38, filter: "blur(12px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.85, ease: "easeOut" } },
};

function ExperienceSection() {
  return (
    <section id="experience" className="section-pad bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div data-reveal className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Featured Experience"
            title="Real cafe corners, warm tables, and a room made for easy plans."
            description="Rishta Cafe brings together comfortable seating, friendly service, fresh bites, and a relaxed ambience for everyday visits."
          />
          <div className="grid grid-cols-3 gap-3 sm:min-w-[30rem]">
            {stats.map(({ icon: Icon, label, value }) => (
              <div key={label} className="rounded-[8px] border border-white/10 bg-white/[0.04] p-4">
                <Icon className="mb-4 text-gold" size={18} />
                <p className="font-display text-3xl text-white">{value}</p>
                <p className="mt-1 text-xs leading-5 text-muted">{label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {experiences.map((item, index) => (
            <motion.article
              data-reveal
              whileHover={{ y: -10 }}
              key={item.title}
              className={cn("group relative min-h-[32rem] overflow-hidden rounded-[8px] border border-white/10 bg-card", index === 1 && "lg:mt-16")}
            >
              <Image src={item.image} alt={item.title} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="font-ui text-xs uppercase tracking-[0.3em] text-gold">{item.eyebrow}</p>
                <h3 className="mt-4 font-display text-3xl leading-tight text-white">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-muted">{item.description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function MenuSection() {
  return (
    <section id="menu" className="section-pad bg-[#080808]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div data-reveal className="grid gap-8 lg:grid-cols-[1fr_19rem] lg:items-end">
          <SectionHeading
            eyebrow="Full Menu"
            title="Rishta Cafe & Restro favorites with clear prices."
            description="Scan the clean typed menu for rolls, chaap, noodles, burgers, daal, dosa, and breads. The original poster is still available if you want to open it full size."
          />
          <div className="flex flex-col gap-3">
            <Link href="/menu" className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-5 py-3 font-ui text-xs uppercase tracking-[0.2em] text-gold hover:bg-gold/20 transition-all">
              View Full Menu Page →
            </Link>
            <motion.a
              data-reveal
              href={menuPoster}
              target="_blank"
              rel="noreferrer"
              whileHover={{ y: -4 }}
              className="group overflow-hidden rounded-[8px] border border-gold/30 bg-gradient-to-br from-gold/15 via-white/[0.055] to-white/[0.02] p-3 shadow-gold"
            >
              <span className="relative block aspect-[4/5] overflow-hidden rounded-[8px] bg-black/70">
                <Image
                  src={menuPoster}
                  alt="Rishta Cafe full menu poster"
                  fill
                  sizes="19rem"
                  className="object-contain p-2 transition-transform duration-700 group-hover:scale-[1.02]"
                />
              </span>
              <span className="mt-4 flex items-center justify-between gap-4 px-1 pb-1 font-ui text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                Original Poster <ArrowUpRight size={15} />
              </span>
            </motion.a>
          </div>
        </div>

        <div data-reveal className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {menuSections.map((section) => (
            <article key={section.title} className="rounded-[8px] border border-white/10 bg-[linear-gradient(145deg,rgba(255,255,255,0.075),rgba(255,255,255,0.025))] p-6 shadow-glass">
              <div className="mb-5 flex items-end justify-between gap-4 border-b border-gold/30 pb-4">
                <h3 className="font-ui text-sm font-semibold uppercase tracking-[0.22em] text-gold">{section.title}</h3>
                <p className="shrink-0 font-ui text-xs uppercase tracking-[0.18em] text-white/55">
                  {section.columns ? section.columns.join(" / ") : "Rates"}
                </p>
              </div>
              <div className="grid gap-3">
                {section.items.map((item) => (
                  <div key={`${section.title}-${item.name}`} className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4 text-base leading-7">
                    <span className="min-w-0 text-white/86">{item.name}</span>
                    <span className="whitespace-nowrap font-ui text-sm font-semibold text-white">Rs. {item.price}</span>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function EventsSection() {
  const [active, setActive] = useState(0);
  const event = events[active];

  return (
    <section id="events" className="section-pad bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div data-reveal>
          <SectionHeading
            eyebrow="Cafe Events"
            title="Small celebrations, family dinners, and relaxed evening plans."
            description="Plan a birthday table, a friends' meetup, or a simple dinner with the warm Rishta Cafe setting."
          />
        </div>
        <div className="mt-12 grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
          <motion.div data-reveal className="relative min-h-[32rem] overflow-hidden rounded-[8px] border border-white/10">
            <AnimatePresence mode="wait">
              <motion.div key={event.title} initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }} className="absolute inset-0">
                <Image src={event.image} alt={event.title} fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10">
                  <p className="font-ui text-xs uppercase tracking-[0.3em] text-gold">{event.accent}</p>
                  <h3 className="mt-4 font-display text-5xl text-white sm:text-7xl">{event.title}</h3>
                  <p className="mt-4 max-w-xl text-lg leading-8 text-muted">{event.description}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
          <div className="space-y-4">
            {events.map((item, index) => (
              <button
                data-reveal
                onClick={() => setActive(index)}
                key={item.title}
                className={cn(
                  "w-full rounded-[8px] border p-5 text-left transition-all duration-500",
                  active === index ? "border-gold bg-gold/10 shadow-gold" : "border-white/10 bg-white/[0.04] hover:border-gold/60",
                )}
              >
                <div className="flex items-center justify-between gap-5">
                  <div>
                    <p className="font-display text-3xl text-white">{item.title}</p>
                    <p className="mt-2 flex items-center gap-2 text-sm text-muted"><Clock size={15} /> {item.time}</p>
                  </div>
                  <Countdown target={item.date} />
                </div>
              </button>
            ))}
            <div data-reveal className="flex gap-3">
              <Button variant="glass" size="icon" onClick={() => setActive((active - 1 + events.length) % events.length)}><ChevronLeft size={18} /></Button>
              <Button variant="glass" size="icon" onClick={() => setActive((active + 1) % events.length)}><ChevronRight size={18} /></Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Countdown({ target }: { target: string }) {
  const date = new Date(target).getTime();
  const days = Math.max(0, Math.ceil((date - Date.now()) / 86400000));
  return <span className="rounded-full border border-gold/40 px-4 py-2 font-ui text-xs uppercase tracking-[0.18em] text-gold">{days}d</span>;
}

function GallerySection() {
  const [preview, setPreview] = useState<string | null>(null);
  return (
    <section id="gallery" className="section-pad bg-[#080808]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div data-reveal>
          <SectionHeading align="center" eyebrow="Gallery" title="Real photos from Rishta Cafe." />
        </div>
        <div className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3">
          {gallery.map((image, index) => (
            <button
              data-reveal
              key={`${image}-${index}`}
              onClick={() => setPreview(image)}
              className={cn("group relative mb-5 block w-full overflow-hidden rounded-[8px] border border-white/10", index % 3 === 1 ? "h-[31rem]" : "h-[23rem]")}
            >
              <Image src={image} alt="Rishta Cafe gallery" fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
              <span className="absolute inset-0 grid place-items-center bg-black/0 opacity-0 transition-all duration-500 group-hover:bg-black/45 group-hover:opacity-100">
                <span className="rounded-full border border-gold/60 px-5 py-3 font-ui text-xs uppercase tracking-[0.22em] text-gold">Preview</span>
              </span>
            </button>
          ))}
        </div>
      </div>
      <AnimatePresence>
        {preview ? (
          <motion.button className="fixed inset-0 z-[70] grid place-items-center bg-black/90 p-4" onClick={() => setPreview(null)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.span initial={{ scale: 0.94 }} animate={{ scale: 1 }} className="relative block h-[80vh] w-full max-w-5xl overflow-hidden rounded-[8px] border border-gold/30">
              <Image src={preview} alt="Gallery preview" fill sizes="90vw" className="object-cover" />
            </motion.span>
          </motion.button>
        ) : null}
      </AnimatePresence>
    </section>
  );
}

function ReservationSection() {
  const [confirmed, setConfirmed] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState("");

  const handleReservationSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const message = [
      "New table reservation request",
      `Name: ${String(formData.get("name") ?? "").trim() || "Not provided"}`,
      `Phone / Email: ${String(formData.get("contact") ?? "").trim() || "Not provided"}`,
      `Date: ${String(formData.get("date") ?? "").trim() || "Not provided"}`,
      `Time: ${String(formData.get("time") ?? "").trim() || "Not provided"}`,
      `Guests: ${String(formData.get("guests") ?? "").trim() || "Not provided"}`,
      `Seating: ${String(formData.get("seating") ?? "").trim() || "Not provided"}`,
      `Special requests: ${String(formData.get("requests") ?? "").trim() || "None"}`,
    ].join("\n");
    setWhatsappUrl(`${getWhatsappHref(site.whatsapp)}?text=${encodeURIComponent(message)}`);
    setConfirmed(true);
  };
  const site = useSiteSettings();

  return (
    <section id="reservation" className="section-pad relative bg-background">
      <div className="absolute inset-0 bg-[url('/rista/hero-cafe.jpeg')] bg-cover bg-fixed bg-center opacity-25" />
      <div className="absolute inset-0 bg-black/75" />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div data-reveal className="self-center">
          <SectionHeading eyebrow="Reservations" title="Book a table for meals, meetups, and celebrations." description="Tell us your preferred date, time, and guest count. The cafe team will confirm your table and any special notes." />
        </div>
        <motion.form
          data-reveal
          onSubmit={handleReservationSubmit}
          className="rounded-[8px] border border-white/10 bg-white/[0.075] p-5 shadow-glass backdrop-blur-2xl sm:p-8"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Input name="name" placeholder="Full name" required />
            <Input name="contact" type="text" inputMode="tel" placeholder="Phone / email" required />
            <Input name="date" type="date" required />
            <Select name="time" defaultValue="20:30">
              <option value="19:00">7:00 PM</option>
              <option value="20:30">8:30 PM</option>
              <option value="22:00">10:00 PM</option>
              <option value="23:30">11:30 PM</option>
            </Select>
            <Select name="guests" defaultValue="2">
              {[2, 3, 4, 5, 6, 8, 10].map((count) => <option key={count} value={count}>{count} guests</option>)}
            </Select>
            <Select name="seating" defaultValue="dining">
              <option value="dining">Main cafe seating</option>
              <option value="counter">Window side table</option>
              <option value="lounge">Group table</option>
            </Select>
          </div>
          <textarea name="requests" className="mt-4 min-h-28 w-full rounded-[8px] border border-white/10 bg-white/[0.055] p-5 text-sm text-white outline-none transition-all placeholder:text-muted/65 focus:border-gold/70" placeholder="Occasion, dietary notes, or table preference" />
          <Button className="mt-5 w-full" size="lg" type="submit">
            <CalendarCheck size={17} /> Request Reservation
          </Button>
          <AnimatePresence>
            {confirmed ? (
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mt-5 rounded-[8px] border border-gold/30 bg-gold/10 px-5 py-4 text-center text-sm text-gold">
                <p>Reservation details are ready. If backend is off, send them to the cafe on WhatsApp.</p>
                {whatsappUrl ? (
                  <Button asChild className="mt-4" variant="glass">
                    <Link href={whatsappUrl} target="_blank" rel="noreferrer">Send Booking on WhatsApp</Link>
                  </Button>
                ) : null}
              </motion.div>
            ) : null}
          </AnimatePresence>
        </motion.form>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const item = testimonials[active];
  return (
    <section className="section-pad bg-[#080808]">
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <div data-reveal>
          <SectionHeading align="center" eyebrow="Guest Notes" title="Warm, comfortable, and easy to come back to." />
        </div>
        <div data-reveal className="mt-12 rounded-[8px] border border-white/10 bg-card p-6 sm:p-10">
          <div className="mx-auto flex justify-center gap-1 text-gold">{Array.from({ length: 5 }).map((_, index) => <Star key={index} size={18} fill="currentColor" />)}</div>
          <AnimatePresence mode="wait">
            <motion.div key={item.name} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }}>
              <p className="mx-auto mt-8 max-w-3xl font-display text-3xl leading-tight text-white sm:text-5xl">“{item.quote}”</p>
              <div className="mt-8 flex items-center justify-center gap-4">
                <Image src={item.avatar} alt={item.name} width={56} height={56} className="rounded-full object-cover" />
                <div className="text-left">
                  <p className="font-ui text-sm uppercase tracking-[0.2em] text-white">{item.name}</p>
                  <p className="mt-1 text-sm text-muted">{item.role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="mt-8 flex justify-center gap-2">
            {testimonials.map((testimonial, index) => (
              <button key={testimonial.name} onClick={() => setActive(index)} className={cn("h-1.5 rounded-full transition-all", active === index ? "w-10 bg-gold" : "w-4 bg-white/20")} aria-label={`Show testimonial ${index + 1}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="section-pad bg-background">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div data-reveal className="relative min-h-[34rem] overflow-hidden rounded-[8px] border border-white/10">
          <Image src="/rista/interior-dining.jpeg" alt="Rishta Cafe interior" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        </div>
        <div data-reveal className="self-center">
          <SectionHeading eyebrow="Our Story" title="Designed for simple meals, good company, and a calm pause." />
          <p className="mt-8 text-lg leading-9 text-muted">
            Rishta Cafe is built around familiar comfort: wooden tables, soft lighting, fresh plates, and a room that works for family dinners, dates, and friends catching up.
          </p>
          <p className="mt-5 text-lg leading-9 text-muted">
            The cafe keeps the mood warm and easy, with handcrafted beverages, simple favorites, and corners that feel good for lingering.
          </p>
          <Button asChild className="mt-8" variant="glass">
            <Link href="/contact">Contact Cafe <ArrowUpRight size={16} /></Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const site = useSiteSettings();
  const publicContactCards = contactCards.map((card) => {
    if (card.label === "Visit") return { ...card, value: site.address };
    if (card.label === "Hours") return { ...card, value: site.hours };
    if (card.label === "Reservations") return { ...card, value: site.phone };
    return card;
  });

  return (
    <section id="contact" className="section-pad bg-[#080808]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div data-reveal className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <SectionHeading eyebrow="Contact" title="Visit for a quick bite, a full meal, or a relaxed table with friends." />
            <div className="mt-8 grid gap-4">
              {publicContactCards.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex gap-4 rounded-[8px] border border-white/10 bg-card p-5">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-gold/10 text-gold"><Icon size={18} /></span>
                  <div>
                    <p className="font-ui text-xs uppercase tracking-[0.24em] text-gold">{label}</p>
                    <p className="mt-2 text-white/85">{value}</p>
                  </div>
                </div>
              ))}
            </div>
            <Button asChild className="mt-6" size="lg">
              <Link href={getWhatsappHref(site.whatsapp)} target="_blank" rel="noreferrer"><MessageCircle size={17} /> WhatsApp Cafe</Link>
            </Button>
          </div>
          <div className="relative min-h-[32rem] overflow-hidden rounded-[8px] border border-white/10 bg-card">
            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(212,175,55,0.18),transparent_35%),linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:auto,54px_54px,54px_54px]" />
            <div className="absolute left-[18%] top-[28%] size-36 rounded-full border border-gold/30 bg-gold/10 blur-sm" />
            <div className="absolute bottom-[18%] right-[18%] size-44 rounded-full border border-white/10 bg-white/[0.04] blur-sm" />
            <div className="absolute inset-0 grid place-items-center p-8 text-center">
              <div>
                <MapPinned className="mx-auto text-gold" size={44} />
                <h3 className="mt-6 font-display text-5xl text-white">{site.name}</h3>
                <p className="mx-auto mt-4 max-w-sm leading-7 text-muted">{site.address}. Message us for table bookings and directions.</p>
              </div>
            </div>
            <Sparkles className="absolute right-8 top-8 text-gold/70" />
          </div>
        </div>
      </div>
    </section>
  );
}
