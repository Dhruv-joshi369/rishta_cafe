import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";

@Injectable()
export class SettingsService {
  constructor(private readonly prisma: PrismaService) {}

  site() {
    return this.prisma.siteSetting.findMany({ orderBy: { key: "asc" } });
  }

  upsert(key: string, value: unknown) {
    return this.prisma.siteSetting.upsert({ where: { key }, create: { key, value: value as never }, update: { value: value as never } });
  }
}
