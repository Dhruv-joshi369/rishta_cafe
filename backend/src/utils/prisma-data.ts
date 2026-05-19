const RELATION_KEYS = new Set(["category", "image", "poster", "galleries", "coupons", "media", "event", "reservations", "sessions", "activityLogs"]);
const DATE_KEYS = new Set(["startsAt", "endsAt", "expiresAt", "reservationAt", "sentAt"]);
const DECIMAL_KEYS = new Set(["price", "ticketPrice", "discountValue", "estimatedSpend"]);
const FLOAT_KEYS = new Set(["sitemapPriority"]);
const INT_KEYS = new Set(["order", "guestCount", "spiceLevel", "bookingLimit", "usageLimit", "usedCount", "rating", "loyaltyPoints"]);

export function cleanPrismaData(body: Record<string, unknown>) {
  const data: Record<string, unknown> = {};

  for (const [key, value] of Object.entries(body)) {
    if (RELATION_KEYS.has(key) || value === undefined) continue;

    if (value === "") {
      data[key] = null;
      continue;
    }

    if (DATE_KEYS.has(key) && typeof value === "string") {
      data[key] = value ? new Date(value) : null;
      continue;
    }

    if (DECIMAL_KEYS.has(key)) {
      data[key] = value === null ? null : String(value);
      continue;
    }

    if (FLOAT_KEYS.has(key)) {
      data[key] = value === null ? null : Number(value);
      continue;
    }

    if (INT_KEYS.has(key)) {
      data[key] = value === null ? null : Number(value);
      continue;
    }

    data[key] = value;
  }

  return data;
}
