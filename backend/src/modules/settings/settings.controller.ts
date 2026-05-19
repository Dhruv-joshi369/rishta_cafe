import { Body, Controller, Get, Param, Put } from "@nestjs/common";
import { SettingsService } from "./settings.service";

@Controller("settings")
export class SettingsController {
  constructor(private readonly settings: SettingsService) {}

  @Get("site")
  site() {
    return this.settings.site();
  }

  @Put("site/:key")
  upsert(@Param("key") key: string, @Body() body: { value: unknown }) {
    return this.settings.upsert(key, body.value);
  }
}
