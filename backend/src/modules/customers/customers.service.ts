import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";

@Injectable()
export class CustomersService {
  constructor(private readonly prisma: PrismaService) {}

  list({ search, segment }: { search?: string; segment?: string } = {}) {
    return this.prisma.customer.findMany({
      where: {
        segment: segment ?? undefined,
        OR: search
          ? [
              { name: { contains: search, mode: "insensitive" } },
              { email: { contains: search, mode: "insensitive" } },
              { phone: { contains: search } },
            ]
          : undefined,
      },
      include: {
        reservations: {
          orderBy: { reservationAt: "desc" },
          take: 5,
        },
      },
      orderBy: { loyaltyPoints: "desc" },
    });
  }

  findOne(id: string) {
    return this.prisma.customer.findUniqueOrThrow({
      where: { id },
      include: { reservations: { orderBy: { reservationAt: "desc" } } },
    });
  }

  update(id: string, body: Record<string, unknown>) {
    return this.prisma.customer.update({ where: { id }, data: body as never });
  }

  addLoyaltyPoints(id: string, points: number) {
    return this.prisma.customer.update({
      where: { id },
      data: { loyaltyPoints: { increment: points } },
    });
  }

  setVipTag(id: string, vipTag: string | null) {
    return this.prisma.customer.update({ where: { id }, data: { vipTag } });
  }

  setSegment(id: string, segment: string) {
    return this.prisma.customer.update({ where: { id }, data: { segment } });
  }
}
