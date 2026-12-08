import { SOURCE_REVALIDATE_SECONDS, SOURCE_TIMEOUT_MS, SOURCE_USER_AGENT } from "@/constants/templates/sources/api";
import type { ActivityCounts } from "@/types/templates/activity";

export async function fetchGitlabCounts(username: string): Promise<ActivityCounts | null> {
  const response = await fetch(
    `https://gitlab.com/users/${encodeURIComponent(username)}/calendar.json`,
    {
      headers: { Accept: "application/json", "User-Agent": SOURCE_USER_AGENT },
      next: { revalidate: SOURCE_REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(SOURCE_TIMEOUT_MS),
    },
  ).catch(() => null);

  if (!response?.ok) {
    return null;
  }

  const payload: unknown = await response.json().catch(() => null);

  if (!payload || typeof payload !== "object") {
    return null;
  }

  return new Map(
    Object.entries(payload).map(([date, count]) => [date, Number(count) || 0]),
  );
}
