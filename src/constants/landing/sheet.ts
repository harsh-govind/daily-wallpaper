import { GITHUB_REPO } from "@/constants/app/project";
import { DESKTOP_UPDATER } from "@/constants/shortcuts/desktop";
import { API_ROUTES, ROUTES } from "@/constants/app/routes";
import { SITE_DOMAIN } from "@/constants/app/site";
import type { SheetNavItem, SheetStat } from "@/types/landing/sheet";

export const SHEET_IDS = {
  how: "how",
  sheets: "sheets",
  desktop: "desktop",
  why: "why",
  answers: "answers",
} as const;

export const SHEET_LOCALE = "en-GB";

export const NEEDS_LABEL_OVERRIDES: Record<string, string> = {
  "Started on": "start date",
};

export const SHEET_HERO_HHMM = "06:00";

export const SHEET_HERO_SLUG = "month-calendar";

export const SHEET_FEATURED_SLUGS = [
  "year-progress",
  "countdown",
  "github",
  "life-calendar",
  "day-progress",
  "streak",
  "time-together",
  "week-ahead",
] as const;

export const SHEET_NAV: readonly SheetNavItem[] = [
  { label: "How it works", href: `#${SHEET_IDS.how}` },
  { label: "Templates", href: `#${SHEET_IDS.sheets}` },
  { label: "Desktop", href: `#${SHEET_IDS.desktop}` },
  { label: "Answers", href: `#${SHEET_IDS.answers}` },
];

export const SHEET_HEADER_COPY = {
  nav: "Main",
  github: "GitHub",
  githubAria: (stars: string | null) =>
    stars ? `Daily Wallpaper on GitHub, ${stars} stars` : "Daily Wallpaper on GitHub",
  signIn: "Sign in",
  toDark: "Switch to dark theme",
  toLight: "Switch to light theme",
  stamp: (date: string, sheet: number) => `${date} · Sheet ${sheet}`,
} as const;

export const SHEET_HERO_COPY = {
  dayOf: (day: number, total: number) => `Day ${day} of ${total}`,
  title: "A lock screen that turns its own page every day.",
  lead: (count: number) =>
    `${count} templates. One Apple Shortcut. A fresh lock screen at 06:00, every day, and on your Mac or PC too.`,
  source: "Source on GitHub",
  facts: "Free · Open source · iPhone, Mac & Windows",
  yearStart: "1 Jan",
  yearEnd: "31 Dec",
  behind: (percent: string, year: number) => `${percent}% of ${year} is behind you`,
  phoneLabel: (date: string) => `iPhone lock screen showing the Month Calendar wallpaper for ${date}`,
  caption: (day: number) => `Fig. Month Calendar at 06:00 today, over yesterday’s sheet ${day}`,
} as const;

export const SHEET_TEAR_COPY = {
  tear: "tear here at 06:00 →",
  title: "Tomorrow’s sheet is already printed.",
  next: (date: string, day: number) => `${date}, day ${day}. Your phone picks it up at 06:00.`,
  struck: "17 days until Tokyo",
  current: "16 days until Tokyo",
} as const;

export const SHEET_HOW_COPY = {
  label: "How it works",
  title: "Three steps. One of them is sleeping.",
  guide: "Full setup guide →",
  steps: [
    {
      mark: "1",
      title: "Pick a template",
      body: "Fill in a date or a name, then save.",
    },
    {
      mark: "2",
      title: "Add the Shortcut",
      body: "Add it on your iPhone and paste your link. On a computer, run one command.",
    },
    {
      mark: "06:00",
      title: "Every day",
      body: "Your lock screen updates while you sleep.",
    },
  ],
} as const;

export const SHEET_TEMPLATES_COPY = {
  label: "Templates",
  title: (count: number) => `${count} ways to count a day.`,
  lead: "Each one redrawn with today’s numbers.",
  imageAlt: (name: string) => `${name} wallpaper, rendered for today`,
  needs: (needs: readonly string[]) => (needs.length ? `Needs: ${needs.join(", ")}` : "Needs nothing"),
  open: (count: number) => `See all ${count} →`,
} as const;

