import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Coffee, Star, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { experiences, stats } from "@/data/restaurant";

export const metadata: Metadata = {
  title: "About - Rishta Cafe | Our Story",
  description: "Learn about Rishta Cafe - a cozy place for fresh food, handcrafted beverages, and warm ambience.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background pt-28 pb-24">
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(212,175,55,0.07),transparent_40rem)] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link href="/" className="mb-8 inline-flex items-center gap-2 text-sm text-muted hover:text-gold transition-colors">
          <ArrowLeft size={16} /> Back to Home
        </Link>

        {/* Hero */}
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center mb-20">
          <div>
            <SectionHeading
              eyebrow="Our Story"
              title="Designed for simple meals, good company, and a calm pause."
            />
            <p className="mt-8 text-lg leading-9 text-muted">
              Rishta Cafe is built around familiar comfort: wooden tables, soft lighting, fresh plates, and a room that works for family dinners, dates, and friends catching up.
            </p>
            <p className="mt-5 text-lg leading-9 text-muted">
              The cafe keeps the mood warm and easy, with handcrafted beverages, simple favorites, and corners that feel good for lingering. Every dish is made fresh, every visit feels personal.
            </p>
            <div className="mt-8 flex gap-3">
              <Button asChild size="lg"><Link href="/reservations">Reserve a Table</Link></Button>
              <Button asChild size="lg" variant="glass"><Link href="/menu">View Menu <ArrowUpRight size={16} /></Link></Button>
            </div>
          </div>
          <div className="relative h-[28rem] overflow-hidden rounded-[8px] border border-white/10">
            <Image src="/rista/interior-dining.jpeg" alt="Rishta Cafe interior" fill sizes="50vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          </div>
        </div>

        {/* Stats */}
        <div className="mb-20 grid gap-5 sm:grid-cols-3">
          {stats.map(({ icon: Icon, label, value }) => (
            <div key={label} className="rounded-[8px] border border-white/10 bg-white/[0.04] p-8 text-center">
              <Icon className="mx-auto mb-4 text-gold" size={28} />
              <p className="font-display text-5xl text-white">{value}</p>
              <p className="mt-2 text-sm leading-6 text-muted">{label}</p>
            </div>
          ))}
        </div>

        {/* Experience Cards */}
        <div className="mb-20">
          <SectionHeading eyebrow="The Space" title="Every corner made for comfort." align="center" />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {experiences.map((exp, i) => (
              <article key={exp.title} className={`group relative min-h-[28rem] overflow-hidden rounded-[8px] border border-white/10 ${i === 1 ? "lg:mt-10" : ""}`}>
                <Image src={exp.image} alt={exp.title} fill sizes="33vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="font-ui text-xs uppercase tracking-[0.3em] text-gold">{exp.eyebrow}</p>
                  <h3 className="mt-3 font-display text-2xl leading-tight text-white">{exp.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted">{exp.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Values */}
        <div className="rounded-[8px] border border-gold/20 bg-gold/5 p-10">
          <SectionHeading eyebrow="Our Values" title="What makes Rishta Cafe special." align="center" />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Star, title: "Fresh Every Day", desc: "All dishes prepared fresh daily with quality ingredients" },
              { icon: Users, title: "Warm Hospitality", desc: "Every guest is treated like family from the moment they arrive" },
              { icon: Coffee, title: "Handcrafted Drinks", desc: "Beverages made with care, from chai to specialty coffees" },
              { icon: ArrowUpRight, title: "Memorable Moments", desc: "Creating experiences worth coming back for, every time" },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="text-center">
                <div className="mx-auto mb-4 grid size-14 place-items-center rounded-full bg-gold/10">
                  <Icon size={22} className="text-gold" />
                </div>
                <h3 className="font-ui text-sm font-semibold uppercase tracking-[0.18em] text-white">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}

