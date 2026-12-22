export const ROUTES = {
  landing: "/",
  templates: "/templates",
  wallpapers: "/wallpapers",
  settings: "/settings",
  guide: "/guide",
  privacy: "/privacy",
  terms: "/terms",
  share: "/share",
  iphoneLink: "/iphone",
} as const;

export const API_ROUTES = {
  templatesBase: "/api/templates",
  templateVersion: "v1",
  wallpapers: "/api/wallpapers",
  profile: "/api/profile",
  profileExport: "/api/profile/export",
  profileDeviceLink: "/api/profile/device-link",
  savedImage: "/api/w",
  deviceImage: "/api/d",
  desktopSegment: "desktop",
  desktopInstallSegment: "install",
  photos: "/api/photos",
  shortcutFile: "/api/shortcut",
  shortcutFileV2: "/api/shortcut/v2",
  projectStars: "/api/project/stars",
} as const;

export const PUBLIC_ROUTES = [
  ROUTES.landing,
  ROUTES.templates,
  ROUTES.guide,
  ROUTES.privacy,
  ROUTES.terms,
] as const;

export const PROTECTED_ROUTES = [
  ROUTES.wallpapers,
  ROUTES.settings,
] as const;

export const PROTECTED_API_ROUTES = [API_ROUTES.wallpapers, API_ROUTES.profile, API_ROUTES.photos] as const;

export const AUTH_REDIRECTS = {
  afterSignIn: ROUTES.templates,
  afterSignOut: ROUTES.landing,
  unauthenticated: ROUTES.landing,
} as const;
