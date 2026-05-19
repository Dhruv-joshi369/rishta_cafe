# Rishta Cafe — Enterprise Admin System

A full-stack, production-ready admin dashboard for a premium luxury restaurant platform.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 15, TypeScript, Tailwind CSS, Framer Motion |
| Charts | Recharts |
| Tables | TanStack Table v8 |
| Backend | NestJS 10, TypeScript |
| Database | PostgreSQL + Prisma ORM |
| Media | Cloudinary |
| Auth | JWT + bcryptjs + 2FA (TOTP-ready) |
| Animations | Framer Motion, GSAP |

---

## Project Structure

```
/
├── src/
│   ├── app/
│   │   ├── (site)/          # Public website (homepage, etc.)
│   │   │   ├── layout.tsx   # Navbar + Footer wrapper
│   │   │   └── page.tsx     # Homepage
│   │   └── admin/           # Admin dashboard (isolated layout)
│   │       ├── layout.tsx   # Sidebar + header + ToastProvider
│   │       ├── page.tsx     # Command Center (main dashboard)
│   │       ├── login/       # 2-step login (credentials + OTP)
│   │       ├── analytics/   # Recharts analytics dashboard
│   │       ├── cms/         # Drag-and-drop homepage builder
│   │       ├── hero/        # Hero section manager
│   │       ├── menu/        # Menu CRUD with badges/filters
│   │       ├── reservations/# TanStack Table + status management
│   │       ├── events/      # Event management + booking tracker
│   │       ├── gallery/     # Media gallery with drag reorder
│   │       ├── offers/      # Coupons + promotions
│   │       ├── customers/   # Customer directory + loyalty
│   │       ├── testimonials/# Review moderation
│   │       ├── media/       # Cloudinary media library
│   │       ├── seo/         # Per-route SEO editor + SERP preview
│   │       ├── theme/       # Brand colors, fonts, site settings
│   │       ├── security/    # Users, roles, permissions, activity log
│   │       └── notifications/ # WhatsApp / Email / Push
│   ├── components/
│   │   ├── ui/
│   │   │   ├── button.tsx
│   │   │   ├── input.tsx
│   │   │   ├── select.tsx
│   │   │   ├── badge.tsx       # Status badges with auto-variant
│   │   │   ├── modal.tsx       # Reusable animated modal
│   │   │   ├── stat-card.tsx   # KPI card with progress bar
│   │   │   └── toast.tsx       # Toast notification system
│   │   ├── animations/
│   │   ├── layout/
│   │   └── sections/
│   ├── data/
│   │   └── admin-dashboard.ts  # Mock data for all panels
│   └── lib/
│       ├── admin-api.ts        # Full typed API adapter
│       └── utils.ts
├── backend/
│   └── src/
│       ├── modules/
│       │   ├── auth/           # JWT + bcrypt + refresh tokens + guards
│       │   ├── cms/            # Website sections + content blocks
│       │   ├── menu/           # Menu items + categories
│       │   ├── reservations/   # Bookings + customer upsert
│       │   ├── events/         # Events + toggle publish
│       │   ├── gallery/        # Gallery items + reorder
│       │   ├── offers/         # Offers + coupon validation
│       │   ├── testimonials/   # Reviews + moderation
│       │   ├── customers/      # Customer directory + loyalty
│       │   ├── notifications/  # Multi-channel notifications
│       │   ├── analytics/      # Overview + weekly + monthly
│       │   ├── media/          # Cloudinary upload + management
│       │   ├── seo/            # Per-route SEO upsert
│       │   └── settings/       # Site-wide key-value settings
│       └── prisma/             # PrismaService
├── prisma/
│   └── schema.prisma           # 18 models, full enterprise schema
└── .env.example                # All required environment variables
```

---

## Quick Start

### 1. Install dependencies

```bash
# Frontend
npm install

# Backend
npm --prefix backend install
```

### 2. Configure environment

```bash
cp .env.example .env
# Fill in DATABASE_URL, JWT_SECRET, Cloudinary credentials
```

### 3. Set up the database

```bash
# Generate Prisma client
npm run prisma:generate

# Run migrations
npm run prisma:migrate
```

### 4. Start development servers

```bash
# Terminal 1 — Next.js frontend (port 3000)
npm run dev

# Terminal 2 — NestJS backend (port 4000)
npm run backend:dev
```

### 5. Access the admin

- **Admin Dashboard:** http://localhost:3000/admin
- **Admin Login:** http://localhost:3000/admin/login
- **Backend API:** http://localhost:4000/api/admin

---

## Admin Roles

| Role | CMS | Menu | Reservations | Analytics | Security | SEO |
|---|---|---|---|---|---|---|
| SUPER_ADMIN | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| ADMIN | ✅ | ✅ | ✅ | ✅ | ❌ | ✅ |
| MANAGER | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ |
| CONTENT_EDITOR | ✅ | ✅ | ❌ | ❌ | ❌ | ✅ |

---

## API Endpoints

All routes are prefixed with `/api/admin`

| Module | Endpoints |
|---|---|
| Auth | `POST /auth/login`, `POST /auth/refresh`, `POST /auth/logout` |
| CMS | `GET/POST /cms/sections`, `PATCH /cms/sections/reorder`, `PATCH/DELETE /cms/sections/:id` |
| Menu | `GET/POST /menu/items`, `PATCH/DELETE /menu/items/:id`, `GET /menu/categories` |
| Reservations | `GET/POST /reservations`, `GET /reservations/calendar`, `PATCH /reservations/:id/status` |
| Events | `GET/POST /events`, `PATCH/DELETE /events/:id`, `PATCH /events/:id/toggle-status` |
| Gallery | `GET/POST /gallery`, `PATCH /gallery/reorder`, `PATCH/DELETE /gallery/:id` |
| Offers | `GET/POST /offers`, `PATCH/DELETE /offers/:id`, `GET/POST /offers/coupons`, `POST /offers/coupons/validate` |
| Testimonials | `GET/POST /testimonials`, `PATCH /testimonials/:id/approve`, `PATCH /testimonials/:id/reject` |
| Customers | `GET /customers`, `PATCH /customers/:id/loyalty`, `PATCH /customers/:id/vip` |
| Notifications | `GET/POST /notifications`, `DELETE /notifications/:id` |
| Analytics | `GET /analytics/overview`, `GET /analytics/weekly`, `GET /analytics/monthly`, `POST /analytics/track` |
| Media | `GET /media`, `POST /media/upload`, `PATCH/DELETE /media/:id` |
| SEO | `GET /seo`, `PUT /seo/:route`, `DELETE /seo/:id` |
| Settings | `GET /settings/site`, `PUT /settings/site/:key` |

---

## Production Checklist

- [ ] Set strong `JWT_SECRET` (32+ random chars)
- [ ] Configure real `DATABASE_URL` (PostgreSQL)
- [ ] Add Cloudinary credentials
- [ ] Enable bcrypt password hashing (already wired in `auth.service.ts`)
- [ ] Integrate TOTP library for real 2FA (e.g. `otplib`)
- [ ] Add `JwtAuthGuard` to all protected controllers
- [ ] Set `ADMIN_ORIGIN` to your production domain
- [ ] Run `npm run prisma:migrate` on production DB
- [ ] Set up WhatsApp (WATI/Twilio) and Email (Resend) providers in `notifications.service.ts`
