import { Body, Controller, Get, Param, Patch, Post, Query } from "@nestjs/common";
import { ReservationsService } from "./reservations.service";

@Controller("reservations")
export class ReservationsController {
  constructor(private readonly reservations: ReservationsService) {}

  @Get()
  list(@Query("status") status?: string) {
    return this.reservations.list(status);
  }

  @Get("calendar")
  calendar(@Query("from") from: string, @Query("to") to: string) {
    return this.reservations.calendar(from, to);
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.reservations.findOne(id);
  }

  @Post()
  create(
    @Body()
    body: {
      guestName: string;
      email?: string;
      phone: string;
      guestCount: number;
      reservationAt: string;
      tableCode?: string;
      specialRequest?: string;
      source?: string;
    },
  ) {
    return this.reservations.create(body);
  }

  @Patch(":id/status")
  setStatus(@Param("id") id: string, @Body() body: { status: string; tableCode?: string }) {
    return this.reservations.setStatus(id, body);
  }
}
