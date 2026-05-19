import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";
import { cleanPrismaData } from "../../utils/prisma-data";

@Injectable()
export class TestimonialsService {
  constructor(private readonly prisma: PrismaService) {}

  list(status?: string) {
    return this.prisma.testimonial.findMany({
      where: status ? { status: status as never } : undefined,
      orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
    });
  }

  create(body: Record<string, unknown>) {
    return this.prisma.testimonial.create({ data: cleanPrismaData(body) as never });
  }

  update(id: string, body: Record<string, unknown>) {
    return this.prisma.testimonial.update({ where: { id }, data: cleanPrismaData(body) as never });
  }

  remove(id: string) {
    return this.prisma.testimonial.delete({ where: { id } });
  }

  approve(id: string) {
    return this.prisma.testimonial.update({ where: { id }, data: { status: "PUBLISHED" } });
  }

  reject(id: string) {
    return this.prisma.testimonial.update({ where: { id }, data: { status: "ARCHIVED" } });
  }

  toggleFeatured(id: string, featured: boolean) {
    return this.prisma.testimonial.update({ where: { id }, data: { featured } });
  }
}
