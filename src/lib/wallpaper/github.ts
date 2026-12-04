export type ContributionDay = {
  date: string;
  count: number;
  level: number;
  isFuture: boolean;
};

export const GITHUB_USERNAME_PATTERN = /^[a-z\d](?:[a-z\d-]{0,37}[a-z\d])?$/i;

const CACHE_SECONDS = 900;

const CONTRIBUTION_LEVEL_BY_NAME: Record<string, number> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

type RawDay = { date: string; count: number; level: number };

export async function getYearContributions(
  username: string,
  year: number,
  todayKey: string,
): Promise<ContributionDay[] | null> {
  const raw = await fetchRawDays(username, year);

  if (!raw) {
    return null;
  }

  const byDate = new Map(raw.map((day) => [day.date, day]));
  const days: ContributionDay[] = [];
  const cursor = new Date(Date.UTC(year, 0, 1));

  while (cursor.getUTCFullYear() === year) {
    const date = cursor.toISOString().slice(0, 10);
    const isFuture = date > todayKey;
    const day = byDate.get(date);

    days.push({
      date,
      count: isFuture ? 0 : (day?.count ?? 0),
      level: isFuture ? 0 : clampLevel(day?.level ?? 0),
      isFuture,
    });
    cursor.setUTCDate(cursor.getUTCDate() + 1);
  }

  return days;
}

async function fetchRawDays(username: string, year: number): Promise<RawDay[] | null> {
  const token = process.env.GITHUB_TOKEN ?? process.env.GH_TOKEN;

  if (token) {
    const days = await fetchFromGraphQl(username, year, token).catch(() => null);

    if (days) {
      return days;
    }
  }

  return fetchFromHtml(username, year).catch(() => null);
}

async function fetchFromGraphQl(
  username: string,
  year: number,
  token: string,
): Promise<RawDay[] | null> {
  const query = `
    query ($login: String!, $from: DateTime!, $to: DateTime!) {
      user(login: $login) {
        contributionsCollection(from: $from, to: $to) {
          contributionCalendar {
            weeks { contributionDays { date contributionCount contributionLevel } }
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
        from: `${year}-01-01T00:00:00Z`,
        to: `${year}-12-31T23:59:59Z`,
      },
    }),
    next: { revalidate: CACHE_SECONDS },
  });

  if (!response.ok) {
    return null;
  }

  const payload = await response.json();
  const weeks = payload?.data?.user?.contributionsCollection?.contributionCalendar?.weeks;

  if (!Array.isArray(weeks)) {
    return null;
  }

  return weeks.flatMap((week: { contributionDays?: Record<string, unknown>[] }) =>
    (week.contributionDays ?? []).map((day) => ({
      date: String(day.date),
      count: Number(day.contributionCount) || 0,
      level: CONTRIBUTION_LEVEL_BY_NAME[String(day.contributionLevel)] ?? 0,
    })),
  );
}

async function fetchFromHtml(username: string, year: number): Promise<RawDay[] | null> {
  const response = await fetch(
    `https://github.com/users/${encodeURIComponent(username)}/contributions?from=${year}-01-01&to=${year}-12-31`,
    {
      headers: { Accept: "text/html", "User-Agent": "wallpaper-garden" },
      next: { revalidate: CACHE_SECONDS },
    },
  );

  if (!response.ok) {
    return null;
  }

  const days = parseContributionHtml(await response.text());

  return days.length ? days : null;
}

function parseContributionHtml(html: string): RawDay[] {
  const days = new Map<string, RawDay>();
  const dayTagRegex = /<(?:rect|td)\b[^>]*data-date="(\d{4}-\d{2}-\d{2})"[^>]*>/g;

  for (const match of html.matchAll(dayTagRegex)) {
    const tag = match[0];
    const date = match[1];
    const tooltip = readTooltip(html, tag, match.index + tag.length);
    const count =
      parseCount(readAttribute(tag, "data-count")) ?? parseCountFromTooltip(tooltip) ?? 0;
    const level = clampLevel(
      parseCount(readAttribute(tag, "data-level")) ?? estimateLevelFromCount(count),
    );

    days.set(date, { date, count, level });
  }

  return [...days.values()];
}

function readAttribute(tag: string, name: string): string | null {
  return tag.match(new RegExp(`${name}="([^"]*)"`))?.[1] ?? null;
}

function readTooltip(html: string, tag: string, fromIndex: number) {
  const id = readAttribute(tag, "id");

  if (!id) {
    return null;
  }

  const nearby = html.slice(fromIndex, fromIndex + 1600);
  const escapedId = id.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = nearby.match(
    new RegExp(`<tool-tip\\b[^>]*for="${escapedId}"[^>]*>([\\s\\S]*?)<\\/tool-tip>`),
  );

  return match?.[1]?.replace(/<[^>]*>/g, "").trim() ?? null;
}

function parseCount(value: string | null | undefined): number | null {
  if (!value) {
    return null;
  }

  const number = Number.parseInt(value.replaceAll(",", ""), 10);

  return Number.isFinite(number) && number >= 0 ? number : null;
}

function parseCountFromTooltip(value: string | null): number | null {
  if (!value) {
    return null;
  }

  if (/no contributions/i.test(value)) {
    return 0;
  }

  return parseCount(value.match(/([\d,]+)\s+contributions?/i)?.[1]);
}

function estimateLevelFromCount(count: number) {
  if (count <= 0) return 0;
  if (count <= 3) return 1;
  if (count <= 6) return 2;
  if (count <= 10) return 3;
  return 4;
}

function clampLevel(level: number) {
  return Math.min(4, Math.max(0, level));
}

export function todayInTimeZone(timeZone: string | null | undefined): string {
  const format = (zone: string) =>
    new Intl.DateTimeFormat("en-CA", {
      timeZone: zone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date());

  if (timeZone) {
    try {
      return format(timeZone);
    } catch {
    }
  }

  return format("UTC");
}
