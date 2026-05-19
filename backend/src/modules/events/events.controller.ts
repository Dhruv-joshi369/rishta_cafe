import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from "@nestjs/common";
import { EventsService } from "./events.service";

@Controller("events")
export class EventsController {
  constructor(private readonly events: EventsService) {}

  @Get()
  list(@Query("status") status?: string) {
    return this.events.list(status);
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.events.findOne(id);
  }

  @Post()
  create(@Body() body: Record<string, unknown>) {
    return this.events.create(body);
  }

  @Patch(":id")
  update(@Param("id") id: string, @Body() body: Record<string, unknown>) {
    return this.events.update(id, body);
  }

  @Patch(":id/toggle-status")
  toggleStatus(@Param("id") id: string) {
    return this.events.toggleStatus(id);
  }

  @Delete(":id")
  remove(@Param("id") id: string) {
    return this.events.remove(id);
  }
}
