import { ROUTES } from "@/constants/app/routes";

export const PAGE_CONTAINER_CLASS = "mx-auto flex w-full max-w-[1360px] flex-col px-[clamp(18px,3.5vw,40px)]";

export const LABEL_CLASS = "text-xs font-semibold tracking-[0.12em] uppercase";

export const NUMERAL_CLASS = "font-black tracking-[-0.045em] leading-[0.76]";

export const HEADER_NAV = [
  { href: ROUTES.templates, label: "Templates", authOnly: false },
  { href: ROUTES.wallpapers, label: "My wallpapers", authOnly: true },
  { href: ROUTES.guide, label: "Guide", authOnly: false },
] as const;

export const HEADER_COPY = {
  signIn: "Sign in",
  primaryNav: "Primary",
  dayOfYear: (day: number, total: number) => `Day ${day} of ${total}`,
} as const;

export const FOOTER_COPY = {
  madeWith: "Made with",
  love: "love",
  by: "by",
  privacy: "Privacy",
  terms: "Terms",
  guide: "Guide",
  templates: "Templates",
  buyMeACoffee: "Buy me a coffee",
  license: "MIT licensed",
} as const;

export const USER_MENU_COPY = {
  trigger: "Account menu",
  account: "Account",
  signedIn: "Signed in",
  wallpapers: "My wallpapers",
  settings: "Settings",
  signOut: "Sign out",
} as const;

export const THEME_TOGGLE_COPY = {
  toDark: "Switch to dark mode",
  toLight: "Switch to light mode",
} as const;

export const STATUS_COPY = {
  home: "Go home",
  notFoundCode: "404",
  notFoundTitle: "No sheet for this page",
  notFoundDescription: "This page doesn't exist, or the wallpaper was deleted.",
  errorCode: "Error",
  errorNumeral: "Err",
  errorTitle: "Something went wrong",
  errorDescription:
    "An unexpected error stopped this page from loading. Try again, and if it keeps happening, come back in a bit.",
  retry: "Try again",
} as const;

export const LIBRARY_COPY = {
  label: "My wallpapers",
  countLabel: (count: number) => (count === 1 ? "wallpaper saved" : "wallpapers saved"),
  title: "Your sheets, refreshed every day.",
  intro:
    "Your iPhone shows the one marked On your iPhone, and your computer the one marked On your desktop. Switch with Use on my iPhone or Use on my desktop, or edit one anytime. The change is picked up the next time your device updates.",
  guide: "Setup guide",
  refresh: "Refresh",
  create: "New wallpaper",
  emptyTitle: "No saved wallpapers yet",
  emptyBody:
    "Pick a template, make it yours and sign in with Google to save it. Your personal iPhone or desktop link then serves it every day.",
  emptyCta: "Browse templates",
  refreshed: "Refreshed daily",
  desktop: "Desktop",
  neverFetched: "Never fetched",
  fetched: (relative: string) => `Fetched ${relative}`,
  updated: (relative: string) => `Updated ${relative}`,
  fetches: (count: number) => `${count.toLocaleString("en-US")} ${count === 1 ? "fetch" : "fetches"}`,
  fetchOk: "Last fetch succeeded.",
  fetchFailed: "Last fetch failed.",
  copyLink: "Copy link",
  copied: "Copied",
  edit: "Edit",
  editAria: (name: string) => `Edit ${name}`,
  preview: (name: string) => `${name} preview`,
  more: "More actions",
  onIphone: "On your iPhone",
  useOnIphone: "Use on my iPhone",
  onDesktop: "On your desktop",
  useOnDesktop: "Use on my desktop",
  setup: "Set up on iPhone",
  setupAria: "Set up on iPhone with a QR code",
  setupDesktop: "Set up on desktop",
  setupDesktopAria: "Set up on your computer",
  rename: "Rename",
  duplicate: "Duplicate",
  fetchLog: "Fetch log",
  regenerate: "Regenerate link",
  delete: "Delete",
  cancel: "Cancel",
  index: (position: number) => String(position).padStart(2, "0"),
} as const;

export const FETCH_LOG_COPY = {
  title: "Fetch log",
  total: (count: number) => `${count.toLocaleString("en-US")} total`,
  showing: (shown: number) => `, showing the last ${shown}`,
  empty: "No fetches yet. Set it up on your iPhone or desktop to start.",
} as const;

export const RENAME_COPY = {
  title: "Rename wallpaper",
  description: "The link stays the same.",
  name: "Name",
  cancel: "Cancel",
  save: "Save",
} as const;

export const SETTINGS_COPY = {
  label: "Settings",
  title: "Account and defaults",
  memberSince: (date: string) => `Member since ${date}`,
  saved: "Saved",
  fetches: "Fetches",
  dataTitle: "Your data",
  dataDescription: "Download everything we store about you as a JSON file.",
  export: "Export data",
  sessionTitle: "Session",
  sessionDescription: "Sign out of Daily Wallpaper on this browser.",
  deleteTitle: "Delete account",
  deleteDescription: "Permanently remove your account and every saved wallpaper.",
  deleting: "Deleting…",
  cancel: "Cancel",
  deleteForever: "Delete forever",
  logout: "Log out",
  loggingOut: "Logging out…",
} as const;

export const CONTENT_COPY = {
  updated: (date: string) => `Updated ${date}`,
  sections: (count: number) => `${count} ${count === 1 ? "section" : "sections"}`,
  section: (position: number) => String(position).padStart(2, "0"),
} as const;
