import { SITE_URL } from "@/constants/app/site";

export const GITHUB_USERNAME_PATTERN = /^[a-z\d](?:[a-z\d-]{0,37}[a-z\d])?$/i;

export const GITHUB_GRAPHQL_URL = "https://api.github.com/graphql";

export const GITHUB_USER_AGENT = `daily-wallpaper (+${SITE_URL})`;

export const GITHUB_CONTRIBUTIONS_REVALIDATE_SECONDS = 900;

export const GITHUB_WALLPAPER_CACHE_CONTROL = "public, max-age=300, s-maxage=900";

export const GITHUB_TOKEN_ENV_KEYS = ["GITHUB_TOKEN", "GH_TOKEN"] as const;

export const githubContributionsPageUrl = (username: string, year: number) =>
  `https://github.com/users/${encodeURIComponent(username)}/contributions?from=${year}-01-01&to=${year}-12-31`;
