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
};

type WallpaperData = {
  username: string;
  device: DeviceSpec;
  days: ContributionDay[];
};

const DEFAULT_MODEL = "iphone13";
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
  iphone11: { label: "iPhone 11", width: 828, height: 1792 },
  iphone11pro: { label: "iPhone 11 Pro", width: 1125, height: 2436 },
  iphone11promax: { label: "iPhone 11 Pro Max", width: 1242, height: 2688 },
  iphone12: { label: "iPhone 12", width: 1170, height: 2532 },
  iphone12mini: { label: "iPhone 12 mini", width: 1080, height: 2340 },
  iphone12pro: { label: "iPhone 12 Pro", width: 1170, height: 2532 },
  iphone12promax: { label: "iPhone 12 Pro Max", width: 1284, height: 2778 },
  iphone13: { label: "iPhone 13", width: 1170, height: 2532 },
  iphone13mini: { label: "iPhone 13 mini", width: 1080, height: 2340 },
  iphone13pro: { label: "iPhone 13 Pro", width: 1170, height: 2532 },
  iphone13promax: { label: "iPhone 13 Pro Max", width: 1284, height: 2778 },
  iphone14: { label: "iPhone 14", width: 1170, height: 2532 },
  iphone14plus: { label: "iPhone 14 Plus", width: 1284, height: 2778 },
  iphone14pro: { label: "iPhone 14 Pro", width: 1179, height: 2556 },
  iphone14promax: { label: "iPhone 14 Pro Max", width: 1290, height: 2796 },
  iphone15: { label: "iPhone 15", width: 1179, height: 2556 },
  iphone15plus: { label: "iPhone 15 Plus", width: 1290, height: 2796 },
  iphone15pro: { label: "iPhone 15 Pro", width: 1179, height: 2556 },
  iphone15promax: { label: "iPhone 15 Pro Max", width: 1290, height: 2796 },
  iphone16: { label: "iPhone 16", width: 1179, height: 2556 },
  iphone16plus: { label: "iPhone 16 Plus", width: 1290, height: 2796 },
  iphone16pro: { label: "iPhone 16 Pro", width: 1206, height: 2622 },
  iphone16promax: { label: "iPhone 16 Pro Max", width: 1320, height: 2868 },
};

const CONTRIBUTION_LEVEL_BY_NAME: Record<string, number> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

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
    return {
      label: `${width}x${height}`,
      width,
      height,
    };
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
  const grid = createYearGrid(width, height, days.length);
  const cells = days.map((day, index) =>
    renderYearCell(day, index, grid, today, todayKey),
  );
  const footerTop =
    grid.y + grid.height + Math.round(height * 0.035);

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
  dayCount: number,
) {
  const columns = 15;
  const rows = Math.ceil(dayCount / columns);
  const gap = Math.max(13, Math.round(width * 0.016));
  const cellSize = Math.max(21, Math.round(width * 0.0317));
  const gridWidth = cellSize * columns + gap * (columns - 1);
  const gridHeight = cellSize * rows + gap * (rows - 1);
  const groupHeight =
    gridHeight + Math.round(height * 0.035) + Math.round(width * 0.032);

  return {
    cellSize,
    columns,
    gap,
    height: gridHeight,
    width: gridWidth,
    x: Math.round((width - gridWidth) / 2),
    y: Math.round((height - groupHeight) / 2),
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
