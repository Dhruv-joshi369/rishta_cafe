"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { SectionHeading } from "@/components/ui/section-heading";

const ALL_IMAGES = [
  { src: "/rista/interior-table.jpeg", caption: "Table setting", category: "Interior" },
  { src: "/rista/interior-dining.jpeg", caption: "Dining room", category: "Interior" },
  { src: "/rista/hero-cafe.jpeg", caption: "Cafe collage", category: "Interior" },
  { src: "/rista/menu.jpeg", caption: "Full menu poster", category: "Menu" },
  { src: "/rista/interior-table.jpeg", caption: "Cozy corner", category: "Interior" },
  { src: "/rista/interior-dining.jpeg", caption: "Group seating", category: "Interior" },
];

const CATEGORIES = ["All", "Interior", "Menu"];

export default function GalleryPage() {
  const [preview, setPreview] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = activeCategory === "All" ? ALL_IMAGES : ALL_IMAGES.filter((img) => img.category === activeCategory);

  return (
    <main className="min-h-screen bg-background pt-28 pb-24">
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.06),transparent_40rem)] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link href="/" className="mb-8 inline-flex items-center gap-2 text-sm text-muted hover:text-gold transition-colors">
          <ArrowLeft size={16} /> Back to Home
        </Link>

        <div className="mb-10">
          <SectionHeading
            align="center"
            eyebrow="Gallery"
            title="Real photos from Rishta Cafe."
            description="A glimpse into our warm interiors, signature dishes, and memorable moments."
          />
        </div>

        {/* Category Filter */}
        <div className="mb-8 flex flex-wrap justify-center gap-3">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full border px-5 py-2 font-ui text-xs uppercase tracking-[0.2em] transition-all ${
                activeCategory === cat
                  ? "border-gold/40 bg-gold/10 text-gold"
                  : "border-white/10 text-muted hover:border-white/30 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
          {filtered.map((image, index) => (
            <motion.button
              key={`${image.src}-${index}`}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => setPreview(image.src)}
              className={`group relative mb-5 block w-full overflow-hidden rounded-[8px] border border-white/10 ${
                index % 3 === 1 ? "h-[31rem]" : "h-[23rem]"
              }`}
            >
              <Image
                src={image.src}
                alt={image.caption}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <p className="text-sm font-medium text-white">{image.caption}</p>
                <p className="mt-0.5 text-xs text-gold">{image.category}</p>
              </div>
              <span className="absolute inset-0 grid place-items-center opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <span className="rounded-full border border-gold/60 px-5 py-3 font-ui text-xs uppercase tracking-[0.22em] text-gold backdrop-blur-sm">
                  Preview
                </span>
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {preview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/95 p-4"
            onClick={() => setPreview(null)}
          >
            <button
              className="absolute right-6 top-6 grid size-11 place-items-center rounded-full border border-white/20 bg-white/10 text-white hover:bg-white/20"
              onClick={() => setPreview(null)}
              aria-label="Close preview"
            >
              <X size={20} />
            </button>
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              className="relative h-[80vh] w-full max-w-5xl overflow-hidden rounded-[8px] border border-gold/20"
              onClick={(e) => e.stopPropagation()}
            >
              <Image src={preview} alt="Gallery preview" fill sizes="90vw" className="object-contain" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
