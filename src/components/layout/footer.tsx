"use client";

import { Facebook, Instagram, Music2, Send } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { siteConfig } from "@/constants/site";
import { useSiteSettings } from "@/hooks/use-site-settings";

const quickLinks = [
  { label: "Experience", href: "/about" },
  { label: "Menu", href: "/menu" },
  { label: "Events", href: "/events" },
  { label: "Reservations", href: "/reservations" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  const site = useSiteSettings();

  return (
    <footer className="border-t border-white/10 bg-black px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-4">
            <Image
              src={siteConfig.logo}
              alt="Rishta Cafe & Restro logo"
              width={72}
              height={72}
              className="size-16 rounded-full border border-gold/40 bg-black object-cover shadow-gold"
            />
            <p className="font-display text-4xl text-white">
              Rishta <span className="text-gold">Cafe</span>
            </p>
          </div>
          <p className="mt-4 max-w-md leading-7 text-muted">
            A cozy cafe shaped by warm interiors, fresh food, handcrafted beverages, and easy conversations.
          </p>
          <div className="mt-6 flex gap-3">
            {[
              { icon: Instagram, href: site.instagram },
              { icon: Facebook, href: site.facebook },
              { icon: Music2, href: site.twitter },
            ].map(({ icon: Icon, href }, index) => (
              <Link
                href={href}
                key={index}
                className="grid size-11 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-white transition-all hover:border-gold hover:text-gold"
              >
                <Icon size={18} />
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="font-ui text-xs uppercase tracking-[0.28em] text-gold">Quick Links</p>
          <div className="mt-5 grid gap-3 text-sm text-muted">
            {quickLinks.map((item) => (
              <Link className="transition-colors hover:text-gold" href={item.href} key={item.href}>
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="font-ui text-xs uppercase tracking-[0.28em] text-gold">Cafe Updates</p>
          <p className="mt-5 text-sm leading-7 text-muted">Receive fresh menu notes, offers, and celebration updates.</p>
          <form className="mt-5 flex gap-2">
            <Input type="text" inputMode="email" placeholder="Email address" aria-label="Email address" />
            <Button size="icon" aria-label="Subscribe">
              <Send size={16} />
            </Button>
          </form>
        </div>
      </div>
      <div className="mx-auto mt-10 flex max-w-7xl flex-col gap-3 border-t border-white/10 pt-6 text-xs uppercase tracking-[0.2em] text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>Copyright 2026 {site.name}</p>
        <p>Privacy - Terms - Reservations</p>
      </div>
    </footer>
  );
}
