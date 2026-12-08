export const ROUTES = {
  landing: "/",
  templates: "/templates",
  wallpapers: "/wallpapers",
  settings: "/settings",
} as const;

export const API_ROUTES = {
  templatesBase: "/api/templates",
  templateVersion: "v1",
  wallpapers: "/api/wallpapers",
  savedImage: "/api/w",
} as const;

export const PUBLIC_ROUTES = [
  ROUTES.landing,
  ROUTES.templates,
] as const;

export const PROTECTED_ROUTES = [
  ROUTES.wallpapers,
  ROUTES.settings,
] as const;

export const AUTH_REDIRECTS = {
  afterSignIn: ROUTES.templates,
  afterSignOut: ROUTES.landing,
  unauthenticated: ROUTES.landing,
} as const;
