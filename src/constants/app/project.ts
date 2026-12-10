export const GITHUB_REPO = {
  owner: "harsh-govind",
  name: "daily-wallpaper",
  url: "https://github.com/harsh-govind/daily-wallpaper",
  apiUrl: "https://api.github.com/repos/harsh-govind/daily-wallpaper",
} as const;

export const AUTHOR = {
  name: "Harsh Govind",
  url: "https://github.com/harsh-govind",
  country: "India",
} as const;

export const STAR_COUNT_REVALIDATE_SECONDS = 3600;

export const STAR_COUNT_CACHE_CONTROL = `public, s-maxage=${STAR_COUNT_REVALIDATE_SECONDS}, stale-while-revalidate=86400`;

export const PROJECT_COPY = {
  star: "Star",
  starAria: "Star Daily Wallpaper on GitHub",
  sourceCode: "GitHub",
  madeWith: "Made with",
  love: "love",
  by: "by",
  in: "in",
} as const;

export const INDIA_FLAG_COLORS = {
  saffron: "#FF9933",
  white: "#FFFFFF",
  green: "#138808",
  navy: "#000080",
} as const;
