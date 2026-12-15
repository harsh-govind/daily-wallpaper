import { Clock3, Globe, Smartphone, type LucideIcon } from "lucide-react";

import { GITHUB_REPO } from "@/constants/app/project";
import { API_ROUTES, ROUTES } from "@/constants/app/routes";
import { SITE_DOMAIN } from "@/constants/app/site";
import { SETUP_STEPS } from "@/constants/shortcuts/setup";
import type { ShortcutBlock, ShortcutTickState, WallColumns } from "@/types/landing/sections";
import type { SetupStep } from "@/types/shortcuts/setup";

export const SECTION_IDS = {
  wall: "templates",
  shortcut: "one-url",
  setup: "setup",
  answers: "answers",
  maker: "made-in-public",
  signOff: "sign-off",
} as const;

export const TODAY_WALL_COPY = {
  title: (date: string) => `Every template, rendered this morning for ${date}.`,
  lead: (count: number) =>
    `${count} live templates, each one drawn by this server for today’s date. Open one to make it yours.`,
  needsPrefix: "needs: ",
  needsNothing: "nothing",
  needsSeparator: ", ",
  imageAlt: (name: string) => `${name} wallpaper, rendered for today`,
  addTitle: (ordinal: string) => `Add the ${ordinal}.`,
  addLead: "A template is one folder: ",
  addPath: "src/services/templates/<slug>/",
  addTail: ". PRs welcome.",
} as const;

