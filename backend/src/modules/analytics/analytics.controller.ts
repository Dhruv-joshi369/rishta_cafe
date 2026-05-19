import { Body, Controller, Get, Post } from "@nestjs/common";
import { AnalyticsService } from "./analytics.service";

@Controller("analytics")
export class AnalyticsController {
  constructor(private readonly analytics: AnalyticsService) {}

  @Get("overview")
  overview() {
    return this.analytics.overview();
  }

  @Get("weekly")
  weekly() {
    return this.analytics.weekly();
  }

  @Get("monthly")
  monthly() {
    return this.analytics.monthly();
  }

  /** Public endpoint — called from the frontend to track page views */
  @Post("track")
  track(
    @Body()
    body: {
      type: string;
      path?: string;
      device?: string;
      referrer?: string;
      metadata?: Record<string, unknown>;
    },
  ) {
    return this.analytics.track(body);
  }
}
