import { ImageResponse } from "next/og";

import { RATE_LIMITS } from "@/constants/app/rate-limits";
import { APP_NAME, OG_IMAGE_SIZE, SITE_DOMAIN } from "@/constants/app/site";
import { LANDING_FRAME_COLORS, LANDING_THEME_PALETTES } from "@/constants/landing/color";
import {
  SHARE_CARD,
  SHARE_CARD_CACHE_CONTROL,
  SHARE_CARD_RATE_BUCKET,
  SHARE_CARD_TIME_ZONE,
  SHARE_CARD_UNCACHED,
  SHARE_DOTO_FONT,
} from "@/constants/share/card";
import { SANS_FAMILY } from "@/constants/wallpaper/fonts";
import { signalHex } from "@/lib/landing/color";
import { hueOfDay } from "@/lib/landing/today";
import { shareCardLayout, shareDevice, shareStat } from "@/lib/share/card";
import { decodeShareToken } from "@/lib/share/token";
import { todayInTimeZone } from "@/lib/utils/date";
import { consumeRateLimit } from "@/services/security/rate-limit";
import { loadShareFonts } from "@/services/share/fonts";
import { shareWallpaperDataUrl } from "@/services/share/wallpaper";
import type { ShareCardSource } from "@/types/share/card";

export function readShareCard(token: string): ShareCardSource | null {
  const payload = decodeShareToken(token);
  const stat = payload ? shareStat(payload, todayInTimeZone(SHARE_CARD_TIME_ZONE)) : null;

  return payload && stat ? { payload, stat } : null;
}

export function consumeShareCardLimit(identifier: string) {
  return consumeRateLimit(SHARE_CARD_RATE_BUCKET, identifier, RATE_LIMITS.shareCard);
}

export async function renderShareCard({ payload, stat }: ShareCardSource, withWallpaper: boolean) {
  const todayKey = todayInTimeZone(SHARE_CARD_TIME_ZONE);
  const palette = LANDING_THEME_PALETTES.dark;
  const signal = signalHex(hueOfDay(todayKey), "dark");
  const device = shareDevice(payload);
  const [fonts, wallpaper] = await Promise.all([
    loadShareFonts(),
    withWallpaper ? shareWallpaperDataUrl(payload, SHARE_CARD_TIME_ZONE) : Promise.resolve(null),
  ]);
  const layout = shareCardLayout(stat, OG_IMAGE_SIZE.width, OG_IMAGE_SIZE.height, device);
  const inset = SHARE_CARD.bezel;
  const screenWidth = layout.phoneWidth - (inset + SHARE_CARD.edge) * 2;
  const screenHeight = layout.phoneHeight - (inset + SHARE_CARD.edge) * 2;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: SHARE_CARD.gap,
          padding: `${SHARE_CARD.paddingY}px ${SHARE_CARD.paddingX}px`,
          background: palette.bg,
          color: palette.ink,
          fontFamily: SANS_FAMILY,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            flex: 1,
            height: "100%",
            minWidth: 0,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: SHARE_CARD.brandSize, fontWeight: 600 }}>
            <div
              style={{
                width: SHARE_CARD.signalDot,
                height: SHARE_CARD.signalDot,
                borderRadius: SHARE_CARD.signalDot,
                background: signal,
              }}
            />
            {APP_NAME}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: SHARE_CARD.statGap }}>
            <div style={{ display: "flex", fontFamily: SHARE_DOTO_FONT.name, fontWeight: 700, fontSize: layout.statSize, lineHeight: 0.92 }}>
              {stat.headline}
            </div>
            <div
              style={{
                display: "flex",
                fontFamily: SHARE_DOTO_FONT.name,
                fontWeight: 700,
                fontSize: layout.detailSize,
                lineHeight: 0.92,
                color: palette.ink2,
              }}
            >
              {stat.detail}
            </div>
          </div>
          <div style={{ display: "flex", fontSize: SHARE_CARD.domainSize, color: palette.ink2 }}>{SITE_DOMAIN}</div>
        </div>
        {wallpaper ? (
          <div
            style={{
              display: "flex",
              padding: inset,
              background: LANDING_FRAME_COLORS.frame,
              border: `${SHARE_CARD.edge}px solid ${LANDING_FRAME_COLORS.edge}`,
              borderRadius: SHARE_CARD.screenRadius + inset,
            }}
          >
            <div
              style={{
                display: "flex",
                width: screenWidth,
                height: screenHeight,
                borderRadius: SHARE_CARD.screenRadius,
                backgroundImage: `url(${wallpaper})`,
                backgroundSize: "100% 100%",
              }}
            />
          </div>
        ) : null}
      </div>
    ),
    {
      ...OG_IMAGE_SIZE,
      fonts,
      headers: { "Cache-Control": wallpaper ? SHARE_CARD_CACHE_CONTROL : SHARE_CARD_UNCACHED },
    },
  );
}
