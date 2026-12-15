import type { LandingQuestion } from "@/types/landing/content";

export const LANDING_FAQ: LandingQuestion[] = [
  {
    question: "Is it free?",
    answer:
      "Yes, and the code is MIT licensed. Sign in with Google to save wallpapers and get permanent links. Browsing and downloading need no account.",
  },
  {
    question: "Do I need an account?",
    answer:
      "Not to look around or download. Every template previews and downloads without signing in. A saved link that refreshes every morning needs Google sign-in, because the server has to keep your settings behind that link.",
  },
  {
    question: "How does the wallpaper update by itself?",
    answer:
      "iOS Shortcuts can run a daily automation that downloads an image from a URL and sets it as your lock screen. Your saved wallpaper’s link always returns today’s version.",
  },
  {
    question: "Why 06:00?",
    answer:
      "It’s a suggestion. Pick any time when you create the automation. Each image is drawn for the date in your time zone, so any run after midnight gets that day’s wallpaper, and an early run means it’s ready before you pick up your phone.",
  },
  {
    question: "Does it drain my battery?",
    answer:
      "Not noticeably. Once a day the Shortcut downloads one PNG, usually 100 to 200\u00a0KB, and sets it as your lock screen. Nothing runs in the background between those runs.",
  },
  {
    question: "Is my birthday stored?",
    answer:
      "Only if you save a wallpaper that uses it. It’s kept with that wallpaper so the link can redraw it each day, and it’s deleted when you delete the wallpaper or your account. Typing it on this page only draws a preview. Share links round it to the Monday of that week, so a shared card never carries the real date.",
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
    answer:
      "Open the wallpaper’s menu in My wallpapers and choose Regenerate link. The old link stops working right away.",
  },
];
