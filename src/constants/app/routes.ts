export const ROUTES = {
  landing: "/",
  home: "/home",
  settings: "/settings",
} as const;

export const API_ROUTES = {
  githubWallpaperV1: "/api/templates/github/v1",
} as const;

export const PUBLIC_ROUTES = [
  ROUTES.landing,
] as const;

export const PROTECTED_ROUTES = [
  ROUTES.home,
  ROUTES.settings,
] as const;

export const AUTH_REDIRECTS = {
  afterSignIn: ROUTES.home,
  afterSignOut: ROUTES.landing,
  unauthenticated: ROUTES.landing,
} as const;
