import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from "@nestjs/common";
import { TestimonialsService } from "./testimonials.service";

@Controller("testimonials")
export class TestimonialsController {
  constructor(private readonly testimonials: TestimonialsService) {}

  @Get()
  list(@Query("status") status?: string) {
    return this.testimonials.list(status);
  }

  @Post()
  create(@Body() body: Record<string, unknown>) {
    return this.testimonials.create(body);
  }

  @Patch(":id")
  update(@Param("id") id: string, @Body() body: Record<string, unknown>) {
    return this.testimonials.update(id, body);
  }

  @Patch(":id/approve")
  approve(@Param("id") id: string) {
    return this.testimonials.approve(id);
  }

  @Patch(":id/reject")
  reject(@Param("id") id: string) {
    return this.testimonials.reject(id);
  }

  @Patch(":id/featured")
  toggleFeatured(@Param("id") id: string, @Body() body: { featured: boolean }) {
    return this.testimonials.toggleFeatured(id, body.featured);
  }

  @Delete(":id")
  remove(@Param("id") id: string) {
    return this.testimonials.remove(id);
  }
}
