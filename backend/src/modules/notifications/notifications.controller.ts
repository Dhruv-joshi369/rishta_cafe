import { Body, Controller, Delete, Get, Param, Post } from "@nestjs/common";
import { NotificationsService } from "./notifications.service";

@Controller("notifications")
export class NotificationsController {
  constructor(private readonly notifications: NotificationsService) {}

  @Get()
  list() {
    return this.notifications.list();
  }

  @Post()
  send(
    @Body()
    body: {
      channel: string;
      audience: string;
      title: string;
      body: string;
      payload?: Record<string, unknown>;
      sendNow?: boolean;
    },
  ) {
    return this.notifications.send(body);
  }

  @Delete(":id")
  remove(@Param("id") id: string) {
    return this.notifications.remove(id);
  }
}
