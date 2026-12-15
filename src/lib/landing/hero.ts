import { DEFAULT_MODEL_ID, IPHONE_MODELS } from "@/constants/devices/iphone";
import {
  DEVICE_FRAME,
  HERO_DATE_FORMAT,
  HERO_DATE_LOCALE,
  HERO_NUMBER_LOCALE,
  HERO_PALETTES_WITHOUT_PICK,
  HERO_SAMPLE_PRIVATE_KEYS,
  HERO_SIGN,
  IPHONE_USER_AGENT_PATTERN,
  QUERY_READABLE_ESCAPES,
  SCREEN_CORNER_RADIUS_PT,
} from "@/constants/landing/hero";
import { SERVER_TIMING, TEMPLATE_QUERY_KEYS, THUMBNAIL_QUERY } from "@/constants/templates/shared/api";
import { COUNTDOWN_FIELD_KEYS } from "@/constants/templates/countdown/definition";
import { GITHUB_FIELD_KEYS } from "@/constants/templates/github/definition";
import { LIFE_FIELD_KEYS } from "@/constants/templates/life-calendar/definition";
import { COMMON_FIELD_KEYS } from "@/constants/templates/shared/common-fields";
import { templateImagePath, templatePath } from "@/lib/app/routes";
import { weekOfLife } from "@/lib/landing/today";
import { encodeShareToken } from "@/lib/share/token";
import { daysBetween, isDateKey, parseDateKey, yearOfDateKey } from "@/lib/utils/date";
import type { IphoneModel, ScreenClass } from "@/types/devices/iphone";
import type { ParsedIntent } from "@/types/landing/intent";
import type {
  DeviceFrameStyle,
  HeroIntent,
  HeroRenderInput,
  RequestLinePart,
} from "@/types/landing/hero";
import type { SignLines } from "@/types/landing/sign";
import type { PalettePreset } from "@/types/wallpaper/palette";

export function heroIntentFrom(parsed: ParsedIntent): HeroIntent | null {
  if (parsed.kind === "none" || !parsed.slug) {
    return null;
  }

  return { kind: parsed.kind, slug: parsed.slug, params: parsed.params, personal: true };
}

export function isSameIntent(left: HeroIntent | null, right: HeroIntent | null) {
  if (!left || !right) {
    return left === right;
  }

  const leftKeys = Object.keys(left.params);
  return (
    left.slug === right.slug &&
    left.personal === right.personal &&
    leftKeys.length === Object.keys(right.params).length &&
    leftKeys.every((key) => left.params[key] === right.params[key])
  );
}

export function toQueryString(entries: readonly (readonly [string, string])[]) {
  return entries
    .map(([key, value]) => {
      const encoded = QUERY_READABLE_ESCAPES.reduce(
        (text, [escaped, plain]) => text.replaceAll(escaped, plain),
        encodeURIComponent(value),
      );
      return `${encodeURIComponent(key)}=${encoded}`;
    })
    .join("&");
}

function renderEntries(intent: HeroIntent, model: string, palette: string | null, keep: (key: string) => boolean) {
  return [
    ...Object.entries(intent.params).filter(([key]) => keep(key)),
    ...(palette ? [[COMMON_FIELD_KEYS.palette, palette] as const] : []),
    [COMMON_FIELD_KEYS.model, model] as const,
  ];
}

function studioEntries(intent: HeroIntent, model: string, palette: string | null) {
  return renderEntries(intent, model, palette, (key) => intent.personal || !HERO_SAMPLE_PRIVATE_KEYS.includes(key));
}

export function heroRenderUrl({ intent, model, palette, timeZone }: HeroRenderInput) {
  const query = toQueryString([
    ...renderEntries(intent, model, palette, () => true),
    [TEMPLATE_QUERY_KEYS.timeZone, timeZone],
  ]);
  return `${templateImagePath(intent.slug)}?${query}`;
}

export function thumbnailUrl(url: string) {
  const size = THUMBNAIL_QUERY[TEMPLATE_QUERY_KEYS.size];
  return `${url}${url.includes("?") ? "&" : "?"}${TEMPLATE_QUERY_KEYS.size}=${size}`;
}

export function studioHref(intent: HeroIntent, model: string, palette: string | null) {
  return `${templatePath(intent.slug)}?${toQueryString(studioEntries(intent, model, palette))}`;
}

export function shareToken(intent: HeroIntent, model: string, palette: string | null) {
  return intent.personal
    ? encodeShareToken({ slug: intent.slug, params: Object.fromEntries(studioEntries(intent, model, palette)) })
    : null;
}

function formatCount(value: number) {
  return value.toLocaleString(HERO_NUMBER_LOCALE);
}

export function formatFactDate(dateKey: string) {
  return isDateKey(dateKey)
    ? parseDateKey(dateKey).toLocaleDateString(HERO_DATE_LOCALE, HERO_DATE_FORMAT)
    : dateKey;
}

