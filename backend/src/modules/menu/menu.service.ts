import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";

interface CreateMenuItemDto {
  name: string;
  slug: string;
  categoryId: string;
  description?: string;
  price: number;
  dietType?: string;
  spiceLevel?: number;
  isFeatured?: boolean;
  isBestseller?: boolean;
  isChefSpecial?: boolean;
  isTrending?: boolean;
  isSeasonal?: boolean;
  available?: boolean;
  variants?: unknown[];
}

interface UpdateMenuItemDto extends Partial<CreateMenuItemDto> {
  available?: boolean;
}

@Injectable()
export class MenuService {
  constructor(private readonly prisma: PrismaService) {}

  items({ category, search }: { category?: string; search?: string } = {}) {
    return this.prisma.menuItem.findMany({
      where: {
        category: category ? { slug: category } : undefined,
        name: search ? { contains: search, mode: "insensitive" } : undefined,
      },
      include: { category: true, image: true },
      orderBy: [{ category: { order: "asc" } }, { order: "asc" }],
    });
  }

  findOne(id: string) {
    return this.prisma.menuItem.findUniqueOrThrow({
      where: { id },
      include: { category: true, image: true },
    });
  }

  async createItem(body: CreateMenuItemDto) {
    // Auto-generate slug if not provided
    const slug = body.slug ?? body.name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "") + "-" + Date.now();

    return this.prisma.menuItem.create({
      data: {
        name: body.name,
        slug,
        categoryId: body.categoryId,
        description: body.description,
        price: String(body.price),
        dietType: (body.dietType as never) ?? "VEG",
        spiceLevel: body.spiceLevel ?? 1,
        isFeatured: body.isFeatured ?? false,
        isBestseller: body.isBestseller ?? false,
        isChefSpecial: body.isChefSpecial ?? false,
        isTrending: body.isTrending ?? false,
        isSeasonal: body.isSeasonal ?? false,
        available: body.available ?? true,
        variants: (body.variants as never) ?? [],
      },
      include: { category: true },
    });
  }

  updateItem(id: string, body: UpdateMenuItemDto) {
    return this.prisma.menuItem.update({
      where: { id },
      data: {
        ...(body.name && { name: body.name }),
        ...(body.categoryId && { categoryId: body.categoryId }),
        ...(body.description !== undefined && { description: body.description }),
        ...(body.price !== undefined && { price: String(body.price) }),
        ...(body.dietType && { dietType: body.dietType as never }),
        ...(body.spiceLevel !== undefined && { spiceLevel: body.spiceLevel }),
        ...(body.isFeatured !== undefined && { isFeatured: body.isFeatured }),
        ...(body.isBestseller !== undefined && { isBestseller: body.isBestseller }),
        ...(body.isChefSpecial !== undefined && { isChefSpecial: body.isChefSpecial }),
        ...(body.isTrending !== undefined && { isTrending: body.isTrending }),
        ...(body.isSeasonal !== undefined && { isSeasonal: body.isSeasonal }),
        ...(body.available !== undefined && { available: body.available }),
      },
      include: { category: true },
    });
  }

  deleteItem(id: string) {
    return this.prisma.menuItem.delete({ where: { id } });
  }

  categories() {
    return this.prisma.category.findMany({
      orderBy: { order: "asc" },
      include: { _count: { select: { menuItems: true } } },
    });
  }

  createCategory(body: { name: string; slug?: string; order?: number }) {
    const slug = body.slug ?? body.name.toLowerCase().replace(/\s+/g, "-");
    return this.prisma.category.create({ data: { name: body.name, slug, order: body.order ?? 0 } });
  }
}
