import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";
import { createElement } from "react";

export const runtime = "nodejs";
export const revalidate = 3600;

type ContributionDay = {
  date: string;
  count: number;
  level: number;
};

type DeviceSpec = {
  label: string;
  width: number;
  height: number;
  lockScreenTopMargin: number;
  lockScreenBottomMargin: number;
};

type WallpaperData = {
  username: string;
  device: DeviceSpec;
  days: ContributionDay[];
};

const DEFAULT_MODEL = "iphone13";
const NOTCH_TOP_MARGIN_RATIO = 0.3;
const DYNAMIC_ISLAND_TOP_MARGIN_RATIO = 0.23;
const LOCK_SCREEN_BOTTOM_MARGIN_RATIO = 0.14;
const GITHUB_USERNAME_PATTERN = /^[a-z\d](?:[a-z\d-]{0,37}[a-z\d])?$/i;
const CONTRIBUTION_LEVELS = [
  "#161b22",
  "#0e4429",
  "#006d32",
  "#26a641",
  "#39d353",
] as const;
const FUTURE_DAY_COLOR = "#202020";

const IPHONE_MODELS: Record<string, DeviceSpec> = {
  iphone11: createIphoneSpec("iPhone 11", 828, 1792, "notch"),
  iphone11pro: createIphoneSpec("iPhone 11 Pro", 1125, 2436, "notch"),
  iphone11promax: createIphoneSpec("iPhone 11 Pro Max", 1242, 2688, "notch"),
  iphone12: createIphoneSpec("iPhone 12", 1170, 2532, "notch"),
  iphone12mini: createIphoneSpec("iPhone 12 mini", 1080, 2340, "notch"),
  iphone12pro: createIphoneSpec("iPhone 12 Pro", 1170, 2532, "notch"),
  iphone12promax: createIphoneSpec("iPhone 12 Pro Max", 1284, 2778, "notch"),
  iphone13: createIphoneSpec("iPhone 13", 1170, 2532, "notch"),
  iphone13mini: createIphoneSpec("iPhone 13 mini", 1080, 2340, "notch"),
  iphone13pro: createIphoneSpec("iPhone 13 Pro", 1170, 2532, "notch"),
  iphone13promax: createIphoneSpec("iPhone 13 Pro Max", 1284, 2778, "notch"),
  iphone14: createIphoneSpec("iPhone 14", 1170, 2532, "notch"),
  iphone14plus: createIphoneSpec("iPhone 14 Plus", 1284, 2778, "notch"),
  iphone14pro: createIphoneSpec("iPhone 14 Pro", 1179, 2556, "dynamicIsland"),
  iphone14promax: createIphoneSpec("iPhone 14 Pro Max", 1290, 2796, "dynamicIsland"),
  iphone15: createIphoneSpec("iPhone 15", 1179, 2556, "dynamicIsland"),
  iphone15plus: createIphoneSpec("iPhone 15 Plus", 1290, 2796, "dynamicIsland"),
  iphone15pro: createIphoneSpec("iPhone 15 Pro", 1179, 2556, "dynamicIsland"),
  iphone15promax: createIphoneSpec("iPhone 15 Pro Max", 1290, 2796, "dynamicIsland"),
  iphone16: createIphoneSpec("iPhone 16", 1179, 2556, "dynamicIsland"),
  iphone16plus: createIphoneSpec("iPhone 16 Plus", 1290, 2796, "dynamicIsland"),
  iphone16pro: createIphoneSpec("iPhone 16 Pro", 1206, 2622, "dynamicIsland"),
  iphone16promax: createIphoneSpec("iPhone 16 Pro Max", 1320, 2868, "dynamicIsland"),
};

const CONTRIBUTION_LEVEL_BY_NAME: Record<string, number> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

