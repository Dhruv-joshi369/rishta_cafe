import type { Metadata } from "next";
import { Inter, Playfair_Display, Poppins } from "next/font/google";
import type { ReactNode } from "react";
import { siteConfig } from "@/constants/site";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: siteConfig.title,
  description: siteConfig.description,
  keywords: ["Rishta Cafe", "cafe", "restaurant", "fresh food", "handcrafted beverages"],
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    type: "website",
    url: siteConfig.url,
    images: [
      {
        url: "/rista/hero-cafe.jpeg",
        width: 1200,
        height: 630,
        alt: "Rishta Cafe interior",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: siteConfig.name,
    description: siteConfig.description,
    address: siteConfig.address,
    telephone: siteConfig.phone,
    servesCuisine: ["Cafe", "Snacks", "Beverages"],
    priceRange: "Rs.",
    openingHours: "Mo-Su 11:00-23:00",
    url: siteConfig.url,
  };

  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${playfair.variable} ${inter.variable} ${poppins.variable} bg-background font-body text-white antialiased`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        {children}
      </body>
    </html>
  );
}
