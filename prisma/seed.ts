/**
 * prisma/seed.ts
 * Run with: npx ts-node prisma/seed.ts
 * Or add to package.json: "prisma": { "seed": "ts-node prisma/seed.ts" }
 *
 * Seeds the database with:
 * - Default SUPER_ADMIN user
 * - Website sections (homepage builder)
 * - Menu categories + items
 * - Gallery items (pointing to /public/rista/ images)
 * - SEO settings
 * - Site settings
 */

import { PrismaClient } from "@prisma/client";
import * as bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // ─── 1. SUPER ADMIN USER ──────────────────────────────────────────────────
  const passwordHash = await bcrypt.hash("admin123", 12);

  const admin = await prisma.user.upsert({
    where: { email: "admin@rishtacafe.com" },
    update: {},
    create: {
      name: "Aarav Mehta",
      email: "admin@rishtacafe.com",
      passwordHash,
      role: "SUPER_ADMIN",
      isActive: true,
    },
  });
  console.log("✅ Admin user:", admin.email);

  // ─── 2. MEDIA ASSETS (local /public/rista/ images) ────────────────────────
  // These use local paths. Once you upload to Cloudinary, update secureUrl
  // to the Cloudinary URL (res.cloudinary.com/...) and set cloudinaryId.
  const mediaAssets = await Promise.all([
    prisma.mediaAsset.upsert({
      where: { cloudinaryId: "local/hero-cafe" },
      update: {},
      create: {
        type: "IMAGE",
        title: "hero-cafe.jpeg",
        folder: "Hero",
        cloudinaryId: "local/hero-cafe",
        secureUrl: "/rista/hero-cafe.jpeg",   // ← replace with Cloudinary URL after upload
        tags: ["hero", "main", "banner"],
        isFeatured: true,
      },
    }),
    prisma.mediaAsset.upsert({
      where: { cloudinaryId: "local/interior-dining" },
      update: {},
      create: {
        type: "IMAGE",
        title: "interior-dining.jpeg",
        folder: "Gallery",
        cloudinaryId: "local/interior-dining",
        secureUrl: "/rista/interior-dining.jpeg",
        tags: ["interior", "dining", "ambiance"],
      },
    }),
    prisma.mediaAsset.upsert({
      where: { cloudinaryId: "local/interior-table" },
      update: {},
      create: {
        type: "IMAGE",
        title: "interior-table.jpeg",
        folder: "Gallery",
        cloudinaryId: "local/interior-table",
        secureUrl: "/rista/interior-table.jpeg",
        tags: ["interior", "table", "decor"],
      },
    }),
    prisma.mediaAsset.upsert({
      where: { cloudinaryId: "local/menu" },
      update: {},
      create: {
        type: "IMAGE",
        title: "menu.jpeg",
        folder: "Menu",
        cloudinaryId: "local/menu",
        secureUrl: "/rista/menu.jpeg",
        tags: ["food", "menu", "dishes"],
      },
    }),
    prisma.mediaAsset.upsert({
      where: { cloudinaryId: "local/offers" },
      update: {},
      create: {
        type: "IMAGE",
        title: "offers.jpeg",
        folder: "Promotions",
        cloudinaryId: "local/offers",
        secureUrl: "/rista/offers.jpeg",
        tags: ["offers", "promotions"],
      },
    }),
  ]);
  console.log("✅ Media assets:", mediaAssets.length);

  // ─── 3. WEBSITE SECTIONS (CMS Homepage Builder) ───────────────────────────
  const sections = [
    { key: "hero",         title: "Hero Section",     subtitle: "Main banner with video background",    type: "hero",         order: 1, status: "PUBLISHED" as const },
    { key: "featured",     title: "Featured Dishes",  subtitle: "Showcase top menu items",              type: "menu-grid",    order: 2, status: "PUBLISHED" as const },
    { key: "events",       title: "Events Section",   subtitle: "Upcoming events and performances",     type: "events",       order: 3, status: "PUBLISHED" as const },
    { key: "gallery",      title: "Gallery",          subtitle: "Photo and video gallery",              type: "gallery",      order: 4, status: "PUBLISHED" as const },
    { key: "about",        title: "About Section",    subtitle: "Restaurant story and values",          type: "about",        order: 5, status: "PUBLISHED" as const },
    { key: "testimonials", title: "Testimonials",     subtitle: "Customer reviews and ratings",         type: "testimonials", order: 6, status: "PUBLISHED" as const },
    { key: "offers",       title: "Offers Section",   subtitle: "Current promotions and deals",         type: "offers",       order: 7, status: "PUBLISHED" as const },
    { key: "reservation",  title: "Reservation CTA",  subtitle: "Book a table call-to-action",          type: "cta",          order: 8, status: "PUBLISHED" as const },
    { key: "instagram",    title: "Instagram Feed",   subtitle: "Live Instagram integration",           type: "instagram",    order: 9, status: "DRAFT"     as const, enabled: false },
  ];

  for (const section of sections) {
    await prisma.websiteSection.upsert({
      where: { key: section.key },
      update: {},
      create: {
        key: section.key,
        title: section.title,
        subtitle: section.subtitle,
        type: section.type,
        order: section.order,
        status: section.status,
        enabled: section.enabled ?? true,
        settings: {},
        content: {},
      },
    });
  }
  console.log("✅ Website sections:", sections.length);

  // ─── 4. MENU CATEGORIES ───────────────────────────────────────────────────
  const categories = [
    { name: "Rock & Rolls",      slug: "rock-rolls",      order: 1 },
    { name: "Bhatti Ka Nazara",  slug: "bhatti-ka-nazara",order: 2 },
    { name: "Noodles",           slug: "noodles",          order: 3 },
    { name: "Daal",              slug: "daal",             order: 4 },
    { name: "South Indian",      slug: "south-indian",     order: 5 },
    { name: "Starters",          slug: "starters",         order: 6 },
    { name: "Main Course",       slug: "main-course",      order: 7 },
    { name: "Beverages",         slug: "beverages",        order: 8 },
    { name: "Desserts",          slug: "desserts",         order: 9 },
  ];

  const createdCategories: Record<string, string> = {};
  for (const cat of categories) {
    const created = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {},
      create: cat,
    });
    createdCategories[cat.slug] = created.id;
  }
  console.log("✅ Menu categories:", categories.length);

  // ─── 5. MENU ITEMS ────────────────────────────────────────────────────────
  const menuItems = [
    { name: "Paneer Tikka Roll",   slug: "paneer-tikka-roll",   categorySlug: "rock-rolls",       price: 365, description: "Smoky paneer with mint chutney wrapped in a soft roti",    isFeatured: true,  isBestseller: true,  dietType: "VEG" as const,     spiceLevel: 2 },
    { name: "Kali Mirch Paneer",   slug: "kali-mirch-paneer",   categorySlug: "bhatti-ka-nazara", price: 315, description: "Cottage cheese in black pepper gravy",                     isChefSpecial: true,                     dietType: "VEG" as const,     spiceLevel: 3 },
    { name: "Hongkong Noodles",    slug: "hongkong-noodles",    categorySlug: "noodles",          price: 165, description: "Wok-tossed noodles with fresh vegetables",                 isTrending: true,                        dietType: "VEG" as const,     spiceLevel: 1 },
    { name: "Daal Makhani",        slug: "daal-makhani",        categorySlug: "daal",             price: 265, description: "Slow-cooked black lentils in rich tomato gravy",           isBestseller: true,                      dietType: "VEG" as const,     spiceLevel: 1 },
    { name: "Paneer Dosa",         slug: "paneer-dosa",         categorySlug: "south-indian",     price: 190, description: "Crispy dosa with spiced paneer filling",                   isSeasonal: true,                        dietType: "VEG" as const,     spiceLevel: 2, available: false },
    { name: "Chicken Tikka",       slug: "chicken-tikka",       categorySlug: "starters",         price: 420, description: "Tandoor-grilled chicken with aromatic spices",             isFeatured: true,                        dietType: "NON_VEG" as const, spiceLevel: 3 },
  ];

  for (const item of menuItems) {
    const { categorySlug, ...data } = item;
    await prisma.menuItem.upsert({
      where: { slug: data.slug },
      update: {},
      create: {
        ...data,
        price: data.price,
        categoryId: createdCategories[categorySlug],
        available: data.available ?? true,
        isFeatured: data.isFeatured ?? false,
        isBestseller: data.isBestseller ?? false,
        isChefSpecial: data.isChefSpecial ?? false,
        isTrending: data.isTrending ?? false,
        isSeasonal: data.isSeasonal ?? false,
      },
    });
  }
  console.log("✅ Menu items:", menuItems.length);

  // ─── 6. GALLERY ITEMS ─────────────────────────────────────────────────────
  const galleryItems = [
    { mediaId: mediaAssets[0].id, category: "Interior",    caption: "Main dining area",      order: 1, featured: true  },
    { mediaId: mediaAssets[1].id, category: "Interior",    caption: "Intimate dining setup", order: 2, featured: false },
    { mediaId: mediaAssets[2].id, category: "Interior",    caption: "Table setting",         order: 3, featured: true  },
    { mediaId: mediaAssets[3].id, category: "Food",        caption: "Signature dishes",      order: 4, featured: false },
    { mediaId: mediaAssets[4].id, category: "Promotions",  caption: "Special offers",        order: 5, featured: false },
  ];

  for (const item of galleryItems) {
    await prisma.galleryItem.create({ data: item }).catch(() => {
      // Skip if already exists
    });
  }
  console.log("✅ Gallery items:", galleryItems.length);

  // ─── 7. SEO SETTINGS ──────────────────────────────────────────────────────
  const seoRoutes = [
    { route: "/",             metaTitle: "Rishta Cafe - Good Food, Great Mood | Premium Dining",    metaDescription: "Experience luxury dining at Rishta Cafe. Authentic Indian cuisine, live music events, and an unforgettable ambiance.", keywords: ["luxury restaurant", "fine dining", "Indian cuisine"], sitemapPriority: 1.0 },
    { route: "/menu",         metaTitle: "Menu - Rishta Cafe | Authentic Indian Cuisine",           metaDescription: "Explore our curated menu featuring signature dishes, chef specials, and seasonal offerings.",                          keywords: ["restaurant menu", "Indian food", "paneer tikka"],    sitemapPriority: 0.9 },
    { route: "/events",       metaTitle: "Events - Rishta Cafe | Live Music & DJ Nights",           metaDescription: "Join us for exclusive events featuring live jazz, Bollywood nights, and special performances.",                        keywords: ["restaurant events", "live music", "DJ night"],       sitemapPriority: 0.8 },
    { route: "/reservations", metaTitle: "Reserve a Table - Rishta Cafe",                           metaDescription: "Book your table at Rishta Cafe for an unforgettable dining experience.",                                              keywords: ["table reservation", "book restaurant"],              sitemapPriority: 0.9 },
  ];

  for (const seo of seoRoutes) {
    await prisma.sEOSetting.upsert({
      where: { route: seo.route },
      update: {},
      create: { ...seo, robots: "index, follow", schema: {} },
    });
  }
  console.log("✅ SEO settings:", seoRoutes.length);

  // ─── 8. SITE SETTINGS ─────────────────────────────────────────────────────
  const siteSettings = [
    { key: "siteName",    value: "Rishta Cafe" },
    { key: "tagline",     value: "Good Food, Great Mood" },
    { key: "phone",       value: "+91 98765 43210" },
    { key: "whatsapp",    value: "+91 98765 43210" },
    { key: "email",       value: "hello@rishtacafe.com" },
    { key: "address",     value: "123 Luxury Lane, Mumbai, Maharashtra 400001" },
    { key: "instagram",   value: "@rishtacafe" },
    { key: "facebook",    value: "rishtacafe" },
    { key: "openTime",    value: "12:00 PM" },
    { key: "closeTime",   value: "2:00 AM" },
    { key: "primaryColor",value: "#D4AF37" },
    { key: "logoUrl",     value: "/rista/hero-cafe.jpeg" },
  ];

  for (const setting of siteSettings) {
    await prisma.siteSetting.upsert({
      where: { key: setting.key },
      update: {},
      create: { key: setting.key, value: setting.value },
    });
  }
  console.log("✅ Site settings:", siteSettings.length);

  console.log("\n🎉 Database seeded successfully!");
  console.log("─────────────────────────────────────");
  console.log("Admin login: admin@rishtacafe.com");
  console.log("Password:    admin123");
  console.log("─────────────────────────────────────");
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
