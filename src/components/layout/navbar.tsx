"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/constants/site";
import { useSiteSettings } from "@/hooks/use-site-settings";
import { cn } from "@/lib/utils";

const links = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "Events", href: "/events" },
  { label: "Gallery", href: "/gallery" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const site = useSiteSettings();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed left-0 right-0 top-0 z-50 transition-all duration-500",
        scrolled ? "border-b border-white/10 bg-black/55 shadow-glass backdrop-blur-2xl" : "bg-transparent",
      )}
    >
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label="Rishta Cafe home">
          <Image
            src={siteConfig.logo}
            alt="Rishta Cafe & Restro logo"
            width={56}
            height={56}
            priority
            className="size-12 rounded-full border border-gold/40 bg-black object-cover shadow-gold sm:size-14"
          />
          <span className="hidden font-display text-2xl text-white sm:block sm:text-3xl">
            Rishta <span className="text-gold">Cafe</span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {links.map((link) => {
            const active = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href.split("#")[0]));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "nav-link font-ui text-xs font-medium uppercase tracking-[0.26em] transition-colors",
                  active ? "text-gold" : "text-white/75 hover:text-gold",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <Button asChild size="default">
            <Link href="/reservations">Reserve</Link>
          </Button>
        </div>

        <button
          className="grid size-11 place-items-center rounded-full border border-white/15 bg-white/[0.06] text-white lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle navigation"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            className="border-y border-white/10 bg-black/90 px-4 py-6 backdrop-blur-2xl lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-4">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-full border border-white/10 px-5 py-4 font-ui text-sm uppercase tracking-[0.24em] text-white/80"
                >
                  {link.label}
                </Link>
              ))}
              <Button asChild size="lg">
                <Link href="/reservations" onClick={() => setOpen(false)}>Reserve Table</Link>
              </Button>
              <p className="text-center text-sm text-muted">{site.phone}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