function createIphoneSpec(
  label: string,
  width: number,
  height: number,
  screenCutout: "notch" | "dynamicIsland" = "notch",
): DeviceSpec {
  const topMarginRatio =
    screenCutout === "dynamicIsland"
      ? DYNAMIC_ISLAND_TOP_MARGIN_RATIO
      : NOTCH_TOP_MARGIN_RATIO;

  return {
    height,
    label,
    lockScreenBottomMargin: Math.round(height * LOCK_SCREEN_BOTTOM_MARGIN_RATIO),
    lockScreenTopMargin: Math.round(height * topMarginRatio),
    width,
  };
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const username = readSearchParam(searchParams, [
    "username",
    "user",
    "github",
    "githubUsername",
  ]);
  const device = resolveDevice(searchParams);

  if (!username) {
    return jsonError("Missing required query param: username.", 400);
  }

  if (!GITHUB_USERNAME_PATTERN.test(username)) {
    return jsonError("Invalid GitHub username.", 400);
  }

  if (!device) {
    return jsonError(
      `Unsupported iPhone model. Supported examples: ${Object.keys(IPHONE_MODELS)
        .slice(0, 12)
        .join(", ")}. You can also pass width and height.`,
      400,
    );
  }

  const days = await fetchContributionDays(username);

  if (!days.length) {
    return jsonError("Could not load GitHub contributions for this username.", 404);
  }

  return renderWallpaper({
    username,
    device,
    days: normalizeCurrentYearContributions(days),
  });
}

function readSearchParam(
  searchParams: URLSearchParams,
  names: string[],
): string | null {
  for (const name of names) {
    const value = searchParams.get(name)?.trim();

    if (value) {
      return value;
    }
  }

  return null;
}

function resolveDevice(searchParams: URLSearchParams): DeviceSpec | null {
  const width = parsePositiveInteger(searchParams.get("width"));
  const height = parsePositiveInteger(searchParams.get("height"));

  if (width && height) {
    return createIphoneSpec(`${width}x${height}`, width, height);
  }

  const model = normalizeModelName(searchParams.get("model") ?? DEFAULT_MODEL);

  return IPHONE_MODELS[model] ?? null;
}

async function fetchContributionDays(username: string): Promise<ContributionDay[]> {
  const token = process.env.GITHUB_TOKEN ?? process.env.GH_TOKEN;

  if (token) {
    const graphQlDays = await fetchContributionDaysFromGraphQl(username, token).catch(
      () => [],
    );

    if (graphQlDays.length) {
      return graphQlDays;
    }
  }

  return fetchContributionDaysFromHtml(username).catch(() => []);
}

async function fetchContributionDaysFromGraphQl(
  username: string,
  token: string,
): Promise<ContributionDay[]> {
  const now = new Date();
  const from = startOfUtcYear(now);
  const query = `
    query GitHubContributionWallpaper($login: String!, $from: DateTime!, $to: DateTime!) {
      user(login: $login) {
        contributionsCollection(from: $from, to: $to) {
          contributionCalendar {
            weeks {
              contributionDays {
                date
                contributionCount
                contributionLevel
              }
            }
          }
        }
      }
    }
  `;

  const response = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      "User-Agent": "wallpaper-garden",
    },
    body: JSON.stringify({
      query,
      variables: {
        login: username,
        from: from.toISOString(),
        to: now.toISOString(),
      },
    }),
  });

  if (!response.ok) {
    return [];
  }

  const payload = await response.json();
  const weeks = payload?.data?.user?.contributionsCollection?.contributionCalendar?.weeks;

  if (!Array.isArray(weeks)) {
    return [];
  }

  return weeks.flatMap((week) => {
    if (!Array.isArray(week?.contributionDays)) {
      return [];
    }

    return week.contributionDays
      .map((day: Record<string, unknown>) => ({
        date: String(day.date),
        count: toNumber(day.contributionCount),
        level: CONTRIBUTION_LEVEL_BY_NAME[String(day.contributionLevel)] ?? 0,
      }))
      .filter((day: ContributionDay) => isDateKey(day.date));
  });
}

