import type { ContentDocument } from "@/types/content/document";

export const LEGAL_UPDATED = "December 22, 2026";

export const PRIVACY_POLICY: ContentDocument = {
  title: "Privacy",
  description: "What Daily Wallpaper stores, why, and how to remove it.",
  updated: LEGAL_UPDATED,
  sections: [
    {
      title: "What we store",
      bullets: [
        "Your Google account name, email address and profile picture, used to sign you in and show your account.",
        "The wallpapers you save: their names, template settings and time zone.",
        "Your defaults, such as iPhone model and time zone, and which wallpaper your iPhone and desktop links serve.",
        "Photos you add as a wallpaper background. Your browser removes location and camera details before uploading. We encrypt each photo with its own key and keep it in private storage at Cloudflare. Only our server holds the keys, and it uses them only to draw your wallpapers. Your photo shows in any wallpaper that uses it, so anyone with that wallpaper's image link or your device link can see it.",
        "A short fetch log for each saved wallpaper: when it was fetched, whether it worked, how long it took, and a coarse client label such as iOS Shortcuts. We keep the latest 50 entries per wallpaper.",
      ],
    },
    {
      title: "What we don't store",
      bullets: [
        "IP addresses are used briefly for rate limiting and are not saved with your wallpapers.",
        "We don't use advertising or third-party analytics trackers.",
        "We don't sell or share your data.",
      ],
    },
    {
      title: "Third-party services",
      paragraphs: [
        "Some templates show public data from services like GitHub, GitLab, LeetCode, Codeforces, Open-Meteo, Wikipedia and NOAA. When a wallpaper renders, our server requests that data using the values you entered, such as a public username or a city name. Your account details are never sent to these services.",
      ],
    },
    {
      title: "Your links",
      paragraphs: [
        "Each saved wallpaper gets a random, unguessable link. Anyone with the link can see the image, so treat it like a private URL. You can regenerate it at any time from My wallpapers, which immediately disables the old one.",
      ],
    },
    {
      title: "Export and deletion",
      paragraphs: [
        "You can download everything we store about you from Settings, Your data. Deleting your account from Settings permanently removes your profile, saved wallpapers, photos and fetch logs. You can also delete a single photo at any time from the editor. Its key is erased right away, which makes the stored file unreadable, and the file itself is then removed.",
      ],
    },
  ],
};

export const TERMS_OF_SERVICE: ContentDocument = {
  title: "Terms",
  description: "The ground rules for using Daily Wallpaper.",
  updated: LEGAL_UPDATED,
  sections: [
    {
      title: "Using the service",
      paragraphs: [
        "Daily Wallpaper lets you design lock screen wallpapers and fetch them from a link. You can use it for free for personal use. You're responsible for the content you put on your wallpapers.",
      ],
    },
    {
      title: "Fair use",
      bullets: [
        "Don't try to break, overload or scrape the service.",
        "Links and image renders are rate limited to keep the service fast for everyone.",
        "Each account can save up to 50 wallpapers.",
      ],
    },
    {
      title: "Availability",
      paragraphs: [
        "We work to keep links reliable, but the service is provided as is, without guarantees. Data from third-party services can be missing or delayed.",
      ],
    },
    {
      title: "Ending",
      paragraphs: [
        "You can delete your account at any time from Settings. We may suspend accounts that abuse the service.",
      ],
    },
  ],
};
