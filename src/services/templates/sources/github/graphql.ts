import { SOURCE_TIMEOUT_MS } from "@/constants/templates/sources/api";
import {
  GITHUB_CONTRIBUTIONS_REVALIDATE_SECONDS,
  GITHUB_GRAPHQL_URL,
  GITHUB_USER_AGENT,
} from "@/constants/templates/github/api";
import {
  CONTRIBUTION_LEVEL_BY_NAME,
  CONTRIBUTIONS_QUERY,
} from "@/constants/templates/github/contributions";
import type { RawContributionDay } from "@/types/templates/github/contributions";

type GraphQlContributionWeek = {
  contributionDays?: Record<string, unknown>[];
};

export async function fetchContributionsFromGraphQl(
  username: string,
  year: number,
  token: string,
): Promise<RawContributionDay[] | null> {
  const response = await fetch(GITHUB_GRAPHQL_URL, {
    method: "POST",
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      "User-Agent": GITHUB_USER_AGENT,
    },
    body: JSON.stringify({
      query: CONTRIBUTIONS_QUERY,
      variables: {
        login: username,
        from: `${year}-01-01T00:00:00Z`,
        to: `${year}-12-31T23:59:59Z`,
      },
    }),
    next: { revalidate: GITHUB_CONTRIBUTIONS_REVALIDATE_SECONDS },
    signal: AbortSignal.timeout(SOURCE_TIMEOUT_MS),
  });

  if (!response.ok) {
    return null;
  }

  const payload = await response.json();
  const weeks: unknown = payload?.data?.user?.contributionsCollection?.contributionCalendar?.weeks;

  if (!Array.isArray(weeks)) {
    return null;
  }

  return weeks.flatMap((week: GraphQlContributionWeek) =>
    (week.contributionDays ?? []).map((day) => ({
      date: String(day.date),
      count: Number(day.contributionCount) || 0,
      level: CONTRIBUTION_LEVEL_BY_NAME[String(day.contributionLevel)] ?? 0,
    })),
  );
}