async function fetchContributionDaysFromHtml(
  username: string,
): Promise<ContributionDay[]> {
  const now = new Date();
  return fetchContributionYearDays(username, now.getUTCFullYear());
}

async function fetchContributionYearDays(
  username: string,
  year: number,
): Promise<ContributionDay[]> {
  const from = `${year}-01-01`;
  const to = `${year}-12-31`;
  const response = await fetch(
    `https://github.com/users/${encodeURIComponent(
      username,
    )}/contributions?from=${from}&to=${to}`,
    {
      headers: {
        Accept: "text/html",
        "User-Agent": "wallpaper-garden",
      },
    },
  );

  if (!response.ok) {
    return [];
  }

  return parseContributionHtml(await response.text());
}

function parseContributionHtml(html: string): ContributionDay[] {
  const days = new Map<string, ContributionDay>();
  const dayTagRegex = /<(?:rect|td)\b[^>]*data-date="(\d{4}-\d{2}-\d{2})"[^>]*>/g;
  let match = dayTagRegex.exec(html);

  while (match) {
    const tag = match[0];
    const date = match[1];
    const tooltip = readTooltipTextForTag(html, tag, match.index + tag.length);
    const count =
      parseNonNegativeInteger(readAttribute(tag, "data-count")) ??
      parseCountFromTooltip(tooltip) ??
      0;
    const level = clampLevel(
      parseNonNegativeInteger(readAttribute(tag, "data-level")) ??
      estimateLevelFromCount(count),
    );

    days.set(date, {
      date,
      count,
      level,
    });

    match = dayTagRegex.exec(html);
  }

  return [...days.values()];
}

function normalizeCurrentYearContributions(days: ContributionDay[]): ContributionDay[] {
  const daysByDate = new Map(days.map((day) => [day.date, day]));
  const today = startOfUtcDay(new Date());
  const start = startOfUtcYear(today);
  const totalDays = getUtcYearDayCount(today.getUTCFullYear());
  const normalizedDays: ContributionDay[] = [];

  for (let index = 0; index < totalDays; index += 1) {
    const date = formatDateKey(addUtcDays(start, index));
    const day = daysByDate.get(date);
    const isFuture = parseDateKey(date) > today;

    normalizedDays.push({
      date,
      count: day?.count ?? 0,
      level: isFuture ? 0 : clampLevel(day?.level ?? 0),
    });
  }

  return normalizedDays;
}

function renderWallpaper({ username, device, days }: WallpaperData) {
  const { width, height } = device;
  const today = startOfUtcDay(new Date());
  const todayKey = formatDateKey(today);
  const total = days
    .filter((day) => parseDateKey(day.date) <= today)
    .reduce((sum, day) => sum + day.count, 0);
  const daysLeft = getUtcDaysBetween(today, endOfUtcYear(today));
  const footerPrimarySize = Math.round(width * 0.034);
  const footerSecondarySize = Math.round(width * 0.026);
  const footerGap = Math.round(height * 0.035);
  const footerHeight =
    footerPrimarySize +
    Math.round(width * 0.018) +
    footerSecondarySize;
  const grid = createYearGrid(width, height, device, days.length, {
    footerGap,
    footerHeight,
  });
  const cells = days.map((day, index) =>
    renderYearCell(day, index, grid, today, todayKey),
  );
  const footerTop = grid.y + grid.height + footerGap;

  return new ImageResponse(
    createElement(
      "div",
      {
        style: {
          backgroundColor: "#000000",
          color: "#f8fafc",
          display: "flex",
          fontFamily: "monospace",
          height: "100%",
          position: "relative",
          width: "100%",
        },
      },
      createElement("div", {
        style: {
          backgroundColor: "#050505",
          border: "1px solid rgba(255, 255, 255, 0.08)",
          borderRadius: Math.round(width * 0.11),
          height: height - Math.round(height * 0.08),
          left: Math.round(width * 0.04),
          position: "absolute",
          top: Math.round(height * 0.04),
          width: width - Math.round(width * 0.08),
        },
      }),
      ...cells,
      createElement(
        "div",
        {
          style: {
            alignItems: "center",
            display: "flex",
            flexDirection: "column",
            left: 0,
            position: "absolute",
            top: footerTop,
            width,
          },
        },
        createElement(
          "div",
          {
            style: {
              color: "#ffffff",
              fontSize: footerPrimarySize,
              fontWeight: 700,
              lineHeight: 1,
            },
          },
          `${daysLeft.toLocaleString("en-US")} days left`,
        ),
        createElement(
          "div",
          {
            style: {
              color: "#8b8f98",
              fontSize: footerSecondarySize,
              lineHeight: 1,
              marginTop: Math.round(width * 0.018),
            },
          },
          `${total.toLocaleString("en-US")} contributions this year`,
        ),
      ),
    ),
    {
      height,
      headers: {
        "Cache-Control": "public, max-age=300, s-maxage=3600",
        "Content-Disposition": `inline; filename="${username}-${normalizeModelName(device.label)}.png"`,
      },
      width,
    },
  );
}

