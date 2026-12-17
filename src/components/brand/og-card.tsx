import { ImageResponse } from "next/og";

import { BrandMark } from "@/components/brand/brand-mark";
import { APP_NAME, BRAND_COLORS, OG_IMAGE_SIZE, SITE_DOMAIN } from "@/constants/app/site";

/** The shared 1200×630 social card: brand row on top, a big title and a muted subtitle. */
export function renderOgCard({ title, subtitle }: { title: string; subtitle: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: BRAND_COLORS.background,
          color: BRAND_COLORS.foreground,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 24, fontSize: 36 }}>
            <BrandMark size={72} />
            {APP_NAME}
          </div>
          <div style={{ fontSize: 30, color: BRAND_COLORS.muted }}>{SITE_DOMAIN}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05, maxWidth: 980 }}>{title}</div>
          <div style={{ fontSize: 32, color: BRAND_COLORS.muted, maxWidth: 980 }}>{subtitle}</div>
        </div>
      </div>
    ),
    OG_IMAGE_SIZE,
  );
}