export const TODAY_WALL_DATE = {
  locale: "en-GB",
  format: { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" },
} as const satisfies { locale: string; format: Intl.DateTimeFormatOptions };

export const TODAY_WALL_COLUMNS: WallColumns = { base: 2, sm: 3, lg: 6 };

export const TODAY_WALL_SPAN_VARS = {
  base: "--wall-span",
  sm: "--wall-span-sm",
  lg: "--wall-span-lg",
} as const;

export const TODAY_WALL_REPO_URL = `${GITHUB_REPO.url}/tree/main/src/services/templates`;

export const NEEDS_LABEL_OVERRIDES: Record<string, string> = {
  "Started on": "start date",
};

export const ORDINAL_LOCALE = "en-US";

export const ORDINAL_SUFFIXES: Record<Intl.LDMLPluralRule, string> = {
  zero: "th",
  one: "st",
  two: "nd",
  few: "rd",
  many: "th",
  other: "th",
};

export const SHORTCUT_SAMPLE_SLUG = "year-progress";

export const SHORTCUT_RUN_STEP_MS = 150;

export const SHORTCUT_BLOCKS: readonly ShortcutBlock[] = [
  { id: "trigger", title: "Time of Day", tokens: ["06:00", "Daily"] },
  { id: "fetch", title: "Get Contents of URL", tokens: [`${SITE_DOMAIN}${API_ROUTES.savedImage}/•••`], monoTokens: true },
  { id: "set", title: "Set Wallpaper Photo", tokens: ["Lock Screen"] },
];

export const SHORTCUT_BLOCK_ICONS: Record<ShortcutBlock["id"], LucideIcon> = {
  trigger: Clock3,
  fetch: Globe,
  set: Smartphone,
};

export const SHORTCUT_TICK_LABELS: Record<ShortcutTickState, string> = {
  pending: "Not run yet",
  active: "Running",
  done: "Done",
  failed: "Failed",
};

export const SHORTCUT_PREVIEW_HEIGHT = 32;

export const SHORTCUT_ACTIONS_COPY = {
  title: "The whole trick is one URL.",
  stackLabel: "The Daily Wallpaper Shortcut, as iOS shows it",
  run: "Run",
  running: "Running…",
  runAgain: "Run again",
  failed: "The server didn’t answer. Try again.",
  result: (status: number, type: string, size: string, kilobytes: number, ms: number | null) =>
    [String(status), type, size, `${kilobytes} KB`, ms === null ? null : `${ms} ms`].filter(Boolean).join(" · "),
  resultAnnouncement: (size: string, ms: number | null) =>
    ms === null ? `Fetched today’s ${size} PNG.` : `Fetched today’s ${size} PNG, rendered in ${ms} ms.`,
  previewAlt: "Today’s Year Progress wallpaper, fetched just now",
  paragraphs: [
    "Apps can’t change your lock screen. Shortcuts can. The URL returns a fresh PNG every day.",
    "I draw each wallpaper on the server for your date, in your time zone, and the Shortcut sets whatever comes back. There’s no app to install and nothing running in the background.",
  ],
  curlLead: "Every template answers the same way. Try one from a terminal:",
  curl: (url: string) => `curl -o today.png "${url}"`,
  copyCurl: "Copy the curl command",
  handlerLabel: "Read the route handler",
  handlerUrl: `${GITHUB_REPO.url}/blob/main/src/services/templates/handler.tsx`,
  licenceLabel: "MIT licence",
  licenceUrl: `${GITHUB_REPO.url}/blob/main/LICENSE`,
} as const;

export const SETUP_PANEL_COPY = {
  title: "Set it up.",
  photoNote: "Your lock screen must be a Photo wallpaper.",
  qrTitle: "Get the Shortcut",
  qrCaption: "Scan with your iPhone camera to get the Shortcut.",
  iosLead: "On this iPhone, tap to start:",
  inAppTitle: "Open this page in Safari to set it up.",
  inAppBody:
    "Shortcuts links and Google sign-in don’t work inside an app’s built-in browser. Tap the ••• menu and choose Open in Safari, or try the button.",
  openInSafari: "Open in Safari",
  copyLink: "Copy this page’s link",
  androidTitle: "The Shortcut is for iPhone.",
  androidBody:
    "On Android you can still download any wallpaper. Daily updates need an automation app that can set a wallpaper from a URL.",
} as const;

export const SETUP_STEP_ACTIONS: Partial<Record<SetupStep["id"], string>> = Object.fromEntries(
  SETUP_STEPS.flatMap((step) => ("action" in step ? [[step.id, step.action]] : [])),
);

export const SETUP_STEP_NOTES: Partial<Record<SetupStep["id"], string>> = {
  activate: "You get this code after you save a wallpaper.",
};

export const SAFARI_SCHEME_PREFIX = "x-safari-";

export const PLAIN_ANSWERS_COPY = {
  title: "Plain answers.",
} as const;

export const MAKER_NOTE_COPY = {
  title: "I built this alone in India, in public.",
  body: "Every template, the renderer and the Shortcut live in one public repository under the MIT licence. If a wallpaper looks wrong on your phone, open an issue and I’ll fix it.",
  shippedThisWeek: "Shipped this week",
  shippedRecently: "Shipped recently",
  empty: "The latest commits couldn’t load just now.",
  allCommits: "Every commit on GitHub",
  commitsUrl: `${GITHUB_REPO.url}/commits/main`,
  issuesUrl: `${GITHUB_REPO.url}/issues`,
  openIssue: "Open an issue",
} as const;

export const MAKER_AVATAR = {
  url: `https://github.com/${GITHUB_REPO.owner}.png?size=96`,
  size: 48,
} as const;

export const YEAR_BAR = {
  segments: 15,
  filled: "▓",
  empty: "░",
  line: (year: number, percent: string, bar: string) => `${year} is ${percent}% complete ${bar}`,
  percentLocale: "en-US",
} as const;

export const SIGN_OFF_COPY = {
  copyYearBar: "Copy the year bar",
  countdownLead: "Next refresh in",
  countdown: (time: string) => `Next refresh in ${time}`,
  zoneNote: (zone: string) => `06:00 in ${zone}`,
  hours: "h",
  minutes: "m",
  ctaHref: ROUTES.templates,
} as const;

export const COPY_BUTTON_COPY = {
  copied: "Copied",
  failed: "Couldn’t copy. Select the text instead.",
} as const;

export const TODAYS_COLOUR_COPY = {
  label: "Today’s colour: ",
} as const;

export const COUNTDOWN_ADVANCE_EM = 0.6;

export const MS_PER_MINUTE = 60_000;

export const BYTES_PER_KILOBYTE = 1024;

export const COPY_RESET_MS = 1600;
