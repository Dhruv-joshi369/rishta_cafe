import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";
import { cleanPrismaData } from "../../utils/prisma-data";

@Injectable()
export class SeoService {
  constructor(private readonly prisma: PrismaService) {}

  list() {
    return this.prisma.sEOSetting.findMany({ orderBy: { route: "asc" } });
  }

  findByRoute(route: string) {
    return this.prisma.sEOSetting.findUnique({ where: { route } });
  }

  upsert(
    route: string,
    body: {
      metaTitle: string;
      metaDescription: string;
      keywords?: string[];
      robots?: string;
      sitemapPriority?: number;
      schema?: Record<string, unknown>;
    },
  ) {
    return this.prisma.sEOSetting.upsert({
      where: { route },
      create: { route, ...cleanPrismaData(body as Record<string, unknown>) } as never,
      update: cleanPrismaData(body as Record<string, unknown>) as never,
    });
  }

  remove(id: string) {
    return this.prisma.sEOSetting.delete({ where: { id } });
  }
}
