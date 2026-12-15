import type { MorningPanel, MorningStepCopy } from "@/types/landing/morning";

export const MORNING_TEMPLATE_SLUG = "year-progress";

export const MORNING_SECTION_ID = "how-it-works";

export const MORNING_TITLE = "Set it once. It changes while you sleep.";

export const MORNING_FOOTNOTE = "Needs a Photo lock screen. Setup takes about 20 seconds: scan, add, allow.";

export const MORNING_STEPS: readonly MorningStepCopy[] = [
  { time: "05:57", body: "You’re asleep. Your lock screen still shows yesterday." },
  { time: "06:00", body: "iOS runs one Shortcut. It fetches your wallpaper’s URL." },
  { time: "06:00", body: "The image is drawn fresh for today, in your time zone." },
  { time: "06:01", body: "Your lock screen is today’s. You never opened an app." },
];

export const MORNING_STEP_INDEX = {
  bannerFrom: 1,
  bannerUntil: 2,
  reveal: 2,
  push: 3,
} as const;

export const MORNING_TITLE_ID = "morning-title";

export const MORNING_PANELS: readonly MorningPanel[] = [
  { kind: "before", time: "05:57", steps: [0] },
  { kind: "running", time: "06:00", steps: [1, 2] },
  { kind: "after", time: "06:01", steps: [3] },
];

export const MORNING_BANNER = {
  app: "Shortcuts",
  when: "now",
  body: "Running your automation",
} as const;

export const MORNING_PUSH = {
  scale: 1.8,
  ringPitchRatio: 0.57,
  labelGapPitchRatio: 0.28,
} as const;

export const MORNING_OBSERVER = {
  stepRootMargin: "-50% 0px -50% 0px",
  prefetchRootMargin: "0px 0px -30% 0px",
} as const;

export const MORNING_YEAR_TURN = {
  lastDay: "12-31",
  firstDay: "01-01",
} as const;

export const MORNING_CLOCK_FONT_PT = 96;

export const MORNING_CHROME_PT = {
  bannerInset: 10,
  bannerRadius: 24,
  bannerPadding: 13,
  bannerIcon: 38,
  bannerIconRadius: 9,
  bannerGap: 11,
  bannerTitle: 15,
  bannerMeta: 13,
  labelFont: 40,
} as const;

export const MORNING_PHONE_LABEL = (day: number) =>
  `An iPhone lock screen showing the Year Progress wallpaper. At 05:57 it still shows yesterday. At 06:00 a Shortcut sets today’s, and the view moves in on the new dot, day ${day}.`;

export const MORNING_PANEL_LABELS = {
  before: "Lock screen at 05:57, still showing yesterday’s Year Progress wallpaper.",
  running: "Lock screen at 06:00 with a Shortcuts banner: Running your automation.",
  after: (day: number) => `Lock screen at 06:01 showing today’s Year Progress wallpaper, with day ${day} ringed.`,
} as const;
