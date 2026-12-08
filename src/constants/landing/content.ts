import { CalendarClock, Fingerprint, Layers, Link2, Palette, Smartphone } from "lucide-react";

import type { LandingFeature, LandingQuestion, LandingStep } from "@/types/landing/content";

export const LANDING_SHOWCASE = [
  "year-progress",
  "life-calendar",
  "github",
  "moon",
  "daily-pattern",
] as const;

export const LANDING_STEPS: LandingStep[] = [
  {
    title: "Pick a template",
    body: "Life calendars, year progress, GitHub streaks, moon phases, countdowns and more.",
  },
  {
    title: "Make it yours",
    body: "Choose your iPhone model, colors, backgrounds and what to show. The preview updates as you go.",
  },
  {
    title: "Copy the link",
    body: "Save it and paste its link into a daily Shortcut automation. Your lock screen refreshes itself every morning.",
  },
];

export const LANDING_FEATURES: LandingFeature[] = [
  {
    icon: CalendarClock,
    title: "Updates every day",
    body: "Each link renders fresh for today in your time zone, so progress, streaks and countdowns stay current.",
  },
  {
    icon: Smartphone,
    title: "Fits your iPhone",
    body: "Sized for every recent iPhone with safe zones around the clock and widgets, so nothing gets covered.",
  },
  {
    icon: Palette,
    title: "Styles that look good",
    body: "Gradients, glows, patterns and grain, with a frosted panel that keeps the content readable.",
  },
  {
    icon: Link2,
    title: "One permanent link",
    body: "Edit a saved wallpaper anytime and the same link picks up the change. No need to touch your Shortcut.",
  },
  {
    icon: Layers,
    title: "Fetch history",
    body: "See when your phone last fetched each wallpaper and whether it worked.",
  },
  {
    icon: Fingerprint,
    title: "Private by default",
    body: "Links are random and can be regenerated anytime. Nothing about you is shown on the image unless you add it.",
  },
];

export const LANDING_FAQ: LandingQuestion[] = [
  {
    question: "Is it free?",
    answer: "Yes. Sign in with Google to save wallpapers and get permanent links. Browsing and downloading need no account.",
  },
  {
    question: "How does the wallpaper update by itself?",
    answer:
      "iOS Shortcuts can run a daily automation that downloads an image from a URL and sets it as your lock screen. Your saved wallpaper's link always returns today's version.",
  },
  {
    question: "Does it work on Android?",
    answer:
      "The images are designed for iPhone lock screens, but you can download them on any device. Automatic updates depend on an automation app that can set wallpapers from a URL.",
  },
  {
    question: "What happens if I change a saved wallpaper?",
    answer: "The link stays the same and starts serving the new version on the next fetch.",
  },
  {
    question: "Someone has my link. What do I do?",
    answer: "Open the wallpaper's menu in My wallpapers and choose Regenerate link. The old link stops working right away.",
  },
];

export const LANDING_SHOWCASE_TILT = [
  "-rotate-6 translate-y-8",
  "-rotate-3 translate-y-2",
  "z-10 scale-110",
  "rotate-3 translate-y-2",
  "rotate-6 translate-y-8",
] as const;
