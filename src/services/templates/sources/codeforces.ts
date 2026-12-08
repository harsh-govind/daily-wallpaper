import { SOURCE_REVALIDATE_SECONDS, SOURCE_TIMEOUT_MS, SOURCE_USER_AGENT } from "@/constants/templates/sources/api";
import { formatDateKey } from "@/lib/utils/date";
import type { ActivityCounts } from "@/types/templates/activity";

type CodeforcesSubmission = {
  creationTimeSeconds: number;
};

export async function fetchCodeforcesCounts(handle: string): Promise<ActivityCounts | null> {
  const response = await fetch(
    `https://codeforces.com/api/user.status?handle=${encodeURIComponent(handle)}&from=1&count=10000`,
    {
      headers: { "User-Agent": SOURCE_USER_AGENT },
      next: { revalidate: SOURCE_REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(SOURCE_TIMEOUT_MS),
    },
  ).catch(() => null);

  if (!response?.ok) {
    return null;
  }

  const payload = await response.json().catch(() => null);

  if (payload?.status !== "OK" || !Array.isArray(payload.result)) {
    return null;
  }

  const counts: ActivityCounts = new Map();

  for (const submission of payload.result as CodeforcesSubmission[]) {
    const date = formatDateKey(new Date(submission.creationTimeSeconds * 1000));
    counts.set(date, (counts.get(date) ?? 0) + 1);
  }

  return counts;
}
