import { Body, Controller, Delete, Get, Param, Put, Query } from "@nestjs/common";
import { SeoService } from "./seo.service";

@Controller("seo")
export class SeoController {
  constructor(private readonly seo: SeoService) {}

  @Get()
  list() {
    return this.seo.list();
  }

  @Get("route")
  findByRoute(@Query("path") path: string) {
    return this.seo.findByRoute(path);
  }

  @Put(":route")
  upsert(
    @Param("route") route: string,
    @Body()
    body: {
      metaTitle: string;
      metaDescription: string;
      keywords?: string[];
      robots?: string;
      sitemapPriority?: number;
      schema?: Record<string, unknown>;
    },
  ) {
    return this.seo.upsert(decodeURIComponent(route), body);
  }

  @Put()
  upsertByBody(
    @Body()
    body: {
      route: string;
      metaTitle: string;
      metaDescription: string;
      keywords?: string[];
      robots?: string;
      sitemapPriority?: number;
      schema?: Record<string, unknown>;
    },
  ) {
    const { route, ...data } = body;
    return this.seo.upsert(route, data);
  }

  @Delete(":id")
  remove(@Param("id") id: string) {
    return this.seo.remove(id);
  }
}
