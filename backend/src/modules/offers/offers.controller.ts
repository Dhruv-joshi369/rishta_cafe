import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from "@nestjs/common";
import { OffersService } from "./offers.service";

@Controller("offers")
export class OffersController {
  constructor(private readonly offers: OffersService) {}

  /* ── Offers ── */
  @Get()
  listOffers(@Query("status") status?: string) {
    return this.offers.listOffers(status);
  }

  @Post()
  createOffer(@Body() body: Record<string, unknown>) {
    return this.offers.createOffer(body);
  }

  @Patch(":id")
  updateOffer(@Param("id") id: string, @Body() body: Record<string, unknown>) {
    return this.offers.updateOffer(id, body);
  }

  @Delete(":id")
  removeOffer(@Param("id") id: string) {
    return this.offers.removeOffer(id);
  }

  /* ── Coupons ── */
  @Get("coupons")
  listCoupons(@Query("offerId") offerId?: string) {
    return this.offers.listCoupons(offerId);
  }

  @Post("coupons")
  createCoupon(@Body() body: Record<string, unknown>) {
    return this.offers.createCoupon(body);
  }

  @Post("coupons/validate")
  validateCoupon(@Body() body: { code: string }) {
    return this.offers.validateCoupon(body.code);
  }

  @Patch("coupons/:id")
  updateCoupon(@Param("id") id: string, @Body() body: Record<string, unknown>) {
    return this.offers.updateCoupon(id, body);
  }

  @Delete("coupons/:id")
  removeCoupon(@Param("id") id: string) {
    return this.offers.removeCoupon(id);
  }
}
