import { Injectable } from "@nestjs/common";
import { v2 as cloudinary } from "cloudinary";
import { PrismaService } from "../../prisma/prisma.service";
import { cleanPrismaData } from "../../utils/prisma-data";

@Injectable()
export class MediaService {
  constructor(private readonly prisma: PrismaService) {}

  list({ search, type }: { search?: string; type?: string }) {
    return this.prisma.mediaAsset.findMany({
      where: {
        type: type ? (type as never) : undefined,
        OR: search ? [{ title: { contains: search, mode: "insensitive" } }, { tags: { has: search } }] : undefined,
      },
      orderBy: { createdAt: "desc" },
      take: 60,
    });
  }

  async upload(body: { dataUri: string; folder?: string; tags?: string[] }) {
    const uploaded = await cloudinary.uploader.upload(body.dataUri, {
      folder: body.folder ?? "rishta-cafe",
      tags: body.tags,
      resource_type: "auto",
    });
    return this.prisma.mediaAsset.create({
      data: {
        type: uploaded.resource_type === "video" ? "VIDEO" : "IMAGE",
        title: uploaded.original_filename ?? uploaded.public_id,
        cloudinaryId: uploaded.public_id,
        secureUrl: uploaded.secure_url,
        width: uploaded.width,
        height: uploaded.height,
        bytes: uploaded.bytes,
        format: uploaded.format,
        tags: body.tags ?? [],
      },
    });
  }

  update(id: string, body: Record<string, unknown>) {
    return this.prisma.mediaAsset.update({ where: { id }, data: cleanPrismaData(body) as never });
  }

  remove(id: string) {
    return this.prisma.mediaAsset.delete({ where: { id } });
  }
}
