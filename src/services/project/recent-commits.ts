import { GITHUB_REPO } from "@/constants/app/project";
import { RECENT_COMMITS } from "@/constants/project/commits";
import { SOURCE_TIMEOUT_MS, SOURCE_USER_AGENT } from "@/constants/templates/sources/api";
import { parseRecentCommits } from "@/lib/project/commits";
import type { RecentCommit } from "@/types/project/commits";

export async function fetchRecentCommits(): Promise<RecentCommit[]> {
  const headers: HeadersInit = { Accept: "application/vnd.github+json", "User-Agent": SOURCE_USER_AGENT };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const query = new URLSearchParams({ per_page: String(RECENT_COMMITS.count) });

  try {
    const response = await fetch(`${GITHUB_REPO.apiUrl}${RECENT_COMMITS.path}?${query}`, {
      headers,
      signal: AbortSignal.timeout(SOURCE_TIMEOUT_MS),
      next: { revalidate: RECENT_COMMITS.revalidateSeconds },
    });

    if (!response.ok) {
      return [];
    }

    return parseRecentCommits(await response.json());
  } catch {
    return [];
  }
}
