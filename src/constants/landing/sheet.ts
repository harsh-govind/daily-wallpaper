import { GITHUB_REPO } from "@/constants/app/project";
import { API_ROUTES, ROUTES } from "@/constants/app/routes";
import { SITE_DOMAIN } from "@/constants/app/site";
import type { SheetNavItem, SheetStat } from "@/types/landing/sheet";
import type { SetupStep } from "@/types/shortcuts/setup";

export const SHEET_IDS = {
  how: "how",
  setup: "setup",
  sheets: "sheets",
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
    `Pick one of ${count} templates: today’s date, the days until your trip, your GitHub year. At 06:00 an Apple Shortcut fetches the new sheet and sets it as your wallpaper. You never touch it again.`,
  source: "Source on GitHub",
  facts: "Free · MIT licensed · Sign in with Google to save · Made for iPhone",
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
  curl: `curl -o today.png ${SITE_DOMAIN}${API_ROUTES.savedImage}/<id>`,
  whole: "yes, that is the whole product",
} as const;

export const SHEET_HOW_COPY = {
  label: "How it works",
  title: "Three steps. One of them is sleeping.",
  steps: [
    {
      mark: "1",
      title: "Pick a template",
      body: "Give it what it needs, a birthday or a date or a GitHub name. Sign in with Google and save. You get a personal link for your iPhone.",
    },
    {
      mark: "2",
      title: "Add the Shortcut",
      body: "Scan the code on your iPhone, tap Add Shortcut and paste your link. Apple Shortcuts downloads the image and sets it as your lock screen.",
    },
    {
      mark: "06:00",
      title: "Every day",
      body: "A daily automation runs the Shortcut while you sleep. The numbers move on by one day.",
    },
  ],
} as const;

export const SHEET_SETUP_COPY = {
  label: "Set it up",
  title: "One time, on your iPhone.",
  photoNote: "Your lock screen must be a Photo wallpaper.",
} as const;

export const SHEET_SETUP_NOTES: Partial<Record<SetupStep["id"], string>> = {
  install: "Your personal link shows up in Settings after you sign in.",
  use: "You get this step after you save a wallpaper.",
};

export const SHEET_TEMPLATES_COPY = {
  label: "Templates",
  title: (count: number) => `${count} ways to count a day.`,
  lead: (shown: number) =>
    `Each one is redrawn every day with today’s numbers. Below, ${shown} of them as the server drew them today.`,
  imageAlt: (name: string) => `${name} wallpaper, rendered for today`,
  spec: (width: number, height: number) => `PNG, ${width} × ${height}, refreshed daily`,
  needs: (needs: readonly string[]) => (needs.length ? `Needs: ${needs.join(", ")}` : "Needs nothing"),
  indexLabel: (count: number) => `All ${count}, in order`,
  open: "Open the templates →",
} as const;

export const SHEET_WHY_COPY = {
  label: "Why this one",
  title: "No app. Just an address.",
  body: "Your wallpaper lives at a URL that returns a fresh image each day. Open it in a browser and you will see today’s sheet.",
  urlBase: `${SITE_DOMAIN}${API_ROUTES.savedImage}/`,
  urlId: "your-wallpaper",
} as const;

export const SHEET_STATS: readonly SheetStat[] = [
  { value: "0", title: "Costs nothing.", body: "No trial, no paid tier." },
  { value: "0", title: "Apps to install.", body: "It runs on Apple Shortcuts, already on your iPhone." },
  { value: "1", title: "URL per wallpaper.", body: "Fetch it from anywhere, not only your phone.", signal: true },
  { value: "MIT", title: "Open source.", body: "Read the code, run your own, add a template." },
];

export const SHEET_ANSWERS_COPY = {
  label: "Answers",
  title: "Short and plain.",
} as const;

export const SHEET_CLOSING_COPY = {
  label: (sheet: number) => `Sheet ${sheet} is next`,
  title: "Set it up today and tomorrow’s sheet is on your lock screen.",
} as const;

export const SHEET_LINKS = {
  repo: GITHUB_REPO.url,
  templates: ROUTES.templates,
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

export const SHEET_STACK_COUNT = 7;
