import { ROUTES } from "@/constants/app/routes";

export const PAGE_CONTAINER_CLASS = "mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8";

export const PAGE_TITLE_CLASS = "text-3xl leading-tight font-bold tracking-[-0.025em] text-balance sm:text-4xl";

export const SECTION_TITLE_CLASS = "text-2xl leading-tight font-bold tracking-[-0.02em] text-balance sm:text-3xl";

export const TEXT_LINK_CLASS =
  "rounded-sm font-medium text-foreground underline decoration-1 underline-offset-4 outline-none hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export const CARD_CLASS = "rounded-2xl border border-border bg-card";

export const HEADER_NAV = [
  { href: ROUTES.templates, label: "Templates", authOnly: false, menuOnMobile: false },
  { href: ROUTES.wallpapers, label: "My wallpapers", authOnly: true, menuOnMobile: false },
  { href: ROUTES.guide, label: "Setup guide", authOnly: false, menuOnMobile: true },
] as const;

export const HEADER_COPY = {
  signIn: "Sign in",
  primaryNav: "Primary",
  home: "Daily Wallpaper home",
} as const;

export const FOOTER_COPY = {
  madeBy: "Made by",
  nav: "Footer",
  privacy: "Privacy",
  terms: "Terms",
  guide: "Setup guide",
  templates: "Templates",
  buyMeACoffee: "Buy me a coffee",
  license: "Free and open source under the MIT license.",
} as const;

export const USER_MENU_COPY = {
  trigger: "Account menu",
  account: "Account",
  wallpapers: "My wallpapers",
  guide: "Setup guide",
  settings: "Settings",
  signOut: "Sign out",
} as const;

export const THEME_TOGGLE_COPY = {
  toDark: "Switch to dark mode",
  toLight: "Switch to light mode",
} as const;

export const STATUS_COPY = {
  home: "Go to homepage",
  templates: "Browse templates",
  notFoundCode: "404",
  notFoundTitle: "Page not found",
  notFoundDescription: "This page doesn't exist, or the wallpaper was deleted. You can start again from the templates.",
  errorCode: "Error",
  errorTitle: "Something went wrong",
  errorDescription:
    "An unexpected error stopped this page from loading. Try again, and if it keeps happening, come back in a bit.",
  retry: "Try again",
} as const;

export const LIBRARY_COPY = {
  title: "My wallpapers",
  intro: "Choose which wallpaper each device shows. Changes appear the next time that device updates.",
  create: "New wallpaper",
  devicesTitle: "On your devices",
  listTitle: "All wallpapers",
  count: (count: number) => `${count} saved`,
  emptyTitle: "Create your first wallpaper",
  emptyBody: "Pick a template, add your details and save it. It will show up here, ready to put on your iPhone or computer.",
  emptyCta: "Browse templates",
  refresh: "Refresh status",
  neverFetched: "Not updated yet",
  fetched: (relative: string) => `Updated ${relative}`,
  fetchFailed: (relative: string) => `Last update failed ${relative}`,
  copyLink: "Copy image link",
  copyFailed: "Couldn't copy the link. Try again.",
  edit: "Edit",
  editAria: (name: string) => `Edit ${name}`,
  preview: (name: string) => `${name} preview`,
  more: (name: string) => `More actions for ${name}`,
  rename: "Rename…",
  duplicate: "Duplicate",
  fetchLog: "Update history…",
  regenerate: "Replace image link…",
  regenerateConfirm: "Replace link",
  delete: "Delete…",
  deleteConfirm: "Delete wallpaper",
  cancel: "Cancel",
} as const;

export const LIBRARY_DEVICE_COPY = {
  iphone: {
    label: "iPhone",
    active: "On your iPhone",
    use: "Use on iPhone",
    setup: "Set up iPhone",
    setupAgain: "Set up again",
    emptyTitle: "No iPhone wallpaper yet",
    emptyBody: "Save any template and it will appear here.",
  },
  desktop: {
    label: "Computer",
    active: "On your computer",
    use: "Use on computer",
    setup: "Set up computer",
    setupAgain: "Set up again",
    emptyTitle: "No computer wallpaper yet",
    emptyBody: "Open any template and switch the preview to Computer.",
  },
} as const;

export const FETCH_LOG_COPY = {
  title: "Update history",
  total: (count: number) => `${count.toLocaleString("en-US")} ${count === 1 ? "update" : "updates"}`,
  showing: (shown: number) => `, showing the last ${shown}`,
  empty: "No updates yet. Set it up on your iPhone or computer to start.",
  ok: "Updated",
  failed: "Failed",
} as const;

export const RENAME_COPY = {
  title: "Rename wallpaper",
  description: "Your devices keep showing it. Only the name changes.",
  name: "Name",
  cancel: "Cancel",
  save: "Save name",
} as const;

export const SETTINGS_COPY = {
  title: "Settings",
  summary: (saved: number, updates: string, since: string) =>
    `${saved} ${saved === 1 ? "wallpaper" : "wallpapers"} saved, ${updates} updates delivered. Member since ${since}.`,
  dataTitle: "Your data",
  dataDescription: "Download everything we store about you as a JSON file.",
  export: "Download my data",
  sessionTitle: "Sign out",
  sessionDescription: "Sign out of Daily Wallpaper on this browser.",
  deleteTitle: "Delete account",
  deleteDescription: "Permanently remove your account and every saved wallpaper.",
  deleteAction: "Delete account…",
  deleting: "Deleting…",
  cancel: "Cancel",
  deleteForever: "Delete account",
  logout: "Sign out",
  loggingOut: "Signing out…",
} as const;

export const CONTENT_COPY = {
  updated: (date: string) => `Updated ${date}`,
  contents: "On this page",
} as const;
