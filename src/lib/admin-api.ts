/**
 * admin-api.ts
 * Typed fetch adapter for the NestJS admin backend.
 * Base URL: http://localhost:4000/api/admin
 */

const BASE = process.env.NEXT_PUBLIC_ADMIN_API_URL ?? "http://localhost:4000/api/admin";

type Opts = RequestInit & { token?: string };

async function req<T>(path: string, opts: Opts = {}): Promise<T> {
  const headers = new Headers(opts.headers);
  if (!(opts.body instanceof FormData)) headers.set("Content-Type", "application/json");
  if (opts.token) headers.set("Authorization", `Bearer ${opts.token}`);

  const res = await fetch(`${BASE}${path}`, { ...opts, headers, cache: "no-store" });
  if (!res.ok) throw new Error(`Admin API ${res.status}: ${res.statusText}`);
  return res.json() as Promise<T>;
}

const get  = <T>(path: string, token?: string) => req<T>(path, { token });
const post = <T>(path: string, body: unknown, token?: string) => req<T>(path, { method: "POST",   token, body: JSON.stringify(body) });
const put  = <T>(path: string, body: unknown, token?: string) => req<T>(path, { method: "PUT",    token, body: JSON.stringify(body) });
const patch= <T>(path: string, body: unknown, token?: string) => req<T>(path, { method: "PATCH",  token, body: JSON.stringify(body) });
const del  = <T>(path: string, token?: string)                => req<T>(path, { method: "DELETE", token });

/* ─────────────────────────────────────────────
   AUTH
───────────────────────────────────────────── */
export const authApi = {
  login: (email: string, password: string, otp?: string) =>
    post<{ accessToken: string; user: { id: string; name: string; role: string } }>(
      "/auth/login", { email, password, otp },
    ),
  refresh: (refreshToken: string) =>
    post<{ accessToken: string }>("/auth/refresh", { refreshToken }),
};

/* ─────────────────────────────────────────────
   CMS
───────────────────────────────────────────── */
export const cmsApi = {
  sections:       (token: string, status?: string) => get(`/cms/sections${status ? `?status=${status}` : ""}`, token),
  createSection:  (token: string, body: unknown)   => post("/cms/sections", body, token),
  updateSection:  (token: string, id: string, body: unknown) => patch(`/cms/sections/${id}`, body, token),
  reorder:        (token: string, ids: string[])   => patch("/cms/sections/reorder", { ids }, token),
  deleteSection:  (token: string, id: string)      => del(`/cms/sections/${id}`, token),
};

/* ─────────────────────────────────────────────
   MENU
───────────────────────────────────────────── */
export const menuApi = {
  items:      (token: string, params?: { category?: string; search?: string }) => {
    const qs = new URLSearchParams(params as Record<string, string>).toString();
    return get(`/menu/items${qs ? `?${qs}` : ""}`, token);
  },
  createItem: (token: string, body: unknown) => post("/menu/items", body, token),
  updateItem: (token: string, id: string, body: unknown) => patch(`/menu/items/${id}`, body, token),
  deleteItem: (token: string, id: string)    => del(`/menu/items/${id}`, token),
  categories: (token: string)                => get("/menu/categories", token),
};

/* ─────────────────────────────────────────────
   RESERVATIONS
───────────────────────────────────────────── */
export const reservationsApi = {
  list:        (token: string, status?: string) => get(`/reservations${status ? `?status=${status}` : ""}`, token),
  setStatus:   (token: string, id: string, status: string, tableCode?: string) =>
    patch(`/reservations/${id}/status`, { status, tableCode }, token),
};

/* ─────────────────────────────────────────────
   EVENTS
───────────────────────────────────────────── */
export const eventsApi = {
  list:         (token: string, status?: string) => get(`/events${status ? `?status=${status}` : ""}`, token),
  findOne:      (token: string, id: string)      => get(`/events/${id}`, token),
  create:       (token: string, body: unknown)   => post("/events", body, token),
  update:       (token: string, id: string, body: unknown) => patch(`/events/${id}`, body, token),
  toggleStatus: (token: string, id: string)      => patch(`/events/${id}/toggle-status`, {}, token),
  remove:       (token: string, id: string)      => del(`/events/${id}`, token),
};

/* ─────────────────────────────────────────────
   GALLERY
───────────────────────────────────────────── */
export const galleryApi = {
  list:          (token: string, params?: { category?: string; eventId?: string }) => {
    const qs = new URLSearchParams(params as Record<string, string>).toString();
    return get(`/gallery${qs ? `?${qs}` : ""}`, token);
  },
  create:        (token: string, body: unknown)  => post("/gallery", body, token),
  update:        (token: string, id: string, body: unknown) => patch(`/gallery/${id}`, body, token),
  reorder:       (token: string, ids: string[])  => patch("/gallery/reorder", { ids }, token),
  toggleFeatured:(token: string, id: string, featured: boolean) => patch(`/gallery/${id}/featured`, { featured }, token),
  remove:        (token: string, id: string)     => del(`/gallery/${id}`, token),
};

