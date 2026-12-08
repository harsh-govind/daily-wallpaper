import {
  LEETCODE_CALENDAR_QUERY,
  LEETCODE_GRAPHQL_URL,
  SOURCE_REVALIDATE_SECONDS,
  SOURCE_TIMEOUT_MS,
  SOURCE_USER_AGENT,
} from "@/constants/templates/sources/api";
import { formatDateKey } from "@/lib/utils/date";
import type { ActivityCounts } from "@/types/templates/activity";

async function fetchYear(username: string, year: number | null) {
  const response = await fetch(LEETCODE_GRAPHQL_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Referer: "https://leetcode.com",
      "User-Agent": SOURCE_USER_AGENT,
    },
    body: JSON.stringify({ query: LEETCODE_CALENDAR_QUERY, variables: { username, year } }),
    next: { revalidate: SOURCE_REVALIDATE_SECONDS },
    signal: AbortSignal.timeout(SOURCE_TIMEOUT_MS),
  }).catch(() => null);

  if (!response?.ok) {
    return null;
  }

  const payload = await response.json().catch(() => null);
  const calendar: unknown = payload?.data?.matchedUser?.userCalendar?.submissionCalendar;

  if (typeof calendar !== "string") {
    return null;
  }

  const parsed: Record<string, number> = JSON.parse(calendar);

  return Object.entries(parsed).map(
    ([seconds, count]) => [formatDateKey(new Date(Number(seconds) * 1000)), Number(count) || 0] as const,
  );
}

export async function fetchLeetcodeCounts(
  username: string,
  years: number[],
): Promise<ActivityCounts | null> {
  const results = await Promise.all([fetchYear(username, null), ...years.map((year) => fetchYear(username, year))]);

  if (results.every((result) => result === null)) {
    return null;
  }

  return new Map(results.flatMap((entries) => entries ?? []));
}
