"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  BadgePercent, BarChart3, Bell, CalendarCheck, Camera, ChefHat,
  FileText, GalleryHorizontalEnd, Home, LogOut, Megaphone,
  MessageSquareText, Menu, Palette, RadioTower, Search,
  ShieldCheck, Sparkles, Users, Video, X, Plus,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type React from "react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ToastProvider } from "@/components/ui/toast";

const navItems = [
  { label: "Command Center", icon: Home, href: "/admin" },
  { label: "CMS Builder", icon: Sparkles, href: "/admin/cms", count: "9" },
  { label: "Hero Manager", icon: Video, href: "/admin/hero" },
  { label: "Menu Studio", icon: ChefHat, href: "/admin/menu", count: "82" },
  { label: "Reservations", icon: CalendarCheck, href: "/admin/reservations", count: "18" },
  { label: "Events", icon: RadioTower, href: "/admin/events", count: "6" },
  { label: "Gallery", icon: GalleryHorizontalEnd, href: "/admin/gallery" },
  { label: "Offers", icon: BadgePercent, href: "/admin/offers" },
  { label: "Customers", icon: Users, href: "/admin/customers" },
  { label: "Analytics", icon: BarChart3, href: "/admin/analytics" },
  { label: "Testimonials", icon: MessageSquareText, href: "/admin/testimonials" },
  { label: "Media Library", icon: Camera, href: "/admin/media" },
  { label: "SEO Settings", icon: FileText, href: "/admin/seo" },
  { label: "Theme Control", icon: Palette, href: "/admin/theme" },
  { label: "Security", icon: ShieldCheck, href: "/admin/security" },
  { label: "Notifications", icon: Megaphone, href: "/admin/notifications" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();
  const [userName, setUserName] = useState("Aarav Mehta");
  const [userRole, setUserRole] = useState("SUPER_ADMIN");
  const [userInitials, setUserInitials] = useState("AM");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("admin_user");
      if (stored) {
        try {
          const u = JSON.parse(stored) as { name: string; role: string };
          setUserName(u.name);
          setUserRole(u.role);
          setUserInitials(u.name.split(" ").map((n: string) => n[0]).join("").slice(0, 2).toUpperCase());
        } catch { /* ignore */ }
      }
    }
  }, []);

  const logout = () => {
    localStorage.removeItem("admin_token");
    localStorage.removeItem("admin_user");
    localStorage.removeItem("admin_refresh");
    window.location.href = "/admin/login";
  };

  const activeLabel = navItems.find((n) => n.href === pathname)?.label ?? "Command Center";

  if (pathname === "/admin/login") {
    return <ToastProvider>{children}</ToastProvider>;
  }

  return (
    <ToastProvider>
      <div className="min-h-screen bg-[#050505] text-white">
        {/* Background gradient */}
        <div className="fixed inset-0 bg-[radial-gradient(circle_at_top_left,rgba(212,175,55,0.18),transparent_34rem),radial-gradient(circle_at_80%_10%,rgba(51,92,255,0.1),transparent_32rem)] pointer-events-none" />

        <div className="relative flex min-h-screen">
          {/* Sidebar overlay on mobile */}
          <AnimatePresence>
            {sidebarOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-40 bg-black/60 xl:hidden"
                onClick={() => setSidebarOpen(false)}
              />
            )}
          </AnimatePresence>

          {/* Sidebar */}
          <aside
            className={cn(
              "fixed inset-y-0 left-0 z-50 w-72 border-r border-white/10 bg-black/85 backdrop-blur-2xl transition-transform duration-500 xl:sticky xl:top-0 xl:h-screen xl:translate-x-0",
              sidebarOpen ? "translate-x-0" : "-translate-x-full",
            )}
          >
            <div className="flex h-full flex-col p-4">
              {/* Logo */}
              <div className="flex items-center justify-between rounded-lg border border-gold/20 bg-gold/10 p-4">
                <div>
                  <p className="font-display text-2xl">Rishta <span className="text-gold">Admin</span></p>
                  <p className="mt-0.5 text-[10px] uppercase tracking-[0.22em] text-muted">Luxury CMS Suite</p>
                </div>
                <button
                  className="grid size-9 place-items-center rounded-full border border-white/10 xl:hidden"
                  onClick={() => setSidebarOpen(false)}
                  aria-label="Close menu"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Nav */}
              <nav className="mt-4 flex-1 overflow-y-auto pr-1 space-y-0.5">
                {navItems.map(({ label, icon: Icon, href, count }) => {
                  const active = pathname === href;
                  return (
                    <Link
                      key={href}
                      href={href}
                      onClick={() => setSidebarOpen(false)}
                      className={cn(
                        "flex items-center justify-between rounded-lg px-3 py-2.5 text-left font-ui text-[11px] uppercase tracking-[0.14em] transition-all",
                        active
                          ? "bg-gold text-black shadow-gold"
                          : "text-white/60 hover:bg-white/[0.06] hover:text-white",
                      )}
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon size={15} />
                        {label}
                      </span>
                      {count && (
                        <span className={cn("rounded-full px-2 py-0.5 text-[10px]", active ? "bg-black/20" : "bg-white/10")}>
                          {count}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </nav>

              {/* User */}
              <div className="mt-4 rounded-lg border border-white/10 bg-white/[0.04] p-3">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-full bg-gold text-sm font-bold text-black">{userInitials}</span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-ui text-sm font-semibold">{userName}</p>
                    <p className="text-[10px] text-muted">{userRole}</p>
                  </div>
                  <button onClick={logout} className="grid size-8 place-items-center rounded-full border border-white/10 text-muted hover:text-red-400" aria-label="Logout">
                    <LogOut size={14} />
                  </button>
                </div>
              </div>
            </div>
          </aside>

          {/* Main content */}
          <div className="flex min-w-0 flex-1 flex-col">
            {/* Header */}
            <header className="sticky top-0 z-40 border-b border-white/10 bg-black/55 px-4 py-3 backdrop-blur-2xl sm:px-6">
              <div className="flex items-center justify-between gap-4">
                <div className="flex min-w-0 items-center gap-3">
                  <button
                    className="grid size-10 place-items-center rounded-full border border-white/10 xl:hidden"
                    onClick={() => setSidebarOpen(true)}
                    aria-label="Open menu"
                  >
                    <Menu size={17} />
                  </button>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.28em] text-gold">Enterprise Control Room</p>
                    <h1 className="truncate font-display text-2xl sm:text-3xl">{activeLabel}</h1>
                  </div>
                </div>
                <div className="hidden min-w-[20rem] items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 lg:flex">
                  <Search size={14} className="text-muted" />
                  <input
                    className="w-full bg-transparent text-sm outline-none placeholder:text-muted/60"
                    placeholder="Search anything..."
                  />
                </div>
                <div className="flex items-center gap-2">
                  <button className="grid size-10 place-items-center rounded-full border border-white/10 bg-white/[0.05]" aria-label="Notifications">
                    <Bell size={16} />
                  </button>
                  <Button size="default" className="hidden sm:inline-flex">
                    <Plus size={14} /> Create
                  </Button>
                </div>
              </div>
            </header>

            {/* Page content */}
            <main className="flex-1 p-4 sm:p-6 lg:p-8">
              {children}
            </main>
          </div>
        </div>
      </div>
    </ToastProvider>
  );
}
