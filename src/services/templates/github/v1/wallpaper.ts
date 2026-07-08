import { createElement } from "react";

import {
  GITHUB_CONTRIBUTION_LEVELS,
  GITHUB_FUTURE_DAY_COLOR,
} from "@/constants/templates/github";
import type {
  ContributionDay,
  DeviceSpec,
  GithubWallpaperTemplate,
  WallpaperData,
} from "@/types/templates/github";
import {
  addUtcDays,
  endOfUtcYear,
  formatDateKey,
  getUtcDaysBetween,
  getUtcYearDayCount,
  parseDateKey,
  startOfUtcDay,
  startOfUtcYear,
} from "@/utils/date";
import { clampNumber } from "@/utils/numbers";

export function normalizeCurrentYearContributions(
  days: ContributionDay[],
): ContributionDay[] {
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
      level: isFuture ? 0 : clampContributionLevel(day?.level ?? 0),
    });
  }

  return normalizedDays;
}

export function createWallpaperTemplate({
  username,
  device,
  days,
}: WallpaperData): GithubWallpaperTemplate {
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

  return {
    element: createElement(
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
    fileName: `${username}-${normalizeModelName(device.label)}.png`,
    height,
    width,
  };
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
      backgroundColor: isFuture ? GITHUB_FUTURE_DAY_COLOR : colorForLevel(day.level),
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
  return GITHUB_CONTRIBUTION_LEVELS[clampContributionLevel(level)];
}

function clampContributionLevel(level: number) {
  return clampNumber(level, 0, 4);
}

function normalizeModelName(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

function scaleDeviceLength(value: number, baseLength: number, targetLength: number) {
  return Math.round((value / baseLength) * targetLength);
}
