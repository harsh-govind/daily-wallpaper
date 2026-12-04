import { GITHUB_TOKEN_ENV_KEYS } from "@/constants/templates/github/api";
import { yearOfDateKey } from "@/lib/utils/date";
import { fetchContributionsFromGraphQl } from "@/services/templates/sources/github/graphql";
import { fetchContributionsFromHtml } from "@/services/templates/sources/github/html";
import type { ActivityCounts } from "@/types/templates/activity";
import type { RawContributionDay } from "@/types/templates/github/contributions";

async function fetchYear(username: string, year: number): Promise<RawContributionDay[] | null> {
  const token = GITHUB_TOKEN_ENV_KEYS.map((key) => process.env[key]).find(Boolean);

  if (token) {
    const days = await fetchContributionsFromGraphQl(username, year, token).catch(() => null);

    if (days) {
      return days;
    }
  }

  return fetchContributionsFromHtml(username, year).catch(() => null);
}

export async function fetchGithubCounts(
  username: string,
  start: string,
  end: string,
): Promise<ActivityCounts | null> {
  const years = Array.from(
    { length: yearOfDateKey(end) - yearOfDateKey(start) + 1 },
    (_, index) => yearOfDateKey(start) + index,
  );
  const results = await Promise.all(years.map((year) => fetchYear(username, year)));

  if (results.every((result) => result === null)) {
    return null;
  }

  return new Map(results.flatMap((days) => days ?? []).map((day) => [day.date, day.count]));
}