export function intentFactValue(intent: HeroIntent) {
  if (intent.kind === "github") {
    return `@${intent.params[GITHUB_FIELD_KEYS.username] ?? ""}`;
  }

  const key = intent.kind === "birthday" ? LIFE_FIELD_KEYS.birthDate : COUNTDOWN_FIELD_KEYS.target;
  return formatFactDate(intent.params[key] ?? "");
}

export function signOverride(intent: HeroIntent, todayKey: string): SignLines | null {
  if (!intent.personal) {
    return null;
  }

  if (intent.kind === "birthday") {
    const life = weekOfLife(intent.params[LIFE_FIELD_KEYS.birthDate] ?? "", todayKey);
    return life
      ? { line1: HERO_SIGN.week(formatCount(life.week)), line2: HERO_SIGN.weeksLeft(formatCount(life.left)) }
      : null;
  }

  if (intent.kind === "countdown") {
    const target = intent.params[COUNTDOWN_FIELD_KEYS.target] ?? "";

    if (!isDateKey(target) || !isDateKey(todayKey)) {
      return null;
    }

    const days = daysBetween(todayKey, target);
    return days > 0
      ? {
          line1: HERO_SIGN.countdownDate(formatFactDate(target)),
          line2: HERO_SIGN.daysLeft(days, formatCount(days)),
        }
      : null;
  }

  const username = intent.params[GITHUB_FIELD_KEYS.username] ?? "";
  return {
    line1:
      username && username.length <= HERO_SIGN.maxHandleLength
        ? HERO_SIGN.handle(username)
        : HERO_SIGN.graphFallback,
    line2: HERO_SIGN.graphYear(yearOfDateKey(todayKey)),
  };
}

export function splitRequestUrl(url: string) {
  const index = url.indexOf("?");
  return index === -1
    ? { path: url, query: [] as string[] }
    : { path: url.slice(0, index), query: url.slice(index + 1).split("&").filter(Boolean) };
}

export function requestLineParts(url: string, previousUrl: string | null): RequestLinePart[] {
  const previous = new Map(
    (previousUrl ? splitRequestUrl(previousUrl).query : []).map((part) => [part.split("=")[0], part]),
  );

  return splitRequestUrl(url).query.map((part, index) => {
    const key = part.split("=")[0];
    return {
      key,
      text: part,
      changed: previousUrl !== null && previous.get(key) !== part,
      separator: index === 0 ? "?" : "&",
    };
  });
}

export function serverTimingFromEntries(
  entries: readonly { name: string; duration: number }[] | undefined,
  metric: string = SERVER_TIMING.metric,
) {
  const entry = entries?.find((item) => item.name === metric);
  return entry && Number.isFinite(entry.duration) ? entry.duration : null;
}

export function screenRadiusPt(screen: ScreenClass) {
  return SCREEN_CORNER_RADIUS_PT[`${screen.ptWidth}x${screen.ptHeight}`] ?? DEVICE_FRAME.defaultScreenRadiusPt;
}

function containerPercent(value: number, total: number) {
  return `${Number(((value / total) * 100).toFixed(4))}cqw`;
}

export function deviceFrameStyle(screen: ScreenClass): DeviceFrameStyle {
  const { bezelPt, edgePx } = DEVICE_FRAME;
  const radius = screenRadiusPt(screen);
  const total = screen.ptWidth + bezelPt * 2 + edgePx * 2;

  return {
    maxWidth: `${total}px`,
    frame: {
      padding: containerPercent(bezelPt, total),
      borderRadius: containerPercent(radius + bezelPt + edgePx, total),
    },
    screen: {
      aspectRatio: `${screen.pxWidth} / ${screen.pxHeight}`,
      borderRadius: containerPercent(radius, total),
    },
  };
}

export function paletteSignal(palette: PalettePreset) {
  return HERO_PALETTES_WITHOUT_PICK.includes(palette.id) ? null : palette.accent;
}

export function guessIphoneModel(
  userAgent: string,
  screenWidth: number,
  screenHeight: number,
  pixelRatio: number,
  models: IphoneModel[] = IPHONE_MODELS,
) {
  if (!IPHONE_USER_AGENT_PATTERN.test(userAgent)) {
    return null;
  }

  const short = Math.min(screenWidth, screenHeight);
  const long = Math.max(screenWidth, screenHeight);
  const ratio = Math.round(pixelRatio);
  const matches = models.filter(
    (device) =>
      device.ptWidth === short && device.ptHeight === long && Math.round(device.pxWidth / device.ptWidth) === ratio,
  );

  return matches.find((device) => device.id === DEFAULT_MODEL_ID) ?? matches[0] ?? null;
}

export function readableDeviceLabel(label: string) {
  return label.replaceAll(" ", " ");
}
