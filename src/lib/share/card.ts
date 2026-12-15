import { DEFAULT_MODEL_ID, IPHONE_MODELS } from "@/constants/devices/iphone";
import { DOTO_ADVANCE_EM } from "@/constants/landing/sign";
import { DEFAULT_LIFESPAN_YEARS } from "@/constants/landing/today";
import { SHARE_CARD } from "@/constants/share/card";
import {
  SHARE_DATE_PARAM,
  SHARE_NUMBER_LOCALE,
  SHARE_STAT_COPY,
  SHARE_X_INTENT_PARAMS,
  SHARE_X_INTENT_URL,
} from "@/constants/share/copy";
import { COUNTDOWN_FIELD_KEYS, COUNTDOWN_TEMPLATE } from "@/constants/templates/countdown/definition";
import { GITHUB_FIELD_KEYS, GITHUB_TEMPLATE } from "@/constants/templates/github/definition";
import { LIFE_CALENDAR_TEMPLATE, LIFE_FIELD_KEYS } from "@/constants/templates/life-calendar/definition";
import { TEMPLATE_QUERY_KEYS } from "@/constants/templates/shared/api";
import { COMMON_FIELD_KEYS } from "@/constants/templates/shared/common-fields";
import { sharePath, templateImagePath } from "@/lib/app/routes";
import { findIphoneModel } from "@/lib/devices/iphone";
import { formatFactDate } from "@/lib/landing/hero";
import { weekOfLife } from "@/lib/landing/today";
import { daysBetween, isDateKey, yearOfDateKey } from "@/lib/utils/date";
import type { IphoneModel } from "@/types/devices/iphone";
import type { ShareCardLayout, ShareKind, ShareStat } from "@/types/share/card";
import type { SharePayload } from "@/types/share/token";

function formatCount(value: number) {
  return value.toLocaleString(SHARE_NUMBER_LOCALE);
}

function withAlt(kind: ShareKind, templateName: string, headline: string, detail: string, postText: string): ShareStat {
  return { kind, templateName, headline, detail, postText, alt: SHARE_STAT_COPY.alt(headline, detail, templateName) };
}

function lifeStat(params: Record<string, string>, todayKey: string) {
  const lifespan = Number(params[LIFE_FIELD_KEYS.lifespan]) || DEFAULT_LIFESPAN_YEARS;
  const life = weekOfLife(params[LIFE_FIELD_KEYS.birthDate] ?? "", todayKey, lifespan);

  if (!life) {
    return null;
  }

  const week = formatCount(life.week);
  const total = formatCount(life.totalWeeks);

  return withAlt(
    "birthday",
    LIFE_CALENDAR_TEMPLATE.name,
    SHARE_STAT_COPY.weekHeadline(week),
    SHARE_STAT_COPY.weekDetail(total),
    SHARE_STAT_COPY.weekPost(week, total),
  );
}

function graphStat(params: Record<string, string>, todayKey: string) {
  const username = params[GITHUB_FIELD_KEYS.username];

  if (!username || !isDateKey(todayKey)) {
    return null;
  }

  const year = yearOfDateKey(todayKey);

  return withAlt(
    "github",
    GITHUB_TEMPLATE.name,
    SHARE_STAT_COPY.graphHeadline(username),
    SHARE_STAT_COPY.graphDetail(year),
    SHARE_STAT_COPY.graphPost(year),
  );
}

function countdownStat(params: Record<string, string>, todayKey: string) {
  const target = params[COUNTDOWN_FIELD_KEYS.target] ?? "";

  if (!isDateKey(target) || !isDateKey(todayKey)) {
    return null;
  }

  const days = Math.max(0, daysBetween(todayKey, target));
  const date = formatFactDate(target);
  const headline = days > 0 ? SHARE_STAT_COPY.countdownHeadline(days, formatCount(days)) : SHARE_STAT_COPY.countdownToday;

  return withAlt(
    "countdown",
    COUNTDOWN_TEMPLATE.name,
    headline,
    SHARE_STAT_COPY.countdownDetail(date),
    SHARE_STAT_COPY.countdownPost(headline, date),
  );
}

export function shareStat({ slug, params }: SharePayload, todayKey: string): ShareStat | null {
  switch (slug) {
    case LIFE_CALENDAR_TEMPLATE.slug:
      return lifeStat(params, todayKey);
    case GITHUB_TEMPLATE.slug:
      return graphStat(params, todayKey);
    case COUNTDOWN_TEMPLATE.slug:
      return countdownStat(params, todayKey);
    default:
      return null;
  }
}

export function shareDevice({ params }: SharePayload): IphoneModel {
  return findIphoneModel(params[COMMON_FIELD_KEYS.model]) ?? findIphoneModel(DEFAULT_MODEL_ID) ?? IPHONE_MODELS[0];
}

export function shareRenderParams({ params }: SharePayload, timeZone: string, extra: Record<string, string> = {}) {
  return new URLSearchParams({ ...params, [TEMPLATE_QUERY_KEYS.timeZone]: timeZone, ...extra });
}

export function shareRenderPath(payload: SharePayload, timeZone: string) {
  return templateImagePath(payload.slug, shareRenderParams(payload, timeZone));
}

export function shareUrl(origin: string, token: string, todayKey: string) {
  const url = new URL(sharePath(token), origin);
  url.searchParams.set(SHARE_DATE_PARAM, todayKey);
  return url.toString();
}

export function xIntentUrl(text: string, url: string) {
  const intent = new URL(SHARE_X_INTENT_URL);
  intent.searchParams.set(SHARE_X_INTENT_PARAMS.text, text);
  intent.searchParams.set(SHARE_X_INTENT_PARAMS.url, url);
  return intent.toString();
}

export function shareCardLayout(stat: ShareStat, width: number, height: number, device: IphoneModel): ShareCardLayout {
  const phoneHeight = SHARE_CARD.phoneHeight;
  const screenHeight = phoneHeight - (SHARE_CARD.bezel + SHARE_CARD.edge) * 2;
  const screenWidth = Math.round((screenHeight * device.ptWidth) / device.ptHeight);
  const phoneWidth = screenWidth + (SHARE_CARD.bezel + SHARE_CARD.edge) * 2;
  const textWidth = width - SHARE_CARD.paddingX * 2 - SHARE_CARD.gap - phoneWidth;
  const columns = Math.max(SHARE_CARD.minColumns, stat.headline.length);
  const statSize = Math.min(SHARE_CARD.statMaxPx, Math.floor(textWidth / (columns * DOTO_ADVANCE_EM)));
  const detailColumns = Math.max(SHARE_CARD.minColumns, stat.detail.length);
  const detailSize = Math.min(
    Math.round(statSize * SHARE_CARD.detailRatio),
    Math.floor(textWidth / (detailColumns * DOTO_ADVANCE_EM)),
  );

  return { statSize, detailSize, phoneWidth, phoneHeight: Math.min(phoneHeight, height) };
}

export function shareStatEm(stat: ShareStat) {
  const columns = Math.max(
    SHARE_CARD.minColumns,
    Array.from(stat.headline).length,
    Array.from(stat.detail).length * SHARE_CARD.detailRatio,
  );

  return columns * DOTO_ADVANCE_EM;
}