function createYearGrid(
  width: number,
  height: number,
  device: DeviceSpec,
  dayCount: number,
  footer: {
    footerGap: number;
    footerHeight: number;
  },
) {
  const columns = 15;
  const rows = Math.ceil(dayCount / columns);
  const baseGap = Math.max(14, Math.round(width * 0.018));
  const baseCellSize = Math.max(24, Math.round(width * 0.0365));
  const baseGridHeight = baseCellSize * rows + baseGap * (rows - 1);
  const safeTop = scaleDeviceLength(device.lockScreenTopMargin, device.height, height);
  const safeBottom = scaleDeviceLength(
    device.lockScreenBottomMargin,
    device.height,
    height,
  );
  const safeHeight = Math.max(1, height - safeTop - safeBottom);
  const maxGridHeight = Math.max(1, safeHeight - footer.footerGap - footer.footerHeight);
  const fitScale = Math.min(1, maxGridHeight / baseGridHeight);
  const gap = Math.max(8, Math.floor(baseGap * fitScale));
  const availableCellHeight = Math.max(1, maxGridHeight - gap * (rows - 1));
  const cellSize = Math.max(
    14,
    Math.floor(Math.min(baseCellSize * fitScale, availableCellHeight / rows)),
  );
  const gridWidth = cellSize * columns + gap * (columns - 1);
  const gridHeight = cellSize * rows + gap * (rows - 1);
  const groupHeight = gridHeight + footer.footerGap + footer.footerHeight;

  return {
    cellSize,
    columns,
    gap,
    height: gridHeight,
    width: gridWidth,
    x: Math.round((width - gridWidth) / 2),
    y: Math.round(safeTop + Math.max(0, (safeHeight - groupHeight) / 2)),
  };
}

function renderYearCell(
  day: ContributionDay,
  index: number,
  grid: ReturnType<typeof createYearGrid>,
  today: Date,
  todayKey: string,
) {
  const column = index % grid.columns;
  const row = Math.floor(index / grid.columns);
  const isFuture = parseDateKey(day.date) > today;
  const isToday = day.date === todayKey;
  const x = grid.x + column * (grid.cellSize + grid.gap);
  const y = grid.y + row * (grid.cellSize + grid.gap);

  return createElement("div", {
    key: day.date,
    style: {
      backgroundColor: isFuture ? FUTURE_DAY_COLOR : colorForLevel(day.level),
      border: isToday ? "1px solid rgba(255, 255, 255, 0.44)" : "none",
      borderRadius: grid.cellSize,
      height: grid.cellSize,
      left: x,
      opacity: isFuture ? 0.5 : 0.98,
      position: "absolute",
      top: y,
      width: grid.cellSize,
    },
  });
}

