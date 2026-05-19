import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from "@nestjs/common";
import { GalleryService } from "./gallery.service";

@Controller("gallery")
export class GalleryController {
  constructor(private readonly gallery: GalleryService) {}

  @Get()
  list(@Query("category") category?: string, @Query("eventId") eventId?: string) {
    return this.gallery.list({ category, eventId });
  }

  @Post()
  create(@Body() body: Record<string, unknown>) {
    return this.gallery.create(body);
  }

  @Patch("reorder")
  reorder(@Body() body: { ids: string[] }) {
    return this.gallery.reorder(body.ids);
  }

  @Patch(":id")
  update(@Param("id") id: string, @Body() body: Record<string, unknown>) {
    return this.gallery.update(id, body);
  }

  @Patch(":id/featured")
  toggleFeatured(@Param("id") id: string, @Body() body: { featured: boolean }) {
    return this.gallery.toggleFeatured(id, body.featured);
  }

  @Delete(":id")
  remove(@Param("id") id: string) {
    return this.gallery.remove(id);
  }
}
