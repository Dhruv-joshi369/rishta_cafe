import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";

@Injectable()
export class ReservationsService {
  constructor(private readonly prisma: PrismaService) {}

  list(status?: string) {
    return this.prisma.reservation.findMany({
      where: status ? { status: status as never } : undefined,
      include: { customer: true },
      orderBy: { reservationAt: "asc" },
    });
  }

  findOne(id: string) {
    return this.prisma.reservation.findUniqueOrThrow({
      where: { id },
      include: { customer: true },
    });
  }

  /**
   * Create a new reservation.
   * If a customer with the same phone exists, link it; otherwise create one.
   */
  async create(body: {
    guestName: string;
    email?: string;
    phone: string;
    guestCount: number;
    reservationAt: string;
    tableCode?: string;
    specialRequest?: string;
    source?: string;
  }) {
    // Upsert customer by phone
    const customer = await this.prisma.customer.upsert({
      where: { phone: body.phone },
      create: { name: body.guestName, email: body.email, phone: body.phone },
      update: { name: body.guestName, email: body.email ?? undefined },
    });

    return this.prisma.reservation.create({
      data: {
        customerId: customer.id,
        guestName: body.guestName,
        email: body.email,
        phone: body.phone,
        guestCount: body.guestCount,
        reservationAt: new Date(body.reservationAt),
        tableCode: body.tableCode,
        specialRequest: body.specialRequest,
        source: body.source ?? "WEBSITE",
        status: "PENDING",
      },
      include: { customer: true },
    });
  }

  setStatus(id: string, body: { status: string; tableCode?: string }) {
    return this.prisma.reservation.update({
      where: { id },
      data: { status: body.status as never, tableCode: body.tableCode },
    });
  }

  /** Calendar view — reservations for a given date range */
  calendar(from: string, to: string) {
    return this.prisma.reservation.findMany({
      where: {
        reservationAt: {
          gte: new Date(from),
          lte: new Date(to),
        },
      },
      include: { customer: true },
      orderBy: { reservationAt: "asc" },
    });
  }
}
