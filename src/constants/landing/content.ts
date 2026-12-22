import type { LandingQuestion } from "@/types/landing/content";

export const LANDING_FAQ: LandingQuestion[] = [
  {
    question: "Is it free?",
    answer: "Yes, and open source. Saving a wallpaper needs a Google sign-in.",
  },
  {
    question: "How does it update by itself?",
    answer: "On iPhone, a daily Shortcuts automation downloads today’s image from your personal link and sets it. On a Mac or PC, a small updater you install with one command does the same every few hours.",
  },
  {
    question: "How do I switch wallpapers?",
    answer: "Open My wallpapers and press Use on iPhone or Use on computer. There’s nothing to set up again.",
  },
  {
    question: "Is my birthday stored?",
    answer: "Only with a wallpaper you save, and it’s deleted with it.",
  },
  {
    question: "Does it work on my Mac or PC?",
    answer: "Yes. Switch the preview to Computer in any template, then run one command in Terminal or PowerShell. Your computer and iPhone each keep their own wallpaper.",
  },
  {
    question: "Does it work on Android?",
    answer: "The images download anywhere, but automatic updates are built for iPhone, macOS and Windows.",
  },
];
