import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";

@Injectable()
export class AnalyticsService {
  constructor(private readonly prisma: PrismaService) {}

  /** High-level KPI overview for the dashboard */
  async overview() {
    const now = new Date();
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const startOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const endOfLastMonth = new Date(now.getFullYear(), now.getMonth(), 0, 23, 59, 59);

    const [
      totalVisitors,
      todayVisitors,
      totalReservations,
      todayReservations,
      pendingReservations,
      confirmedReservations,
      totalEvents,
      publishedEvents,
      totalCustomers,
      totalMenuItems,
      totalGalleryItems,
      totalTestimonials,
      monthReservations,
      lastMonthReservations,
    ] = await Promise.all([
      this.prisma.analyticsEvent.count(),
      this.prisma.analyticsEvent.count({ where: { createdAt: { gte: startOfToday } } }),
      this.prisma.reservation.count(),
      this.prisma.reservation.count({ where: { createdAt: { gte: startOfToday } } }),
      this.prisma.reservation.count({ where: { status: "PENDING" } }),
      this.prisma.reservation.count({ where: { status: "CONFIRMED" } }),
      this.prisma.event.count(),
      this.prisma.event.count({ where: { status: "PUBLISHED" } }),
      this.prisma.customer.count(),
      this.prisma.menuItem.count(),
      this.prisma.galleryItem.count(),
      this.prisma.testimonial.count({ where: { status: "PUBLISHED" } }),
      this.prisma.reservation.count({ where: { createdAt: { gte: startOfMonth } } }),
      this.prisma.reservation.count({ where: { createdAt: { gte: startOfLastMonth, lte: endOfLastMonth } } }),
    ]);

    const reservationGrowth =
      lastMonthReservations > 0
        ? (((monthReservations - lastMonthReservations) / lastMonthReservations) * 100).toFixed(1)
        : "N/A";

    return {
      visitors: { total: totalVisitors, today: todayVisitors },
      reservations: {
        total: totalReservations,
        today: todayReservations,
        pending: pendingReservations,
        confirmed: confirmedReservations,
        monthGrowth: reservationGrowth,
      },
      events: { total: totalEvents, published: publishedEvents },
      customers: { total: totalCustomers },
      content: { menuItems: totalMenuItems, galleryItems: totalGalleryItems, testimonials: totalTestimonials },
      generatedAt: now.toISOString(),
    };
  }

  /** Weekly breakdown — last 7 days */
  async weekly() {
    const days = Array.from({ length: 7 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - (6 - i));
      d.setHours(0, 0, 0, 0);
      return d;
    });

    const rows = await Promise.all(
      days.map(async (day) => {
        const next = new Date(day);
        next.setDate(next.getDate() + 1);
        const [visitors, reservations] = await Promise.all([
          this.prisma.analyticsEvent.count({ where: { createdAt: { gte: day, lt: next } } }),
          this.prisma.reservation.count({ where: { createdAt: { gte: day, lt: next } } }),
        ]);
        return {
          day: day.toLocaleDateString("en-IN", { weekday: "short" }),
          date: day.toISOString().split("T")[0],
          visitors,
          reservations,
        };
      }),
    );

    return rows;
  }

  /** Monthly breakdown — last 6 months */
  async monthly() {
    const months = Array.from({ length: 6 }, (_, i) => {
      const d = new Date();
      d.setMonth(d.getMonth() - (5 - i), 1);
      d.setHours(0, 0, 0, 0);
      return d;
    });

    const rows = await Promise.all(
      months.map(async (start) => {
        const end = new Date(start.getFullYear(), start.getMonth() + 1, 0, 23, 59, 59);
        const reservations = await this.prisma.reservation.count({
          where: { createdAt: { gte: start, lte: end } },
        });
        return {
          month: start.toLocaleDateString("en-IN", { month: "short" }),
          year: start.getFullYear(),
          reservations,
        };
      }),
    );

    return rows;
  }

  /** Track a page view or custom event */
  track(body: { type: string; path?: string; device?: string; referrer?: string; metadata?: Record<string, unknown> }) {
    return this.prisma.analyticsEvent.create({
      data: {
        type: body.type,
        path: body.path,
        device: body.device,
        referrer: body.referrer,
        metadata: (body.metadata ?? {}) as never,
      },
    });
  }
}
