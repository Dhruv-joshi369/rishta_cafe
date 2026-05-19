import { Body, Controller, Get, Param, Patch, Query } from "@nestjs/common";
import { CustomersService } from "./customers.service";

@Controller("customers")
export class CustomersController {
  constructor(private readonly customers: CustomersService) {}

  @Get()
  list(@Query("search") search?: string, @Query("segment") segment?: string) {
    return this.customers.list({ search, segment });
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.customers.findOne(id);
  }

  @Patch(":id")
  update(@Param("id") id: string, @Body() body: Record<string, unknown>) {
    return this.customers.update(id, body);
  }

  @Patch(":id/loyalty")
  addLoyaltyPoints(@Param("id") id: string, @Body() body: { points: number }) {
    return this.customers.addLoyaltyPoints(id, body.points);
  }

  @Patch(":id/vip")
  setVipTag(@Param("id") id: string, @Body() body: { vipTag: string | null }) {
    return this.customers.setVipTag(id, body.vipTag);
  }

  @Patch(":id/segment")
  setSegment(@Param("id") id: string, @Body() body: { segment: string }) {
    return this.customers.setSegment(id, body.segment);
  }
}
