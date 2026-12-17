import type { LandingQuestion } from "@/types/landing/content";

export const LANDING_FAQ: LandingQuestion[] = [
  {
    question: "Is it free?",
    answer: "Yes. It is free and the code is MIT licensed. Saving a wallpaper needs Google sign-in.",
  },
  {
    question: "Do I need an account?",
    answer:
      "Yes, to save. You sign in with Google so the server can keep your settings behind a link that stays the same. You can browse and preview every template first.",
  },
  {
    question: "How does the wallpaper update by itself?",
    answer:
      "iOS Shortcuts can run a daily automation that downloads an image from a URL and sets it as your lock screen. You paste your personal link once when you add the Shortcut, and it always returns today’s version of the wallpaper you picked.",
  },
  {
    question: "How do I switch to another wallpaper?",
    answer:
      "Open My wallpapers and press Use on my iPhone on the one you want. Your personal link serves it from the next run. Nothing to reinstall on the phone.",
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
    answer: "Your link stays the same and starts serving the new version on the next fetch.",
  },
  {
    question: "Someone has my link. What do I do?",
    answer:
      "For your personal iPhone link, press Regenerate link in Settings, then add the Shortcut again with the new link. For a single wallpaper’s link, choose Regenerate link in its menu in My wallpapers. The old link stops working right away.",
  },
];
