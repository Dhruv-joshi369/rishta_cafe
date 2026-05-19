import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from "@nestjs/common";
import { MenuService } from "./menu.service";

@Controller("menu")
export class MenuController {
  constructor(private readonly menu: MenuService) {}

  @Get("items")
  items(@Query("category") category?: string, @Query("search") search?: string) {
    return this.menu.items({ category, search });
  }

  @Get("items/:id")
  findOne(@Param("id") id: string) {
    return this.menu.findOne(id);
  }

  @Post("items")
  createItem(@Body() body: Record<string, unknown>) {
    return this.menu.createItem(body as never);
  }

  @Patch("items/:id")
  updateItem(@Param("id") id: string, @Body() body: Record<string, unknown>) {
    return this.menu.updateItem(id, body as never);
  }

  @Delete("items/:id")
  deleteItem(@Param("id") id: string) {
    return this.menu.deleteItem(id);
  }

  @Get("categories")
  categories() {
    return this.menu.categories();
  }

  @Post("categories")
  createCategory(@Body() body: { name: string; slug?: string; order?: number }) {
    return this.menu.createCategory(body);
  }
}
