import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { ThrottlerModule } from "@nestjs/throttler";
import { AnalyticsModule } from "./modules/analytics/analytics.module";
import { AuthModule } from "./modules/auth/auth.module";
import { CmsModule } from "./modules/cms/cms.module";
import { CustomersModule } from "./modules/customers/customers.module";
import { EventsModule } from "./modules/events/events.module";
import { GalleryModule } from "./modules/gallery/gallery.module";
import { MediaModule } from "./modules/media/media.module";
import { MenuModule } from "./modules/menu/menu.module";
import { NotificationsModule } from "./modules/notifications/notifications.module";
import { OffersModule } from "./modules/offers/offers.module";
import { ReservationsModule } from "./modules/reservations/reservations.module";
import { SeoModule } from "./modules/seo/seo.module";
import { SettingsModule } from "./modules/settings/settings.module";
import { TestimonialsModule } from "./modules/testimonials/testimonials.module";
import { PrismaModule } from "./prisma/prisma.module";

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ThrottlerModule.forRoot([{ ttl: 60_000, limit: 120 }]),
    PrismaModule,
    // Core
    AuthModule,
    // CMS & Content
    CmsModule,
    MediaModule,
    SeoModule,
    SettingsModule,
    // Restaurant
    MenuModule,
    ReservationsModule,
    EventsModule,
    GalleryModule,
    // Marketing
    OffersModule,
    TestimonialsModule,
    NotificationsModule,
    // People
    CustomersModule,
    // Insights
    AnalyticsModule,
  ],
})
export class AppModule {}
