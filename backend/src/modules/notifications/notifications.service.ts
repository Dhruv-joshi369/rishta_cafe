import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";

@Injectable()
export class NotificationsService {
  constructor(private readonly prisma: PrismaService) {}

  list() {
    return this.prisma.notification.findMany({
      orderBy: { createdAt: "desc" },
      take: 50,
    });
  }

  /**
   * Create and optionally dispatch a notification.
   * In production, wire up real WhatsApp (Twilio/WATI), email (Resend/SendGrid),
   * or push (FCM) providers here.
   */
  async send(body: {
    channel: string;
    audience: string;
    title: string;
    body: string;
    payload?: Record<string, unknown>;
    sendNow?: boolean;
  }) {
    const notification = await this.prisma.notification.create({
      data: {
        channel: body.channel,
        audience: body.audience,
        title: body.title,
        body: body.body,
        payload: (body.payload ?? {}) as never,
        sentAt: body.sendNow ? new Date() : null,
      },
    });

    // TODO: integrate real dispatch providers per channel
    // if (body.channel === "whatsapp") await whatsappProvider.send(...)
    // if (body.channel === "email")    await emailProvider.send(...)
    // if (body.channel === "push")     await fcmProvider.send(...)

    return notification;
  }

  remove(id: string) {
    return this.prisma.notification.delete({ where: { id } });
  }
}
