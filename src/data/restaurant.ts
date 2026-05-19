import type { LucideIcon } from "lucide-react";
import { CalendarDays, Clock, Coffee, MapPin, Music2, Star, Users } from "lucide-react";

export type Experience = {
  title: string;
  eyebrow: string;
  description: string;
  image: string;
};

export type MenuItem = {
  name: string;
  price: string;
};

export type MenuSection = {
  title: string;
  columns?: string[];
  items: MenuItem[];
};

export type Event = {
  title: string;
  date: string;
  time: string;
  description: string;
  image: string;
  accent: string;
};

export type ContactCard = {
  icon: LucideIcon;
  label: string;
  value: string;
};

export const experiences: Experience[] = [
  {
    eyebrow: "Cafe Seating",
    title: "Warm wooden tables, green corners, and a relaxed dining mood.",
    description: "A cozy cafe room for easy meals, birthday plans, long conversations, and casual meetups.",
    image: "/rista/interior-table.jpeg",
  },
  {
    eyebrow: "Dining Hall",
    title: "Bright, welcoming interiors made for friends and family.",
    description: "Comfortable seating, soft daylight, festive details, and an easy-going atmosphere from lunch to evening.",
    image: "/rista/interior-dining.jpeg",
  },
  {
    eyebrow: "Cafe Mood",
    title: "Good food, good mood, and a table that feels familiar.",
    description: "A calm corner for fresh bites, handcrafted beverages, and moments that do not need to be rushed.",
    image: "/rista/hero-cafe.jpeg",
  },
];

export const menuPoster = "/rista/menu.jpeg";

export const menuSections: MenuSection[] = [
  {
    title: "Rock & Rolls",
    items: [
      { name: "Paneer Chaap Roll", price: "365" },
      { name: "Paneer Tikka Roll", price: "365" },
      { name: "Mushroom Tikka Roll", price: "389" },
      { name: "Bunty Bubli Roll", price: "265" },
      { name: "Lovely Chaap Roll", price: "265" },
      { name: "Barra Chaap Roll", price: "290" },
      { name: "Kali Mirch Chaap Roll", price: "265" },
      { name: "Kali Mirch Paneer Roll", price: "265" },
    ],
  },
  {
    title: "Bhatti Ka Nazara",
    items: [
      { name: "Afgani Chaap", price: "340" },
      { name: "Malai Chaap", price: "340" },
      { name: "Masala Chaap", price: "213" },
      { name: "Haryali Chaap", price: "213" },
      { name: "Mushroom Tikka", price: "300" },
      { name: "Barra Chaap", price: "265" },
      { name: "Kali Mirch Chaap", price: "265" },
      { name: "Kali Mirch Paneer", price: "315" },
    ],
  },
  {
    title: "KFC Chaap",
    items: [
      { name: "KFC Chaap Malai", price: "340" },
      { name: "KFC Chaap Dry", price: "290" },
    ],
  },
  {
    title: "Pasta",
    items: [
      { name: "Alfredo White Sauce Pasta", price: "265" },
      { name: "Arabian Pasta Red Sauce", price: "290" },
      { name: "Maggie Masala", price: "115" },
      { name: "Macroni", price: "125" },
    ],
  },
  {
    title: "Noodles",
    columns: ["Half", "Full"],
    items: [
      { name: "Veg Noodles", price: "125 / 240" },
      { name: "Veg Chilli Garlic Noodles", price: "140 / 250" },
      { name: "Hongkong Noodles", price: "165 / 300" },
      { name: "Mix Noodles", price: "140 / 250" },
      { name: "Schezwan Noodles", price: "150 / 250" },
      { name: "Our Special Noodles", price: "165 / 250" },
    ],
  },
  {
    title: "Burger",
    items: [
      { name: "French Fries", price: "190" },
      { name: "Veg Burger", price: "65" },
      { name: "Butter Veg Burger", price: "75" },
      { name: "Cheese Burger", price: "85" },
      { name: "Butter Cheese Burger", price: "95" },
      { name: "Paneer Burger", price: "70" },
      { name: "Butter Paneer Burger", price: "90" },
      { name: "Veg Nuggets", price: "215" },
    ],
  },
  {
    title: "Daal",
    items: [
      { name: "Daal Fry", price: "200" },
      { name: "Daal Handi", price: "215" },
      { name: "Daal Makhani", price: "265" },
      { name: "Punjabi Daal Tadka", price: "215" },
      { name: "Daal Bukhara", price: "240" },
      { name: "Moong Daal", price: "240" },
    ],
  },
  {
    title: "South Indian",
    items: [
      { name: "Plain Dosa", price: "115" },
      { name: "Masala Dosa", price: "150" },
      { name: "Plain Rawa Dosa", price: "125" },
      { name: "Rawa Masala Dosa", price: "150" },
      { name: "Paneer Dosa", price: "190" },
      { name: "Butter Masala Dosa", price: "175" },
      { name: "Uttapam", price: "115" },
      { name: "Idli Sambhar 2 Pcs", price: "90" },
    ],
  },
  {
    title: "Bread Basket",
    items: [
      { name: "Tawa Roti", price: "20" },
      { name: "Butter Tawa Roti", price: "25" },
      { name: "Tandoori Roti", price: "32" },
      { name: "Butter Tandoori Roti", price: "40" },
      { name: "Naan", price: "85" },
      { name: "Butter Naan", price: "90" },
      { name: "Cheese/Garlic Naan", price: "85" },
      { name: "Stuffed Naan", price: "125" },
      { name: "Paneer Stuffed Naan", price: "140" },
      { name: "Aloo Kulcha", price: "75" },
      { name: "Paneer Kulcha", price: "100" },
      { name: "Missi Roti", price: "50" },
      { name: "Aloo Paratha", price: "75" },
      { name: "Paneer Paratha", price: "100" },
      { name: "Laccha Parantha", price: "70" },
    ],
  },
];

