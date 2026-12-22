import { GITHUB_REPO } from "@/constants/app/project";
import { ROUTES } from "@/constants/app/routes";
import { DESKTOP_UPDATER } from "@/constants/shortcuts/desktop";

export const HOME_LINKS = {
  templates: ROUTES.templates,
  guide: ROUTES.guide,
  desktopGuide: `${ROUTES.guide}/auto-change-desktop-wallpaper-daily`,
  repo: GITHUB_REPO.url,
  how: "#how-it-works",
} as const;

export const HOME_LOCALE = "en-US";

export const HERO_SLUGS = { left: "sun-dial", main: "month-calendar", right: "year-progress" } as const;

export const HERO_COPY = {
  title: "A wallpaper that updates itself every day",
  lead: "Pick a design like a countdown, a calendar or your year in dots. It redraws with today’s numbers and sets itself on your iPhone, Mac or PC.",
  how: "See how it works",
  facts: "Free and open source. No app to install.",
  linkCopied: "Link copied. Paste it into your browser.",
  demoLabel: "Preview another day",
  phoneAlt: (date: string) => `iPhone lock screen with the Month Calendar wallpaper for ${date}`,
  computerAlt: (date: string) => `Computer desktop with the Month Calendar wallpaper for ${date}`,
  days: [
    { id: "yesterday", label: "Yesterday", offset: -1 },
    { id: "today", label: "Today", offset: 0 },
    { id: "tomorrow", label: "Tomorrow", offset: 1 },
  ],
} as const;

export const HOW_COPY = {
  title: "How it works",
  guide: "Read the full setup guide",
  updateTime: "6:00 AM",
  updateRepeat: "Every day",
  steps: [
    { id: "pick", title: "Pick a template", body: "Calendars, countdowns, habits, weather, art and more." },
    { id: "personalize", title: "Make it yours", body: "Add your dates, choose a style and watch the preview change as you go." },
    { id: "automate", title: "Set it up once", body: "We walk you through it on your iPhone, Mac or PC. After that, a new wallpaper arrives every day." },
  ],
} as const;

export const HOW_PICK_SLUGS = ["countdown", "life-calendar", "moon", "goal-pace"] as const;

export const HOW_PRESET_IDS = ["midnight", "sunset", "northern", "blush", "dune", "paper"] as const;

export const FEATURED_SLUGS = [
  "year-progress",
  "countdown",
  "month-calendar",
  "life-calendar",
  "github",
  "quotes",
  "moon",
  "streak",
  "sun-dial",
  "week-ahead",
] as const;

/** Full rows on each device: five phones or three computer screens across. */
export const FEATURED_COUNT = { iphone: 10, desktop: 9 } as const;

export const FEATURED_COPY = {
  title: "Popular templates",
  all: (count: number) => `See all ${count} templates`,
} as const;

export const DEVICES_COPY = {
  title: "Works on your phone and your computer",
  lead: "Each device keeps its own wallpaper, and you can switch any time without setting it up again.",
  items: [
    {
      id: "iphone",
      title: "iPhone",
      body: "Uses Apple’s Shortcuts app. A daily automation changes your lock screen each morning.",
      link: "iPhone setup guide",
      href: HOME_LINKS.guide,
    },
    {
      id: "desktop",
      title: "Mac and Windows",
      body: `Paste one command, once. Your desktop then updates when you log in and every ${DESKTOP_UPDATER.refreshEveryHours} hours.`,
      link: "Computer setup guide",
      href: HOME_LINKS.desktopGuide,
    },
  ],
  sample: { slug: "year-progress", display: "macbookair13", position: "center" },
  sampleLabel: "Year Progress wallpaper on a MacBook Air desktop",
} as const;

export const FAQ_COPY = { title: "Common questions" } as const;

export const CLOSING_COPY = {
  title: "Wake up to a new wallpaper tomorrow",
  body: "Try any template without an account. Sign in only when you want to save it.",
} as const;
