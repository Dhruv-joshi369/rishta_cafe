# Rishta Admin API

NestJS backend scaffold for the enterprise restaurant CMS.

## Modules

- `auth`: JWT login, refresh sessions, 2FA hooks, role guards.
- `cms`: dynamic website sections, custom blocks, homepage ordering, live preview.
- `media`: Cloudinary uploads, folders, tags, reusable assets.
- `menu`: categories, items, variants, availability, sorting, seasonal menus.
- `reservations`: booking workflow, approvals, table allocation, calendar APIs.
- `events`: DJ/live events, ticket limits, event galleries, publishing.
- `analytics`: traffic, revenue, reservations, conversions, heatmaps.
- `settings`: SEO, brand theme, business hours, contact/social/footer settings.
- `audit`: admin action history, IP/user-agent tracking.

## Environment

```bash
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/rishta"
JWT_SECRET="replace-with-strong-secret"
CLOUDINARY_CLOUD_NAME=""
CLOUDINARY_API_KEY=""
CLOUDINARY_API_SECRET=""
```

## API Map

- `POST /auth/login`
- `POST /auth/refresh`
- `GET /cms/sections`
- `PATCH /cms/sections/reorder`
- `CRUD /cms/sections/:id`
- `CRUD /menu/categories`
- `CRUD /menu/items`
- `CRUD /reservations`
- `PATCH /reservations/:id/status`
- `CRUD /events`
- `CRUD /gallery`
- `CRUD /offers`
- `CRUD /testimonials`
- `CRUD /media`
- `POST /media/upload`
- `GET /analytics/overview`
- `GET /analytics/reservations`
- `CRUD /settings/seo`
- `CRUD /settings/site`
- `GET /audit/activity`