export const events: Event[] = [
  {
    title: "Family Dinner Evening",
    date: "2026-06-05T20:00:00+05:30",
    time: "Fri, 8 PM",
    description: "A relaxed dinner slot for families, fresh snacks, and easy table service.",
    image: "/rista/interior-dining.jpeg",
    accent: "Warm seating",
  },
  {
    title: "Friends Meetup Table",
    date: "2026-06-12T19:30:00+05:30",
    time: "Fri, 7:30 PM",
    description: "Reserve a cozy corner for rolls, noodles, beverages, and long conversations.",
    image: "/rista/interior-table.jpeg",
    accent: "Group tables",
  },
  {
    title: "Birthday Cafe Setup",
    date: "2026-06-20T18:30:00+05:30",
    time: "Sat, 6:30 PM",
    description: "Simple celebration support with seating, fresh food, and friendly service.",
    image: "/rista/hero-cafe.jpeg",
    accent: "Celebrations",
  },
];

export const gallery = [
  "/rista/interior-table.jpeg",
  "/rista/interior-dining.jpeg",
  "/rista/interior-table.jpeg",
  "/rista/interior-dining.jpeg",
  "/rista/interior-table.jpeg",
  "/rista/interior-dining.jpeg",
];

export const testimonials = [
  {
    name: "Rhea Kapoor",
    role: "Creative Director",
    quote: "The room has that rare hush where every detail feels expensive, warm, and completely alive.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80",
  },
  {
    name: "Arjun Mehta",
    role: "Founder, Studio AM",
    quote: "Dinner drifted into midnight without ever losing pace. Service, sound, and food were immaculate.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
  },
  {
    name: "Maya Singh",
    role: "Hospitality Editor",
    quote: "A polished, cinematic dining experience that understands restraint. The lounge is exceptional.",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
  },
];

export const contactCards: ContactCard[] = [
  { icon: MapPin, label: "Visit", value: "Rishta Cafe, India" },
  { icon: Clock, label: "Hours", value: "Open daily for lunch, snacks, and dinner" },
  { icon: CalendarDays, label: "Reservations", value: "+91 98765 43210" },
  { icon: Music2, label: "Events", value: "Private dining and late-night programming" },
];

export const stats = [
  { icon: Star, label: "Menu favorites", value: "60+" },
  { icon: Coffee, label: "Fresh beverages", value: "Daily" },
  { icon: Users, label: "Comfortable seating", value: "Family" },
];