/* ─────────────────────────────────────────────
   OFFERS & COUPONS
───────────────────────────────────────────── */
export const offersApi = {
  list:           (token: string, status?: string) => get(`/offers${status ? `?status=${status}` : ""}`, token),
  create:         (token: string, body: unknown)   => post("/offers", body, token),
  update:         (token: string, id: string, body: unknown) => patch(`/offers/${id}`, body, token),
  remove:         (token: string, id: string)      => del(`/offers/${id}`, token),
  coupons:        (token: string, offerId?: string) => get(`/offers/coupons${offerId ? `?offerId=${offerId}` : ""}`, token),
  createCoupon:   (token: string, body: unknown)   => post("/offers/coupons", body, token),
  validateCoupon: (code: string)                   => post("/offers/coupons/validate", { code }),
  removeCoupon:   (token: string, id: string)      => del(`/offers/coupons/${id}`, token),
};

/* ─────────────────────────────────────────────
   TESTIMONIALS
───────────────────────────────────────────── */
export const testimonialsApi = {
  list:          (token: string, status?: string) => get(`/testimonials${status ? `?status=${status}` : ""}`, token),
  create:        (token: string, body: unknown)   => post("/testimonials", body, token),
  update:        (token: string, id: string, body: unknown) => patch(`/testimonials/${id}`, body, token),
  approve:       (token: string, id: string)      => patch(`/testimonials/${id}/approve`, {}, token),
  reject:        (token: string, id: string)      => patch(`/testimonials/${id}/reject`, {}, token),
  toggleFeatured:(token: string, id: string, featured: boolean) => patch(`/testimonials/${id}/featured`, { featured }, token),
  remove:        (token: string, id: string)      => del(`/testimonials/${id}`, token),
};

/* ─────────────────────────────────────────────
   CUSTOMERS
───────────────────────────────────────────── */
export const customersApi = {
  list:             (token: string, params?: { search?: string; segment?: string }) => {
    const qs = new URLSearchParams(params as Record<string, string>).toString();
    return get(`/customers${qs ? `?${qs}` : ""}`, token);
  },
  findOne:          (token: string, id: string)   => get(`/customers/${id}`, token),
  update:           (token: string, id: string, body: unknown) => patch(`/customers/${id}`, body, token),
  addLoyaltyPoints: (token: string, id: string, points: number) => patch(`/customers/${id}/loyalty`, { points }, token),
  setVipTag:        (token: string, id: string, vipTag: string | null) => patch(`/customers/${id}/vip`, { vipTag }, token),
  setSegment:       (token: string, id: string, segment: string) => patch(`/customers/${id}/segment`, { segment }, token),
};

/* ─────────────────────────────────────────────
   NOTIFICATIONS
───────────────────────────────────────────── */
export const notificationsApi = {
  list:   (token: string) => get("/notifications", token),
  send:   (token: string, body: { channel: string; audience: string; title: string; body: string; sendNow?: boolean }) =>
    post("/notifications", body, token),
  remove: (token: string, id: string) => del(`/notifications/${id}`, token),
};

/* ─────────────────────────────────────────────
   ANALYTICS
───────────────────────────────────────────── */
export const analyticsApi = {
  overview: (token: string) => get("/analytics/overview", token),
};

/* ─────────────────────────────────────────────
   SEO
───────────────────────────────────────────── */
export const seoApi = {
  list:       (token: string) => get("/seo", token),
  byRoute:    (token: string, path: string) => get(`/seo/route?path=${encodeURIComponent(path)}`, token),
  upsert:     (token: string, route: string, body: unknown) => put(`/seo/${encodeURIComponent(route)}`, body, token),
  remove:     (token: string, id: string)  => del(`/seo/${id}`, token),
};

/* ─────────────────────────────────────────────
   MEDIA
───────────────────────────────────────────── */
export const mediaApi = {
  list:   (token: string, params?: { search?: string; type?: string }) => {
    const qs = new URLSearchParams(params as Record<string, string>).toString();
    return get(`/media${qs ? `?${qs}` : ""}`, token);
  },
  upload: (token: string, payload: { dataUri: string; folder?: string; tags?: string[] }) =>
    post("/media/upload", payload, token),
  update: (token: string, id: string, body: unknown) => patch(`/media/${id}`, body, token),
  remove: (token: string, id: string) => del(`/media/${id}`, token),
};

/* ─────────────────────────────────────────────
   SETTINGS
───────────────────────────────────────────── */
export const settingsApi = {
  site:   (token: string) => get("/settings/site", token),
  upsert: (token: string, key: string, value: unknown) => put(`/settings/site/${key}`, { value }, token),
};

/* ─────────────────────────────────────────────
   Legacy default export (backwards compat)
───────────────────────────────────────────── */
export const adminApi = {
  ...authApi,
  sections:              cmsApi.sections,
  reorderSections:       cmsApi.reorder,
  menuItems:             menuApi.items,
  reservations:          reservationsApi.list,
  updateReservationStatus: reservationsApi.setStatus,
  analyticsOverview:     analyticsApi.overview,
  siteSettings:          settingsApi.site,
  uploadMedia:           mediaApi.upload,
};
