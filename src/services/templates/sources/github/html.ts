import { SOURCE_TIMEOUT_MS } from "@/constants/templates/sources/api";
import {
  GITHUB_CONTRIBUTIONS_REVALIDATE_SECONDS,
  GITHUB_USER_AGENT,
  githubContributionsPageUrl,
} from "@/constants/templates/github/api";
import { CONTRIBUTION_TOOLTIP_LOOKAHEAD } from "@/constants/templates/github/contributions";
import { escapeRegExp, readHtmlAttribute, stripHtmlTags } from "@/lib/utils/html";
import { parseNonNegativeInteger } from "@/lib/utils/numbers";
import type { RawContributionDay } from "@/types/templates/github/contributions";

const DAY_TAG_PATTERN = /<(?:rect|td)\b[^>]*data-date="(\d{4}-\d{2}-\d{2})"[^>]*>/g;

export async function fetchContributionsFromHtml(
  username: string,
  year: number,
): Promise<RawContributionDay[] | null> {
  const response = await fetch(githubContributionsPageUrl(username, year), {
    headers: { Accept: "text/html", "User-Agent": GITHUB_USER_AGENT },
    next: { revalidate: GITHUB_CONTRIBUTIONS_REVALIDATE_SECONDS },
    signal: AbortSignal.timeout(SOURCE_TIMEOUT_MS),
  });

  if (!response.ok) {
    return null;
  }

  const days = parseContributionHtml(await response.text());

  return days.length ? days : null;
}

function parseContributionHtml(html: string): RawContributionDay[] {
  const days = new Map<string, RawContributionDay>();

  for (const match of html.matchAll(DAY_TAG_PATTERN)) {
    const [tag, date] = match;
    const tooltip = readTooltip(html, tag, match.index + tag.length);
    const count =
      parseNonNegativeInteger(readHtmlAttribute(tag, "data-count")) ??
      parseCountFromTooltip(tooltip) ??
      0;
    const level = parseNonNegativeInteger(readHtmlAttribute(tag, "data-level")) ?? 0;

    days.set(date, { date, count: count || (level > 0 ? level : 0), level });
  }

  return [...days.values()];
}

function readTooltip(html: string, tag: string, fromIndex: number) {
  const id = readHtmlAttribute(tag, "id");

  if (!id) {
    return null;
  }

  const nearby = html.slice(fromIndex, fromIndex + CONTRIBUTION_TOOLTIP_LOOKAHEAD);
  const match = nearby.match(
    new RegExp(`<tool-tip\\b[^>]*for="${escapeRegExp(id)}"[^>]*>([\\s\\S]*?)<\\/tool-tip>`),
  );

  return match?.[1] ? stripHtmlTags(match[1]) : null;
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
