import {
  DAYS_PER_WEEK,
  DOT_GRID,
  RIBBON_COPY,
  RIBBON_DATE_LOCALE,
  RIBBON_DATE_PARTS,
  RIBBON_KEY_STEPS,
  SIGN_COPY,
  SIGN_DAY_CHECK_SLACK_MS,
  SIGN_MIN_COLUMNS,
  SIGN_NUMBER_LOCALE,
  WEEK_MARK_COPY,
  WEEK_START_DAY,
} from "@/constants/landing/sign";
import { dayOfYear, daysInYear, daysLeft } from "@/lib/landing/today";
import {
  addDays,
  currentTimeZone,
  isValidTimeZone,
  parseDateKey,
  todayInTimeZone,
  weekdayOf,
  yearOfDateKey,
} from "@/lib/utils/date";
import type {
  RibbonCell,
  RibbonDot,
  RibbonKeySteps,
  RibbonLayout,
  SignCharacter,
  SignLines,
  WeekDotState,
} from "@/types/landing/sign";

function formatSignCount(count: number) {
  return count.toLocaleString(SIGN_NUMBER_LOCALE);
}

function formatPart(dateKey: string, options: Intl.DateTimeFormatOptions) {
  return parseDateKey(dateKey).toLocaleDateString(RIBBON_DATE_LOCALE, options);
}

function longDate(dateKey: string) {
  return [
    formatPart(dateKey, RIBBON_DATE_PARTS.weekdayLong),
    parseDateKey(dateKey).getUTCDate(),
    formatPart(dateKey, RIBBON_DATE_PARTS.monthLong),
  ].join(" ");
}

export function daySignLines(todayKey: string): SignLines {
  const left = daysLeft(todayKey);

  return {
    line1: SIGN_COPY.day(formatSignCount(dayOfYear(todayKey))),
    line2: SIGN_COPY.left(left, formatSignCount(left)),
  };
}

export function signText(lines: SignLines) {
  return `${lines.line1}\n${lines.line2}`;
}

export function signColumns(lines: SignLines) {
  return Math.max(SIGN_MIN_COLUMNS, Array.from(lines.line1).length, Array.from(lines.line2).length);
}

export function nextSignCharacters(
  previous: SignCharacter[][] | null,
  lines: SignLines,
  animate: boolean,
): SignCharacter[][] {
  let rank = 0;

  return [lines.line1, lines.line2].map((line, lineIndex) =>
    Array.from(line).map((char, index) => {
      const kept = previous?.[lineIndex]?.[index];

      if (kept && kept.char === char) {
        return kept;
      }

      const resolves = animate && char.trim() !== "";
      const character = { key: `${lineIndex}-${index}-${char}`, char, rank: resolves ? rank : null };

      if (resolves) {
        rank += 1;
      }

      return character;
    }),
  );
}

export function localDayKey(fallbackZone: string) {
  const zone = currentTimeZone();

  return todayInTimeZone(isValidTimeZone(zone) ? zone : fallbackZone);
}

export function msUntilLocalMidnight(now: Date) {
  const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);

  return midnight.getTime() - now.getTime() + SIGN_DAY_CHECK_SLACK_MS;
}

export function weekPosition(todayKey: string) {
  return (weekdayOf(todayKey) - WEEK_START_DAY + DAYS_PER_WEEK) % DAYS_PER_WEEK;
}

export function weekMarkStates(todayKey: string): WeekDotState[] {
  const position = weekPosition(todayKey);

  return Array.from({ length: DAYS_PER_WEEK }, (_, index) =>
    index < position ? "past" : index === position ? "today" : "future",
  );
}

export function weekMarkLabel(todayKey: string) {
  return WEEK_MARK_COPY.label(formatPart(todayKey, RIBBON_DATE_PARTS.weekdayLong), weekPosition(todayKey) + 1);
}

export function ribbonLayout(todayKey: string): RibbonLayout {
  const year = yearOfDateKey(todayKey);
  const offset = weekPosition(`${year}-01-01`);
  const days = daysInYear(year);

  return {
    year,
    offset,
    days,
    columns: Math.ceil((offset + days) / DAYS_PER_WEEK),
    todayIndex: dayOfYear(todayKey) - 1,
  };
}

export function ribbonCell(layout: RibbonLayout, index: number): RibbonCell {
  const slot = index + layout.offset;

  return { column: Math.floor(slot / DAYS_PER_WEEK), row: slot % DAYS_PER_WEEK };
}

export function ribbonDots(layout: RibbonLayout): RibbonDot[] {
  return Array.from({ length: layout.days }, (_, index) => {
    const cell = ribbonCell(layout, index);

    return {
      ...cell,
      index,
      cx: cell.column * DOT_GRID.pitch + DOT_GRID.pitch / 2,
      cy: cell.row * DOT_GRID.pitch + DOT_GRID.pitch / 2,
    };
  });
}

export function ribbonIndexAt(layout: RibbonLayout, column: number, row: number) {
  if (column < 0 || column >= layout.columns || row < 0 || row >= DAYS_PER_WEEK) {
    return null;
  }

  const index = column * DAYS_PER_WEEK + row - layout.offset;

  return index >= 0 && index < layout.days ? index : null;
}

export function ribbonIndexAtPoint(layout: RibbonLayout, x: number, y: number, width: number, height: number) {
  if (width <= 0 || height <= 0) {
    return null;
  }

  return ribbonIndexAt(
    layout,
    Math.floor((x / width) * layout.columns),
    Math.floor((y / height) * DAYS_PER_WEEK),
  );
}

function isRibbonStepKey(key: string): key is keyof RibbonKeySteps {
  return Object.hasOwn(RIBBON_KEY_STEPS, key);
}

export function moveRibbonIndex(layout: RibbonLayout, index: number, key: string) {
  if (key === "Home") {
    return 0;
  }

  if (key === "End") {
    return layout.days - 1;
  }

  if (!isRibbonStepKey(key)) {
    return null;
  }

  return Math.min(layout.days - 1, Math.max(0, index + RIBBON_KEY_STEPS[key]));
}

export function ribbonDateKey(layout: RibbonLayout, index: number) {
  return addDays(`${layout.year}-01-01`, index);
}

export function ribbonReadout(layout: RibbonLayout, index: number) {
  const dateKey = ribbonDateKey(layout, index);

  return RIBBON_COPY.readout(
    formatPart(dateKey, RIBBON_DATE_PARTS.weekdayShort),
    parseDateKey(dateKey).getUTCDate(),
    formatPart(dateKey, RIBBON_DATE_PARTS.monthShort),
    index + 1,
  );
}

export function ribbonValueText(layout: RibbonLayout, index: number) {
  return RIBBON_COPY.valueText(longDate(ribbonDateKey(layout, index)), index + 1);
}

export function ribbonLabel(layout: RibbonLayout) {
  return RIBBON_COPY.label(
    layout.year,
    layout.days,
    layout.todayIndex,
    longDate(ribbonDateKey(layout, layout.todayIndex)),
    layout.todayIndex + 1,
    layout.days - layout.todayIndex - 1,
  );
}
