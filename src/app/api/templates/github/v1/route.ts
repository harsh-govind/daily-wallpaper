import { readFile } from "node:fs/promises";
import path from "node:path";

import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";
import { createElement, type CSSProperties, type ReactElement } from "react";

import {
  DEFAULT_MODEL_ID,
  findIphoneModel,
  type IphoneModel,
} from "@/lib/wallpaper/devices";
import {
  GITHUB_USERNAME_PATTERN,
  getYearContributions,
  todayInTimeZone,
  type ContributionDay,
} from "@/lib/wallpaper/github";
import {
  createGridLayout,
  getLockScreenRegions,
  parseWidgetPlacement,
  type Rect,
  type WidgetPlacement,
} from "@/lib/wallpaper/layout";
import { findTheme, type WallpaperTheme } from "@/lib/wallpaper/themes";

export const runtime = "nodejs";

const FONT_DIR = path.join(process.cwd(), "src/assets/fonts");
const FONT_FAMILY = "Inter";

let fontsPromise: Promise<{ name: string; data: Buffer; weight: 400 | 600 }[]> | null = null;

function loadFonts() {
  fontsPromise ??= Promise.all(
    ([400, 600] as const).map(async (weight) => ({
      name: FONT_FAMILY,
      data: await readFile(path.join(FONT_DIR, `inter-latin-${weight}.ttf`)),
      weight,
    })),
  ).catch((error) => {
    fontsPromise = null;
    throw error;
  });

  return fontsPromise;
}

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const username = (params.get("username") ?? params.get("user") ?? "").trim();
  const device = findIphoneModel(params.get("model") ?? DEFAULT_MODEL_ID);
  const theme = findTheme(params.get("theme"));
  const todayKey = todayInTimeZone(params.get("tz"));

  if (!username) {
    return jsonError("Missing required query param: username.", 400);
  }

  if (!GITHUB_USERNAME_PATTERN.test(username)) {
    return jsonError("Invalid GitHub username.", 400);
  }

  if (!device) {
    return jsonError("Unsupported iPhone model.", 400);
  }

  const year = Number(todayKey.slice(0, 4));
  const [days, fonts] = await Promise.all([
    getYearContributions(username, year, todayKey),
    loadFonts(),
  ]);

  if (!days) {
    return jsonError(`Could not load GitHub contributions for "${username}".`, 404);
  }

  const fileName = `${username}-${device.id}-${todayKey}.png`;
  const disposition = params.get("download") === "1" ? "attachment" : "inline";

  return new ImageResponse(
    renderWallpaper({
      days,
      device,
      theme,
      todayKey,
      widgets: parseWidgetPlacement(params.get("widgets")),
      debug: params.get("debug") === "1",
    }),
    {
      width: device.pxWidth,
      height: device.pxHeight,
      fonts,
      headers: {
        "Cache-Control": "public, max-age=300, s-maxage=900",
        "Content-Disposition": `${disposition}; filename="${fileName}"`,
      },
    },
  );
}

type RenderInput = {
  days: ContributionDay[];
  device: IphoneModel;
  theme: WallpaperTheme;
  todayKey: string;
  widgets: WidgetPlacement;
  debug: boolean;
};

function renderWallpaper({ days, device, theme, todayKey, widgets, debug }: RenderInput) {
  const grid = createGridLayout(device, days.length, widgets);
  const total = days.reduce((sum, day) => sum + day.count, 0);
  const daysLeft = days.filter((day) => day.isFuture).length;
  const children: ReactElement[] = [];

  days.forEach((day, index) => {
    const x = grid.x + (index % grid.columns) * grid.pitch;
    const y = grid.y + Math.floor(index / grid.columns) * grid.pitch;
    const isToday = day.date === todayKey;

    if (isToday) {
      const ring = Math.max(2, Math.round(grid.dot * 0.14));
      const inset = Math.min(Math.floor(grid.gap / 2), ring * 2);

      children.push(
        box(`ring-${day.date}`, {
          left: x - inset,
          top: y - inset,
          width: grid.dot + inset * 2,
          height: grid.dot + inset * 2,
          borderRadius: "50%",
          border: `${ring}px solid ${theme.today}`,
        }),
      );
    }

    children.push(
      box(day.date, {
        left: x,
        top: y,
        width: grid.dot,
        height: grid.dot,
        borderRadius: "50%",
        backgroundColor: day.isFuture ? theme.future : theme.levels[day.level],
      }),
    );
  });

  children.push(
    createElement(
      "div",
      {
        key: "footer",
        style: {
          position: "absolute",
          left: 0,
          top: grid.footer.y,
          width: device.pxWidth,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        },
      },
      footerLine(
        `${total.toLocaleString("en-US")} contributions in ${todayKey.slice(0, 4)}`,
        { color: theme.text, fontSize: grid.footer.primarySize, fontWeight: 600 },
      ),
      footerLine(`${daysLeft} days left`, {
        color: theme.mutedText,
        fontSize: grid.footer.secondarySize,
        marginTop: grid.footer.lineGap,
      }),
    ),
  );

  if (debug) {
    const regions = getLockScreenRegions(device, widgets);

    if (regions.widgets) {
      children.push(debugRect("widgets", regions.widgets, "rgba(251, 146, 60, 0.8)"));
    }

    children.push(
      debugRect("safe", regions.safeZone, "rgba(56, 189, 248, 0.6)"),
      debugRect("date", regions.date, "rgba(250, 204, 21, 0.8)"),
      debugRect("clock", regions.clock, "rgba(250, 204, 21, 0.8)"),
      debugRect("flashlight", regions.flashlight, "rgba(244, 63, 94, 0.8)"),
      debugRect("camera", regions.camera, "rgba(244, 63, 94, 0.8)"),
    );
  }

  return createElement(
    "div",
    {
      style: {
        display: "flex",
        position: "relative",
        width: "100%",
        height: "100%",
        backgroundColor: theme.background,
        fontFamily: FONT_FAMILY,
      },
    },
    ...children,
  );
}

function footerLine(text: string, style: CSSProperties) {
  return createElement("div", { style: { display: "flex", lineHeight: 1, ...style } }, text);
}

function box(key: string, style: CSSProperties) {
  return createElement("div", { key, style: { position: "absolute", display: "flex", ...style } });
}

function debugRect(key: string, rect: Rect, color: string) {
  return box(`debug-${key}`, {
    left: rect.x,
    top: rect.y,
    width: rect.width,
    height: rect.height,
    border: `4px dashed ${color}`,
  });
}

function jsonError(message: string, status: number) {
  return Response.json({ error: message }, { status });
}
