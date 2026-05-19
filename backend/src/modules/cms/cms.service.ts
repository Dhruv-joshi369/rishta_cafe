import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";
import { cleanPrismaData } from "../../utils/prisma-data";

@Injectable()
export class CmsService {
  constructor(private readonly prisma: PrismaService) {}

  sections(status?: string) {
    return this.prisma.websiteSection.findMany({
      where: status ? { status: status as never } : undefined,
      include: { blocks: { orderBy: { order: "asc" } } },
      orderBy: { order: "asc" },
    });
  }

  createSection(body: Record<string, unknown>) {
    return this.prisma.websiteSection.create({ data: cleanPrismaData(body) as never });
  }

  async reorder(ids: string[]) {
    await this.prisma.$transaction(ids.map((id, index) => this.prisma.websiteSection.update({ where: { id }, data: { order: index + 1 } })));
    return this.sections();
  }

  updateSection(id: string, body: Record<string, unknown>) {
    return this.prisma.websiteSection.update({ where: { id }, data: cleanPrismaData(body) as never });
  }

  deleteSection(id: string) {
    return this.prisma.websiteSection.delete({ where: { id } });
  }
}
