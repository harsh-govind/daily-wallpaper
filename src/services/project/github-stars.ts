import { GITHUB_REPO, STAR_COUNT_REVALIDATE_SECONDS } from "@/constants/app/project";
import { SOURCE_TIMEOUT_MS, SOURCE_USER_AGENT } from "@/constants/templates/sources/api";

export async function fetchStarCount() {
  const headers: HeadersInit = { Accept: "application/vnd.github+json", "User-Agent": SOURCE_USER_AGENT };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const response = await fetch(GITHUB_REPO.apiUrl, {
      headers,
      signal: AbortSignal.timeout(SOURCE_TIMEOUT_MS),
      next: { revalidate: STAR_COUNT_REVALIDATE_SECONDS },
    });

    if (!response.ok) {
      return null;
    }

    const repo: { stargazers_count?: unknown } = await response.json();
    return typeof repo.stargazers_count === "number" ? repo.stargazers_count : null;
  } catch {
    return null;
  }
}