function colorForLevel(level: number) {
  return CONTRIBUTION_LEVELS[clampLevel(level)];
}

function clampLevel(level: number) {
  return Math.min(4, Math.max(0, level));
}

function parsePositiveInteger(value: string | null | undefined): number | null {
  if (!value) {
    return null;
  }

  const number = Number.parseInt(value, 10);

  return Number.isFinite(number) && number > 0 ? number : null;
}

function parseNonNegativeInteger(value: string | null | undefined): number | null {
  if (!value) {
    return null;
  }

  const number = Number.parseInt(value.replaceAll(",", ""), 10);

  return Number.isFinite(number) && number >= 0 ? number : null;
}

function toNumber(value: unknown): number {
  const number = Number(value);

  return Number.isFinite(number) ? number : 0;
}

function readAttribute(tag: string, name: string): string | null {
  const match = tag.match(new RegExp(`${name}="([^"]*)"`));

  return match?.[1] ?? null;
}

function readTooltipTextForTag(html: string, tag: string, fromIndex: number) {
  const id = readAttribute(tag, "id");

  if (!id) {
    return null;
  }

  const nearbyHtml = html.slice(fromIndex, fromIndex + 1600);
  const tooltipMatch = nearbyHtml.match(
    new RegExp(
      `<tool-tip\\b[^>]*for="${escapeRegExp(id)}"[^>]*>([\\s\\S]*?)<\\/tool-tip>`,
    ),
  );

  if (!tooltipMatch?.[1]) {
    return null;
  }

  return decodeHtmlText(tooltipMatch[1]);
}

function parseCountFromTooltip(value: string | null): number | null {
  if (!value) {
    return null;
  }

  if (/no contributions/i.test(value)) {
    return 0;
  }

  return parseNonNegativeInteger(value.match(/([\d,]+)\s+contributions?/i)?.[1]);
}

function estimateLevelFromCount(count: number) {
  if (count <= 0) {
    return 0;
  }

  if (count <= 3) {
    return 1;
  }

  if (count <= 6) {
    return 2;
  }

  if (count <= 10) {
    return 3;
  }

  return 4;
}

function decodeHtmlText(value: string) {
  return value
    .replace(/<[^>]*>/g, "")
    .replaceAll("&amp;", "&")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&quot;", '"')
    .replaceAll("&#39;", "'")
    .trim();
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function normalizeModelName(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

function scaleDeviceLength(value: number, baseLength: number, targetLength: number) {
  return Math.round((value / baseLength) * targetLength);
}

function startOfUtcDay(date: Date) {
  return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
}

function startOfUtcYear(date: Date) {
  return new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
}

function endOfUtcYear(date: Date) {
  return new Date(Date.UTC(date.getUTCFullYear(), 11, 31));
}

function getUtcYearDayCount(year: number) {
  const start = new Date(Date.UTC(year, 0, 1));
  const nextYear = new Date(Date.UTC(year + 1, 0, 1));

  return getUtcDaysBetween(start, nextYear);
}

function getUtcDaysBetween(start: Date, end: Date) {
  const millisecondsPerDay = 24 * 60 * 60 * 1000;

  return Math.max(0, Math.round((end.getTime() - start.getTime()) / millisecondsPerDay));
}

function parseDateKey(value: string) {
  return new Date(`${value}T00:00:00.000Z`);
}

function addUtcDays(date: Date, days: number) {
  const result = new Date(date);
  result.setUTCDate(result.getUTCDate() + days);

  return result;
}

function formatDateKey(date: Date) {
  return date.toISOString().slice(0, 10);
}

function isDateKey(value: string) {
  return /^\d{4}-\d{2}-\d{2}$/.test(value);
}

function jsonError(message: string, status: number) {
  return Response.json({ error: message }, { status });
}
