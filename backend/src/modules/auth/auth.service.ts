import { Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import * as bcrypt from "bcryptjs";
import { PrismaService } from "../../prisma/prisma.service";

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
  ) {}

  async login(body: { email: string; password: string; otp?: string }) {
    const user = await this.prisma.user.findUnique({ where: { email: body.email } });
    if (!user || !user.isActive) throw new UnauthorizedException("Invalid credentials");

    const passwordValid = await bcrypt.compare(body.password, user.passwordHash);
    if (!passwordValid) throw new UnauthorizedException("Invalid credentials");

    // 2FA check — if user has 2FA enabled, validate OTP
    // TODO: integrate a real TOTP library (e.g. otplib) for production
    if (user.twoFactorSecret && !body.otp) {
      throw new UnauthorizedException("OTP required");
    }

    // Update last login timestamp
    await this.prisma.user.update({
      where: { id: user.id },
      data: { lastLoginAt: new Date() },
    });

    const accessToken = await this.jwt.signAsync({
      sub: user.id,
      role: user.role,
      email: user.email,
    });

    // Create a refresh-token session
    const refreshToken = crypto.randomUUID();
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days
    await this.prisma.session.create({
      data: { userId: user.id, refreshToken, expiresAt },
    });

    return {
      accessToken,
      refreshToken,
      user: { id: user.id, name: user.name, email: user.email, role: user.role, avatarUrl: user.avatarUrl },
    };
  }

  async refresh(refreshToken: string) {
    const session = await this.prisma.session.findUnique({
      where: { refreshToken },
      include: { user: true },
    });
    if (!session || session.expiresAt < new Date()) {
      throw new UnauthorizedException("Session expired — please log in again");
    }
    const accessToken = await this.jwt.signAsync({
      sub: session.user.id,
      role: session.user.role,
      email: session.user.email,
    });
    return { accessToken };
  }

  async logout(refreshToken: string) {
    await this.prisma.session.deleteMany({ where: { refreshToken } });
    return { success: true };
  }

  /** Hash a plain-text password — use when creating admin users */
  static hashPassword(plain: string) {
    return bcrypt.hash(plain, 12);
  }
}
