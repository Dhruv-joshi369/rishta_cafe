import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { menuSections, menuPoster } from "@/data/restaurant";
import { getWhatsappHref, siteConfig } from "@/constants/site";

export const metadata: Metadata = {
  title: "Menu — Rishta Cafe | Authentic Indian Cuisine",
  description: "Explore our full menu featuring rolls, chaap, noodles, daal, dosa, breads and more with clear prices.",
};

export default function MenuPage() {
  return (
    <main className="min-h-screen bg-background pt-28 pb-24">
      {/* Background */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.08),transparent_40rem)] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Back */}
        <Link href="/" className="mb-8 inline-flex items-center gap-2 text-sm text-muted hover:text-gold transition-colors">
          <ArrowLeft size={16} /> Back to Home
        </Link>

        {/* Header */}
        <div className="grid gap-8 lg:grid-cols-[1fr_18rem] lg:items-end mb-14">
          <SectionHeading
            eyebrow="Full Menu"
            title="Rishta Cafe & Restro favorites with clear prices."
            description="Fresh rolls, chaap, noodles, burgers, daal, dosa, and breads. Everything made fresh daily."
          />
          <a href={menuPoster} target="_blank" rel="noreferrer"
            className="group overflow-hidden rounded-[8px] border border-gold/30 bg-gradient-to-br from-gold/15 via-white/[0.055] to-white/[0.02] p-3 shadow-gold">
            <span className="relative block aspect-[4/5] overflow-hidden rounded-[8px] bg-black/70">
              <Image src={menuPoster} alt="Rishta Cafe full menu poster" fill sizes="18rem" className="object-contain p-2 transition-transform duration-700 group-hover:scale-[1.02]" />
            </span>
            <span className="mt-4 flex items-center justify-between gap-4 px-1 pb-1 font-ui text-xs font-semibold uppercase tracking-[0.18em] text-gold">
              View Full Menu Poster →
            </span>
          </a>
        </div>

        {/* Menu Grid */}
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {menuSections.map((section) => (
            <article key={section.title} className="rounded-[8px] border border-white/10 bg-[linear-gradient(145deg,rgba(255,255,255,0.075),rgba(255,255,255,0.025))] p-6 shadow-glass">
              <div className="mb-5 flex items-end justify-between gap-4 border-b border-gold/30 pb-4">
                <h3 className="font-ui text-sm font-semibold uppercase tracking-[0.22em] text-gold">{section.title}</h3>
                <p className="shrink-0 font-ui text-xs uppercase tracking-[0.18em] text-white/55">
                  {section.columns ? section.columns.join(" / ") : "Price"}
                </p>
              </div>
              <div className="grid gap-3">
                {section.items.map((item) => (
                  <div key={item.name} className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4 text-base leading-7">
                    <span className="min-w-0 text-white/86">{item.name}</span>
                    <span className="whitespace-nowrap font-ui text-sm font-semibold text-white">Rs. {item.price}</span>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 rounded-[8px] border border-gold/20 bg-gold/5 p-8 text-center">
          <h2 className="font-display text-4xl">Ready to order?</h2>
          <p className="mt-3 text-muted">Reserve a table and enjoy fresh food in our warm cafe setting.</p>
          <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Button asChild size="lg"><Link href="/reservations">Reserve a Table</Link></Button>
            <Button asChild size="lg" variant="glass"><Link href={getWhatsappHref(siteConfig.whatsapp)}>WhatsApp Us</Link></Button>
          </div>
        </div>
      </div>
    </main>
  );
}
