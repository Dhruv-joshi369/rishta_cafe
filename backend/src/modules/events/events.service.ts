import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";
import { cleanPrismaData } from "../../utils/prisma-data";

@Injectable()
export class EventsService {
  constructor(private readonly prisma: PrismaService) {}

  list(status?: string) {
    return this.prisma.event.findMany({
      where: status ? { status: status as never } : undefined,
      include: { poster: true, galleries: { include: { media: true } } },
      orderBy: { startsAt: "asc" },
    });
  }

  findOne(id: string) {
    return this.prisma.event.findUniqueOrThrow({
      where: { id },
      include: { poster: true, galleries: { include: { media: true } } },
    });
  }

  create(body: Record<string, unknown>) {
    return this.prisma.event.create({ data: cleanPrismaData(body) as never });
  }

  update(id: string, body: Record<string, unknown>) {
    return this.prisma.event.update({ where: { id }, data: cleanPrismaData(body) as never });
  }

  remove(id: string) {
    return this.prisma.event.delete({ where: { id } });
  }

  /** Toggle publish/draft status */
  async toggleStatus(id: string) {
    const event = await this.prisma.event.findUniqueOrThrow({ where: { id } });
    const next = event.status === "PUBLISHED" ? "DRAFT" : "PUBLISHED";
    return this.prisma.event.update({ where: { id }, data: { status: next } });
  }
}