export const SHEET_DESKTOP_SAMPLE = {
  slug: "year-progress",
  display: "macbookair13",
  position: "center",
} as const;

export const SHEET_DESKTOP_COPY = {
  label: "Desktop",
  title: "Your desk gets a sheet too.",
  lead: "Every template also renders for a Mac or PC display, with the content kept clear of the menu bar, dock and desktop icons.",
  imageLabel: (name: string) => `${name} wallpaper on a MacBook Air desktop, rendered for today`,
  points: [
    {
      title: "Pick your display",
      body: "MacBook, iMac, Studio Display, 1080p, 1440p, 4K or ultrawide. Put the content left, center or right.",
    },
    {
      title: "Run one command",
      body: "Paste it into Terminal or PowerShell once. No app, no admin rights, no permission prompts.",
    },
    {
      title: `Every ${DESKTOP_UPDATER.refreshEveryHours} hours`,
      body: "Your desktop refreshes at login and through the day. Your iPhone and desktop each keep their own pick.",
    },
  ],
  commands: [
    { platform: "macOS", command: `curl -fsSL ${SITE_DOMAIN}${API_ROUTES.deviceImage}/…/install/macos | bash` },
    { platform: "Windows", command: `irm ${SITE_DOMAIN}${API_ROUTES.deviceImage}/…/install/windows | iex` },
  ],
  guide: "Desktop setup guide →",
} as const;

export const SHEET_WHY_COPY = {
  label: "Why this one",
  title: "No app. Just an address.",
  urlBase: `${SITE_DOMAIN}${API_ROUTES.savedImage}/`,
  urlId: "your-wallpaper",
} as const;

export const SHEET_STATS: readonly SheetStat[] = [
  { value: "0", title: "Cost" },
  { value: "0", title: "Apps to install" },
  { value: "1", title: "Link per device", signal: true },
  { value: "MIT", title: "Open source" },
];

export const SHEET_ANSWERS_COPY = {
  label: "Answers",
  title: "Short and plain.",
} as const;

export const SHEET_CLOSING_COPY = {
  label: (sheet: number) => `Sheet ${sheet} is next`,
  title: "Tomorrow’s sheet could be on your lock screen.",
} as const;

export const SHEET_LINKS = {
  repo: GITHUB_REPO.url,
  templates: ROUTES.templates,
  guide: ROUTES.guide,
  desktopGuide: `${ROUTES.guide}/auto-change-desktop-wallpaper-daily`,
} as const;

export const SHEET_LABEL_CLASS = "text-xs font-semibold tracking-[0.12em] uppercase text-muted-foreground";

export const SHEET_NUMERAL_CLASS = "font-black tracking-[-0.045em] leading-[0.76]";

export const SHEET_SECTION_TITLE_CLASS =
  "text-[clamp(32px,3.4vw,44px)] leading-none font-extrabold tracking-[-0.04em] text-balance";

export const SHEET_CONTAINER_CLASS = "mx-auto w-full max-w-[1360px] px-[clamp(18px,3.5vw,40px)]";

export const SHEET_BUTTON_CLASSES = {
  primary:
    "inline-flex items-center gap-3 bg-signal px-7 py-[18px] text-[17px] font-bold text-signal-foreground transition-transform duration-150 outline-offset-4 focus-visible:outline-2 focus-visible:outline-foreground pointer-fine:hover:-translate-y-0.5",
  secondary:
    "inline-flex items-center gap-2.5 border-2 border-foreground px-6 py-4 text-[17px] font-bold text-foreground transition-transform duration-150 outline-offset-4 focus-visible:outline-2 focus-visible:outline-foreground pointer-fine:hover:-translate-y-0.5",
  link: "underline decoration-1 underline-offset-[3px] outline-offset-4 focus-visible:outline-2 focus-visible:outline-foreground pointer-fine:hover:text-signal",
} as const;

export const SHEET_STACK_TIMELINE = "--sheet-stack";

export const SHEET_STACK_PIN_RATIO = 0.6;

export const SHEET_STACK_COUNT = 8;
