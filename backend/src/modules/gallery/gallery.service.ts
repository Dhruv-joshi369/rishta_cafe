import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";
import { cleanPrismaData } from "../../utils/prisma-data";

@Injectable()
export class GalleryService {
  constructor(private readonly prisma: PrismaService) {}

  list({ category, eventId }: { category?: string; eventId?: string } = {}) {
    return this.prisma.galleryItem.findMany({
      where: {
        category: category ?? undefined,
        eventId: eventId ?? undefined,
      },
      include: { media: true, event: true },
      orderBy: { order: "asc" },
    });
  }

  create(body: Record<string, unknown>) {
    return this.prisma.galleryItem.create({ data: cleanPrismaData(body) as never, include: { media: true } });
  }

  update(id: string, body: Record<string, unknown>) {
    return this.prisma.galleryItem.update({ where: { id }, data: cleanPrismaData(body) as never });
  }

  remove(id: string) {
    return this.prisma.galleryItem.delete({ where: { id } });
  }

  /** Reorder gallery items by providing ordered array of ids */
  async reorder(ids: string[]) {
    await this.prisma.$transaction(
      ids.map((id, index) =>
        this.prisma.galleryItem.update({ where: { id }, data: { order: index + 1 } }),
      ),
    );
    return this.list();
  }

  toggleFeatured(id: string, featured: boolean) {
    return this.prisma.galleryItem.update({ where: { id }, data: { featured } });
  }
}
