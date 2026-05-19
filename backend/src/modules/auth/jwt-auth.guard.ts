import { Injectable } from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";

/** Apply to any controller or route that requires a valid JWT */
@Injectable()
export class JwtAuthGuard extends AuthGuard("jwt") {}
