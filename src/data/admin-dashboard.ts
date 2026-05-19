import {
  BadgePercent,
  BarChart3,
  CalendarCheck,
  Camera,
  ChefHat,
  FileText,
  GalleryHorizontalEnd,
  Home,
  Megaphone,
  MessageSquareText,
  Palette,
  RadioTower,
  ShieldCheck,
  Sparkles,
  Users,
  Video,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type AdminRole = "SUPER_ADMIN" | "ADMIN" | "MANAGER" | "CONTENT_EDITOR";
export type ReservationStatus = "Pending" | "Confirmed" | "Rejected" | "Completed" | "Cancelled";

export type NavItem = {
  label: string;
  icon: LucideIcon;
  count?: string;
};

export const adminUser = {
  name: "Aarav Mehta",
  role: "SUPER_ADMIN" as AdminRole,
  location: "Rishta Cafe HQ",
  initials: "AM",
};

export const adminNavigation: NavItem[] = [
  { label: "Command Center", icon: Home },
  { label: "CMS Builder", icon: Sparkles, count: "9" },
  { label: "Hero Manager", icon: Video },
  { label: "Menu Studio", icon: ChefHat, count: "82" },
  { label: "Reservations", icon: CalendarCheck, count: "18" },
  { label: "Events", icon: RadioTower, count: "6" },
  { label: "Gallery", icon: GalleryHorizontalEnd },
  { label: "Offers", icon: BadgePercent },
  { label: "Customers", icon: Users },
  { label: "Analytics", icon: BarChart3 },
  { label: "Testimonials", icon: MessageSquareText },
  { label: "Media Library", icon: Camera },
  { label: "SEO Settings", icon: FileText },
  { label: "Theme Control", icon: Palette },
  { label: "Security", icon: ShieldCheck },
  { label: "Notifications", icon: Megaphone },
];

export const kpis = [
  { label: "Today Revenue", value: "Rs. 2.84L", delta: "+18.4%", tone: "gold" },
  { label: "Reservations", value: "146", delta: "+22 live", tone: "emerald" },
  { label: "Website Visitors", value: "18.7K", delta: "+9.8%", tone: "blue" },
  { label: "Conversion Rate", value: "12.6%", delta: "+2.1%", tone: "violet" },
];

export const analyticsSeries = [
  { day: "Mon", revenue: 135, reservations: 54, visitors: 820 },
  { day: "Tue", revenue: 182, reservations: 69, visitors: 1180 },
  { day: "Wed", revenue: 164, reservations: 61, visitors: 980 },
  { day: "Thu", revenue: 238, reservations: 88, visitors: 1540 },
  { day: "Fri", revenue: 312, reservations: 126, visitors: 2110 },
  { day: "Sat", revenue: 420, reservations: 156, visitors: 2940 },
  { day: "Sun", revenue: 356, reservations: 132, visitors: 2470 },
];

export const websiteSections = [
  { title: "Hero Section", status: "Published", order: 1, owner: "Content", updated: "2 min ago", control: "Video, title, CTA, schedule" },
  { title: "Featured Dishes", status: "Published", order: 2, owner: "Kitchen", updated: "18 min ago", control: "Cards, prices, badges" },
  { title: "Events Section", status: "Scheduled", order: 3, owner: "Manager", updated: "1 hour ago", control: "Posters, countdowns, tickets" },
  { title: "Gallery", status: "Published", order: 4, owner: "Content", updated: "Today", control: "Drag sort, captions, tags" },
  { title: "Testimonials", status: "Review", order: 5, owner: "Admin", updated: "Yesterday", control: "Moderation, ratings" },
  { title: "Reservation CTA", status: "Published", order: 6, owner: "Manager", updated: "Yesterday", control: "Copy, slots, WhatsApp" },
];

export const reservations = [
  { guest: "Kiara Sharma", time: "8:30 PM", guests: 4, table: "Salon 04", status: "Confirmed" as ReservationStatus, spend: "Rs. 18,500" },
  { guest: "Arjun Malhotra", time: "9:00 PM", guests: 2, table: "Window 02", status: "Pending" as ReservationStatus, spend: "Rs. 9,200" },
  { guest: "Neha Kapoor", time: "10:15 PM", guests: 8, table: "Lounge 01", status: "Confirmed" as ReservationStatus, spend: "Rs. 42,000" },
  { guest: "Rohan Sethi", time: "7:45 PM", guests: 3, table: "Dining 07", status: "Completed" as ReservationStatus, spend: "Rs. 13,800" },
  { guest: "Maya Gill", time: "11:00 PM", guests: 6, table: "VIP 02", status: "Pending" as ReservationStatus, spend: "Rs. 31,000" },
];

export const menuItems = [
  { name: "Paneer Tikka Roll", category: "Rock & Rolls", price: "Rs. 365", badges: ["Featured", "Veg"], available: true },
  { name: "Kali Mirch Paneer", category: "Bhatti Ka Nazara", price: "Rs. 315", badges: ["Chef Special"], available: true },
  { name: "Hongkong Noodles", category: "Noodles", price: "Rs. 165 / 300", badges: ["Trending"], available: true },
  { name: "Daal Makhani", category: "Daal", price: "Rs. 265", badges: ["Bestseller"], available: true },
  { name: "Paneer Dosa", category: "South Indian", price: "Rs. 190", badges: ["Seasonal"], available: false },
];

export const activityLog = [
  "SUPER_ADMIN changed hero video schedule",
  "MANAGER approved 7 reservation requests",
  "CONTENT_EDITOR reordered gallery assets",
  "ADMIN published Friday DJ event",
  "SYSTEM optimized 24 Cloudinary assets",
];

export const permissionsMatrix = [
  { module: "CMS Builder", superAdmin: true, admin: true, manager: true, editor: true },
  { module: "Reservations", superAdmin: true, admin: true, manager: true, editor: false },
  { module: "Analytics", superAdmin: true, admin: true, manager: true, editor: false },
  { module: "Security", superAdmin: true, admin: false, manager: false, editor: false },
  { module: "SEO Settings", superAdmin: true, admin: true, manager: false, editor: true },
];
