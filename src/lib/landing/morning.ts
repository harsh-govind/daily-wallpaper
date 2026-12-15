import { MORNING_PUSH, MORNING_TEMPLATE_SLUG, MORNING_YEAR_TURN } from "@/constants/landing/morning";
import { sampleImagePath } from "@/lib/app/routes";
import { dayOfYear } from "@/lib/landing/today";
import { todayCellRect, yearProgressGrid } from "@/lib/templates/year-grid";
import { addDays, formatLongDate, isDateKey, todayInTimeZone, yearOfDateKey } from "@/lib/utils/date";
import type { ScreenClass } from "@/types/devices/iphone";
import type { ClockColumn, MorningDays, MorningFrames, MorningRingLayout } from "@/types/landing/morning";

export function isYearTurn(todayKey: string) {
  const monthDay = todayKey.slice(5);

  return monthDay === MORNING_YEAR_TURN.lastDay || monthDay === MORNING_YEAR_TURN.firstDay;
}

export function morningDays(todayKey: string): MorningDays {
  const key = isDateKey(todayKey) ? todayKey : todayInTimeZone(null);
  const toKey = key.slice(5) === MORNING_YEAR_TURN.lastDay ? addDays(key, 1) : key;

  return {
    fromKey: addDays(toKey, -1),
    toKey,
    wipe: isYearTurn(key),
    dayNumber: dayOfYear(toKey),
  };
}

function firstFullSlot(edge: number, start: number, pitch: number, count: number) {
  return Math.min(count - 1, Math.max(0, Math.ceil((edge - start) / pitch)));
}

function lastFullSlot(edge: number, start: number, pitch: number, dot: number, count: number) {
  return Math.min(count - 1, Math.max(0, Math.floor((edge - start - dot) / pitch)));
}

export function morningRing(device: ScreenClass, toKey: string): MorningRingLayout {
  const rect = todayCellRect(device, toKey);
  const grid = yearProgressGrid(device, yearOfDateKey(toKey));
  const { pitch, dot, gap } = grid;
  const scale = MORNING_PUSH.scale;
  const width = device.pxWidth;
  const height = device.pxHeight;
  const centerX = rect.x + rect.width / 2;
  const centerY = rect.y + rect.height / 2;
  const endRadius = pitch * MORNING_PUSH.ringPitchRatio;
  const zoomRadius = endRadius * scale;
  const ofWidth = (value: number) => `${(value / width) * 100}%`;
  const ofHeight = (value: number) => `${(value / height) * 100}%`;
  const firstColumn = firstFullSlot(centerX - centerX / scale, grid.x, pitch, grid.columns);
  const lastColumn = lastFullSlot(centerX + (width - centerX) / scale, grid.x, pitch, dot, grid.columns);
  const firstRow = firstFullSlot(centerY - centerY / scale, grid.y, pitch, grid.rows);
  const lastRow = lastFullSlot(centerY + (height - centerY) / scale, grid.y, pitch, dot, grid.rows);
  const clipLeft = grid.x + firstColumn * pitch - gap / 2;
  const clipRight = grid.x + lastColumn * pitch + dot + gap / 2;
  const clipTop = grid.y + firstRow * pitch - gap / 2;
  const clipBottom = grid.y + lastRow * pitch + dot + gap / 2;

  return {
    origin: `${ofWidth(centerX)} ${ofHeight(centerY)}`,
    left: ofWidth(centerX),
    top: ofHeight(centerY),
    zoomSize: ofWidth(zoomRadius * 2),
    endSize: ofWidth(endRadius * 2),
    labelLeft: ofWidth(centerX + zoomRadius + pitch * MORNING_PUSH.labelGapPitchRatio),
    clip: `inset(${ofHeight(clipTop)} ${ofWidth(width - clipRight)} ${ofHeight(height - clipBottom)} ${ofWidth(clipLeft)})`,
  };
}

export function morningFrames(todayKey: string, device: ScreenClass): MorningFrames {
  const days = morningDays(todayKey);

  return {
    ...days,
    fromSrc: sampleImagePath(MORNING_TEMPLATE_SLUG, days.fromKey),
    toSrc: sampleImagePath(MORNING_TEMPLATE_SLUG, days.toKey),
    dateLabel: formatLongDate(days.toKey),
    ring: morningRing(device, days.toKey),
  };
}

export function clockColumns(times: readonly string[]): ClockColumn[] {
  const width = Math.max(0, ...times.map((time) => time.length));

  return Array.from({ length: width }, (_, index) => {
    const values: string[] = [];
    const positions = times.map((time) => {
      const character = time[index] ?? "";

      if (values[values.length - 1] !== character) {
        values.push(character);
      }

      return values.length - 1;
    });

    return { values, positions };
  });
}
