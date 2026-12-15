import type { ShareKind } from "@/types/share/card";

export const SHARE_IMAGE_SEGMENT = "card";

export const SHARE_DATE_PARAM = "d";

export const SHARE_X_INTENT_URL = "https://x.com/intent/post";

export const SHARE_X_INTENT_PARAMS = {
  text: "text",
  url: "url",
} as const;

export const SHARE_IMAGE_TYPE = "image/png";

export const SHARE_NUMBER_LOCALE = "en-US";

export const SHARE_STAT_COPY = {
  weekHeadline: (week: string) => `Week ${week}`,
  weekDetail: (total: string) => `of ${total}`,
  weekPost: (week: string, total: string) =>
    `I’m in week ${week} of ${total}. My lock screen redraws it every morning.`,
  graphHeadline: (username: string) => `@${username}`,
  graphDetail: (year: number) => `${year} in dots`,
  graphPost: (year: number) => `My ${year} on GitHub, one dot a day, on my lock screen.`,
  countdownHeadline: (days: number, formatted: string) => `${formatted} ${days === 1 ? "day" : "days"}`,
  countdownToday: "Today",
  countdownDetail: (date: string) => `to ${date}`,
  countdownPost: (headline: string, date: string) => `${headline} to ${date}, counted on my lock screen.`,
  alt: (headline: string, detail: string, template: string) =>
    `${headline} ${detail}: a ${template} wallpaper on an iPhone lock screen, from Daily Wallpaper`,
} as const;

export const SHARE_PAGE_COPY = {
  lead: {
    birthday: (template: string) =>
      `A ${template}: one dot for every week of a life. It redraws itself on this lock screen every morning.`,
    github: (template: string) =>
      `${template}: a year of commits as dots. It redraws itself on this lock screen every morning.`,
    countdown: (template: string) =>
      `A ${template}: the days left, drawn as dots. It redraws itself on this lock screen every morning.`,
  } satisfies Record<ShareKind, (template: string) => string>,
  cta: "Make your own",
  ctaNote: "Type your birthday, a GitHub username or a date. Trying it needs no account.",
  rounded: "Shared links round the birthday to the Monday of its week.",
  phoneLabel: (template: string) => `${template} wallpaper on an iPhone, with a live lock screen clock`,
  notFound: "Shared wallpaper",
} as const;

export const SHARE_SHEET_COPY = {
  copyImage: "Copy image",
  postOnX: "Post on X",
  copyLink: "Copy link",
  status: {
    idle: "",
    image: "Image copied. Paste it into your post.",
    link: "Link copied.",
    imageFailed: "This browser can’t copy images. Copy the link instead.",
    linkFailed: "Couldn’t copy the link.",
  },
  fetchFailed: "Card request failed",
} as const;
