"use client";

import { useEffect, useMemo, useState } from "react";
import { siteConfig, type SiteConfig } from "@/constants/site";

const API = process.env.NEXT_PUBLIC_ADMIN_API_URL ?? "http://localhost:4000/api/admin";

type SiteSetting = {
  key: string;
  value: unknown;
};

function valueAsString(value: unknown, fallback: string) {
  return typeof value === "string" && value.trim() ? value : fallback;
}

export function useSiteSettings() {
  const [settings, setSettings] = useState<Partial<Record<keyof SiteConfig | "siteName" | "tagline" | "openTime" | "closeTime", unknown>>>({});

  useEffect(() => {
    let active = true;

    fetch(`${API}/settings/site`, { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : []))
      .then((data: SiteSetting[]) => {
        if (!active || !Array.isArray(data)) return;
        setSettings(Object.fromEntries(data.map((item) => [item.key, item.value])) as typeof settings);
      })
      .catch(() => {
        if (active) setSettings({});
      });

    return () => {
      active = false;
    };
  }, []);

  return useMemo(() => {
    const openTime = valueAsString(settings.openTime, "");
    const closeTime = valueAsString(settings.closeTime, "");
    const hours = openTime && closeTime ? `Open daily, ${openTime} to ${closeTime}` : siteConfig.hours;

    return {
      ...siteConfig,
      name: valueAsString(settings.siteName, siteConfig.name),
      title: valueAsString(settings.tagline, siteConfig.title),
      phone: valueAsString(settings.phone, siteConfig.phone),
      whatsapp: valueAsString(settings.whatsapp, siteConfig.whatsapp),
      email: valueAsString(settings.email, siteConfig.email),
      address: valueAsString(settings.address, siteConfig.address),
      mapsUrl: valueAsString(settings.mapsUrl, siteConfig.mapsUrl),
      instagram: valueAsString(settings.instagram, siteConfig.instagram),
      facebook: valueAsString(settings.facebook, siteConfig.facebook),
      twitter: valueAsString(settings.twitter, siteConfig.twitter),
      hours,
    };
  }, [settings]);
}
