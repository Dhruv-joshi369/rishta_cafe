export const siteConfig = {
  name: "Rishta Cafe",
  title: "Rishta Cafe | Good Food, Great Mood",
  description:
    "A cozy cafe for fresh food, handcrafted beverages, warm ambience, and relaxed everyday dining.",
  url: "https://rishta-cafe.example",
  phone: "+91 98765 43210",
  whatsapp: "+91 98765 43210",
  email: "hello@rishtacafe.com",
  address: "Rishta Cafe, India",
  logo: "/rista/logo.jpeg",
  mapsUrl: "https://maps.google.com",
  hours: "Open daily for lunch, snacks, and dinner",
  instagram: "#",
  facebook: "#",
  twitter: "#",
};

export type SiteConfig = typeof siteConfig;

export function getWhatsappHref(value: string) {
  if (value.startsWith("http")) return value;
  const digits = value.replace(/\D/g, "");
  return digits ? `https://wa.me/${digits}` : "#";
}
