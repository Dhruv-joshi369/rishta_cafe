import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from "@nestjs/common";
import { CmsService } from "./cms.service";

@Controller("cms")
export class CmsController {
  constructor(private readonly cms: CmsService) {}

  @Get("sections")
  sections(@Query("status") status?: string) {
    return this.cms.sections(status);
  }

  @Post("sections")
  createSection(@Body() body: Record<string, unknown>) {
    return this.cms.createSection(body);
  }

  @Patch("sections/reorder")
  reorder(@Body() body: { ids: string[] }) {
    return this.cms.reorder(body.ids);
  }

  @Patch("sections/:id")
  updateSection(@Param("id") id: string, @Body() body: Record<string, unknown>) {
    return this.cms.updateSection(id, body);
  }

  @Delete("sections/:id")
  deleteSection(@Param("id") id: string) {
    return this.cms.deleteSection(id);
  }
}
