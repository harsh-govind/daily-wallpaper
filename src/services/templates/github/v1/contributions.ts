import {
  GITHUB_API_USER_AGENT,
  GITHUB_CONTRIBUTION_LEVEL_BY_NAME,
} from "@/constants/templates/github";
import type { ContributionDay } from "@/types/templates/github";
import { startOfUtcYear } from "@/utils/date";
import { decodeHtmlText, escapeRegExp, readAttribute } from "@/utils/html";
import {
  clampNumber,
  parseNonNegativeInteger,
  toNumber,
} from "@/utils/numbers";
import { isDateKey } from "@/utils/date";

export async function fetchContributionDays(
  username: string,
): Promise<ContributionDay[]> {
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
      "User-Agent": GITHUB_API_USER_AGENT,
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
        level: GITHUB_CONTRIBUTION_LEVEL_BY_NAME[String(day.contributionLevel)] ?? 0,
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
        "User-Agent": GITHUB_API_USER_AGENT,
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
    const level = clampContributionLevel(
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

function clampContributionLevel(level: number) {
  return clampNumber(level, 0, 4);
}
