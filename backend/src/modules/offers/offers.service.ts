import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";
import { cleanPrismaData } from "../../utils/prisma-data";

@Injectable()
export class OffersService {
  constructor(private readonly prisma: PrismaService) {}

  listOffers(status?: string) {
    return this.prisma.offer.findMany({
      where: status ? { status: status as never } : undefined,
      include: { coupons: true },
      orderBy: { startsAt: "desc" },
    });
  }

  createOffer(body: Record<string, unknown>) {
    return this.prisma.offer.create({ data: cleanPrismaData(body) as never });
  }

  updateOffer(id: string, body: Record<string, unknown>) {
    return this.prisma.offer.update({ where: { id }, data: cleanPrismaData(body) as never });
  }

  removeOffer(id: string) {
    return this.prisma.offer.delete({ where: { id } });
  }

  listCoupons(offerId?: string) {
    return this.prisma.coupon.findMany({
      where: offerId ? { offerId } : undefined,
      include: { offer: true },
      orderBy: { createdAt: "desc" } as never,
    });
  }

  createCoupon(body: Record<string, unknown>) {
    return this.prisma.coupon.create({ data: cleanPrismaData(body) as never });
  }

  updateCoupon(id: string, body: Record<string, unknown>) {
    return this.prisma.coupon.update({ where: { id }, data: cleanPrismaData(body) as never });
  }

  removeCoupon(id: string) {
    return this.prisma.coupon.delete({ where: { id } });
  }

  /** Validate a coupon code and increment usage */
  async validateCoupon(code: string) {
    const coupon = await this.prisma.coupon.findUnique({ where: { code } });
    if (!coupon || !coupon.active) return { valid: false, reason: "Coupon not found or inactive" };
    if (coupon.expiresAt && coupon.expiresAt < new Date()) return { valid: false, reason: "Coupon expired" };
    if (coupon.usageLimit && coupon.usedCount >= coupon.usageLimit) return { valid: false, reason: "Usage limit reached" };
    await this.prisma.coupon.update({ where: { id: coupon.id }, data: { usedCount: { increment: 1 } } });
    return { valid: true, coupon };
  }
}
