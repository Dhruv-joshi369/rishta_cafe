import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from "@nestjs/common";
import { MediaService } from "./media.service";

@Controller("media")
export class MediaController {
  constructor(private readonly media: MediaService) {}

  @Get()
  list(@Query("search") search?: string, @Query("type") type?: string) {
    return this.media.list({ search, type });
  }

  @Post("upload")
  upload(@Body() body: { dataUri: string; folder?: string; tags?: string[] }) {
    return this.media.upload(body);
  }

  @Patch(":id")
  update(@Param("id") id: string, @Body() body: Record<string, unknown>) {
    return this.media.update(id, body);
  }

  @Delete(":id")
  remove(@Param("id") id: string) {
    return this.media.remove(id);
  }
}
