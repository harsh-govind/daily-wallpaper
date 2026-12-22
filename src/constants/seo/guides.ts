import { DESKTOP_UPDATER } from "@/constants/shortcuts/desktop";
import { SHORTCUT_NAME } from "@/constants/shortcuts/setup";
import type { GuideArticle } from "@/types/seo/content";

export const GUIDES_UPDATED = "December 2026";

/**
 * Long-form guides under /guide/<slug>. Each one answers a question people search for
 * around auto-updating lock screens, and links back to the templates that solve it.
 */
export const GUIDE_ARTICLES: GuideArticle[] = [
  {
    slug: "auto-change-iphone-wallpaper-daily",
    label: "Change your wallpaper every day",
    title: "How to change your iPhone wallpaper automatically every day",
    description:
      "Use a free Shortcuts automation to set a fresh lock screen wallpaper every morning, without an app. Works on iOS 16 and later.",
    updated: GUIDES_UPDATED,
    sections: [
      {
        title: "How it works",
        paragraphs: [
          "iOS can't change your wallpaper on a schedule by itself, but the Shortcuts app that ships with every iPhone can. A personal automation runs at a time you choose, downloads an image and sets it as your lock screen, with no app running in the background.",
          "The image can come from anywhere. With Daily Wallpaper it comes from your own link, which renders a new image every day with that day's numbers: a life calendar with one more week filled in, the year's progress, tonight's moon, your GitHub streak or this week's weather.",
        ],
      },
      {
        title: "Before you start",
        bullets: [
          "Your lock screen must be a Photo wallpaper. Add one in Settings, Wallpaper, Add New Wallpaper, Photos, and pick any photo. Shortcuts can only replace a photo lock screen.",
          "Turn off Ask Before Running (Run Immediately on newer iOS), or the automation waits for you to tap a notification.",
        ],
      },
      {
        title: "The quick way",
        steps: [
          "Pick a template on Daily Wallpaper, customize it and save it.",
          `Press Set up on iPhone. Scan the code with your iPhone camera, or tap the buttons if you're on your phone, to add the free ${SHORTCUT_NAME} shortcut and paste your personal link.`,
          "Scan the last code to create the daily automation at 06:00. Every morning after that, the new wallpaper is already there.",
        ],
      },
      {
        title: "The manual way",
        steps: [
          "Open Shortcuts, go to Automation and tap New Automation.",
          "Choose Time of Day, set 06:00 and Daily, then pick Run Immediately so it never asks for confirmation.",
          "Tap New Blank Automation and add the Get Contents of URL action. Paste your wallpaper link.",
          "Add Set Wallpaper Photo, choose Lock Screen, expand it and turn off Show Preview and Crop to Subject.",
          "Tap Done, then run it once by hand to check it works.",
        ],
      },
      {
        title: "Want it to update more often?",
        paragraphs: [
          "Add more times to the same automation, or create a second one. Day Progress, Air Today and Week Ahead are worth refreshing a few times a day. Most templates only change once a day, so one morning run is enough.",
        ],
      },
    ],
    faq: [
      {
        question: "Can an iPhone change its wallpaper automatically?",
        answer: "Yes, with a Shortcuts personal automation. It's built into iOS, free, and doesn't need a third-party app.",
      },
      {
        question: "Does the automation drain the battery?",
        answer: "No. It runs for a second or two once a day: one small download and one wallpaper change.",
      },
      {
        question: "Does it change the home screen too?",
        answer: "The automation sets the lock screen. If your home screen uses the paired lock screen wallpaper, it follows along. Otherwise it keeps its own.",
      },
    ],
    templates: ["life-calendar", "year-progress", "daily-pattern", "quotes"],
  },
  {
    slug: "auto-change-desktop-wallpaper-daily",
    label: "Desktop wallpaper that updates",
    title: "How to change your Mac or Windows wallpaper automatically every day",
    description:
      "Set a fresh desktop wallpaper every few hours on macOS or Windows with one command. Free, no app, no admin rights.",
    updated: GUIDES_UPDATED,
    sections: [
      {
        title: "How it works",
        paragraphs: [
          "Every Daily Wallpaper template renders for a desktop display as well as an iPhone. Your account has a personal desktop link that always serves today's image of the wallpaper you picked for your computer.",
          `A small updater on your computer downloads that link every ${DESKTOP_UPDATER.refreshEveryHours} hours and when you log in, then sets it as your wallpaper. It's a few lines of script, not an app, and nothing runs in between.`,
        ],
      },
      {
        title: "Set it up",
        steps: [
          "Pick a template, switch the preview to Computer and choose your display: MacBook, iMac, Studio Display, 1080p, 1440p, 4K or ultrawide.",
          "Choose where the content sits, left, center or right, so it stays clear of your desktop icons. Save it.",
          "Press Set up on computer, then Use on computer.",
          "Pick macOS or Windows and copy the command. Paste it into Terminal on a Mac, or PowerShell on Windows, and run it once.",
        ],
      },
      {
        title: "What the command installs",
        bullets: [
          `On macOS: a LaunchAgent in your user account that runs at login and every ${DESKTOP_UPDATER.refreshEveryHours} hours. It sets the wallpaper on every display without any permission prompts.`,
          `On Windows: a scheduled task for your user, run at sign-in and every ${DESKTOP_UPDATER.refreshEveryHours} hours, hidden so no window flashes. No administrator rights needed.`,
          "Both keep only the latest image in a folder in your user account, and both can be removed with the uninstall command shown in Set up on computer.",
        ],
      },
      {
        title: "Switching wallpapers",
        paragraphs: [
          "Press Use on computer on any saved desktop wallpaper in My wallpapers. The updater picks it up on its next run, so you never run the command again. Your iPhone keeps its own pick.",
        ],
      },
    ],
    faq: [
      {
        question: "Does it work with several Spaces on a Mac?",
        answer:
          "macOS gives each Space its own wallpaper, and the updater sets the Space you're on. If you use several, turn on Show on all Spaces for your wallpaper in System Settings.",
      },
      {
        question: "Does it work on Linux?",
        answer: "Not automatically yet. You can download the image from the editor and set it by hand.",
      },
      {
        question: "Will it slow my computer down?",
        answer: "No. It runs for a second or two every few hours: one small download and one wallpaper change.",
      },
    ],
    templates: ["year-progress", "month-calendar", "github", "day-progress"],
  },
  {
    slug: "photos-cannot-be-set-on-the-selected-wallpaper",
    label: "Fix: Photos cannot be set",
    title: "Fix “Photos cannot be set on the selected wallpaper”",
    description:
      "Why the Set Wallpaper Photo shortcut fails with this error on iPhone, and the two-minute fix: switch to a plain Photo lock screen.",
    updated: GUIDES_UPDATED,
    sections: [
      {
        title: "Why it happens",
        paragraphs: [
          "The Set Wallpaper Photo action in Shortcuts can only replace a lock screen that already uses a single photo. If your current lock screen is Astronomy, Weather, Emoji, Collections, Color, Photo Shuffle or a Live Photo, Shortcuts refuses with “Photos cannot be set on the selected wallpaper”.",
        ],
      },
      {
        title: "The fix",
        steps: [
          "Open Settings, Wallpaper and tap Add New Wallpaper.",
          "Choose Photos (not Photo Shuffle) and pick any photo. It will be replaced on the next run.",
          "Tap Add, then Set as Wallpaper Pair.",
          "Long-press your lock screen and make sure the new photo lock screen is the one selected.",
          "Run the shortcut again by hand. It should now replace the photo.",
        ],
      },
      {
        title: "Still failing?",
        bullets: [
          "Focus modes can link a different lock screen. If a Focus is on, check which lock screen it uses, or make that one a photo too.",
          "In the Set Wallpaper Photo action, choose Lock Screen, or both screens, but not a specific wallpaper that has since been deleted.",
          "If you recently updated iOS, open the shortcut, remove the Set Wallpaper Photo action and add it again.",
        ],
      },
    ],
    templates: ["life-calendar", "year-progress", "moon", "countdown"],
  },
  {
    slug: "wallpaper-shortcut-not-working",
    label: "Shortcut not updating?",
    title: "Wallpaper shortcut not updating? How to fix it",
    description:
      "The daily wallpaper automation didn't run, asks before running, or sets a cropped or blurry image. Every common cause, and the fix.",
    updated: GUIDES_UPDATED,
    sections: [
      {
        title: "The wallpaper didn't change at all",
        bullets: [
          "Check the automation is on: Shortcuts, Automation, tap it and make sure it's enabled and set to Run Immediately.",
          "If the phone was off or had no connection at 06:00, that day's run is skipped. Run the shortcut by hand, or add a second time later in the morning.",
          "On Daily Wallpaper, open My wallpapers and open Update history from the menu next to the wallpaper. No update means the automation didn't run. An error means a field needs fixing, like a missing GitHub username.",
        ],
      },
      {
        title: "It asks before running every day",
        bullets: [
          "Edit the automation and choose Run Immediately instead of Run After Confirmation.",
          "Turn off Notify When Run if you don't want the banner.",
          "In the Set Wallpaper Photo action, turn off Show Preview. With it on, iOS asks you to confirm every time.",
        ],
      },
      {
        title: "The image is cropped, zoomed or blurry",
        bullets: [
          "Turn off Crop to Subject in the Set Wallpaper Photo action.",
          "Long-press the lock screen, tap Customize and turn off Perspective Zoom or Legibility Blur.",
          "Pick your exact iPhone model in the template so the image matches your screen pixel for pixel.",
        ],
      },
      {
        title: "The wrong lock screen changes",
        paragraphs: [
          "Shortcuts replaces whichever lock screen is currently selected. If you swap lock screens or use Focus modes, the wallpaper lands on whichever is active at 06:00. Keep one photo lock screen as your daily one.",
        ],
      },
      {
        title: "It shows yesterday's date",
        paragraphs: [
          "The image is drawn for your time zone. Set it in Settings on Daily Wallpaper and apply it to your saved wallpapers, so a run just after midnight gets the new day.",
        ],
      },
    ],
    templates: ["year-progress", "life-calendar", "github"],
  },
  {
    slug: "life-in-weeks",
    label: "Your life in weeks",
    title: "Your life in weeks: what a life calendar is and how to read one",
    description:
      "A 90-year life is about 4,700 weeks. Where the life-in-weeks grid comes from, how to read it, and how to keep one on your lock screen.",
    updated: GUIDES_UPDATED,
    sections: [
      {
        title: "Roughly 4,700 weeks",
        paragraphs: [
          "Draw every week of a 90-year life as a small box and you get a grid of about 52 columns and 90 rows, around 4,700 boxes. Fill in the weeks you've lived, and your whole life fits on a single page, or a single phone screen.",
          "The idea was popularized by Tim Urban's 2014 Wait But Why post “Your Life in Weeks”. Oliver Burkeman's book Four Thousand Weeks made the number famous again in 2021.",
        ],
      },
      {
        title: "How to read it",
        bullets: [
          "Each row is one year of your life, and each dot in it a week.",
          "Filled dots are behind you, empty ones ahead. Today's week is highlighted.",
          "Color your eras (school, university, career, retirement) to see how big each chapter really is.",
          "Switch to months (about 1,080) or years (90) if weeks feel too fine-grained.",
        ],
      },
      {
        title: "Why put it on your lock screen",
        paragraphs: [
          "A poster on the wall fades into the background in a week. A lock screen you look at dozens of times a day, with a new dot filling in every Monday, keeps the point fresh: the weeks are finite, so spend this one on something that matters.",
          "It also works the other way. Seeing how many weeks are still empty is encouraging. There's plenty of time to start something.",
        ],
      },
    ],
    faq: [
      {
        question: "How many weeks are in a 90-year life?",
        answer: "4,696 weeks, counting leap years. Most life calendars round it to about 4,700, or draw 52 × 90 = 4,680.",
      },
      {
        question: "How many weeks have I lived?",
        answer: "Your age in days divided by 7. A 30-year-old has lived about 1,565 weeks. The life calendar template works it out from your birthday.",
      },
      {
        question: "Is a life calendar depressing?",
        answer: "Most people find it motivating rather than grim. It's the same idea as the Stoic memento mori: remembering time is short so you use it well.",
      },
    ],
    templates: ["life-calendar", "life-numbers", "time-together", "year-progress"],
  },
  {
    slug: "memento-mori-wallpaper",
    label: "Memento mori wallpaper",
    title: "Memento mori wallpaper: a Stoic reminder on your lock screen",
    description:
      "Memento mori, “remember you will die”, as a lock screen that changes every day: a life calendar, a daily Stoic quote, or both.",
    updated: GUIDES_UPDATED,
    sections: [
      {
        title: "What memento mori means",
        paragraphs: [
          "Memento mori is Latin for “remember that you will die”. The Stoics used it not as something morbid but as a focus tool. Marcus Aurelius wrote “You could leave life right now. Let that determine what you do and say and think.”",
          "A phone is the perfect place for it: you look at your lock screen more than anything else in the day.",
        ],
      },
      {
        title: "Three ways to set one up",
        bullets: [
          "Life Calendar: every week of your life as a dot, with the lived weeks filled in. The most direct memento mori there is.",
          "Quotes: a different Stoic or memento mori line every day, from Marcus Aurelius, Seneca and Epictetus.",
          "Time Together: the visits you probably have left with a parent or friend. Memento mori, pointed at the people you love.",
        ],
      },
      {
        title: "Why a wallpaper that updates",
        paragraphs: [
          "A static memento mori image stops registering after a few days. A wallpaper that changes, with a new quote each morning or one more week filled in, keeps catching your eye. With a daily Shortcut it happens by itself.",
        ],
      },
    ],
    templates: ["life-calendar", "quotes", "time-together", "life-numbers"],
  },
  {
    slug: "life-calendar-wallpaper-apps-compared",
    label: "Life calendar apps compared",
    title: "Life calendar wallpaper apps compared: free and paid options",
    description:
      "An honest look at life calendar and year-in-dots wallpaper tools for iPhone: what's free, what needs a subscription, and how each one updates.",
    updated: GUIDES_UPDATED,
    sections: [
      {
        title: "Two kinds of tools",
        paragraphs: [
          "Since early 2026 a lot of life calendar and year-in-dots wallpaper tools have appeared. They fall into two groups: websites that render an image from a link and let a Shortcut set it every day, and App Store apps that do the same from inside an app, usually with a subscription for automatic updates.",
          "Both work the same way under the hood. iOS only lets a Shortcuts automation change the wallpaper, so every option, paid or free, ends with a Shortcut.",
        ],
      },
      {
        title: "What to look for",
        bullets: [
          "Price after the trial: some apps charge weekly or monthly for automatic updates, or add a watermark on the free tier.",
          "Whether changing the design means pasting a new link into your Shortcut.",
          "What else it can show: only life and year dots, or calendars, countdowns, the moon, weather and more.",
          "Whether your birthday and settings are stored, and whether your link is guessable.",
          "Whether the code is open, so it keeps working if the developer moves on.",
        ],
      },
      {
        title: "Where Daily Wallpaper fits",
        bullets: [
          "Free, with no watermark, trial or subscription. The source is on GitHub under the MIT license.",
          "Twenty-six templates, from life calendar and year progress to moon phases, GitHub contributions, weather, aurora forecasts and birthdays.",
          "One personal iPhone link. Switch between saved wallpapers from the website, and the Shortcut never needs editing.",
          "Works on your Mac or Windows desktop too, with a one-line installer and its own personal link.",
          "Pixel-matched to your iPhone model, with room left for the clock and widgets.",
          "Links are random and can be regenerated at any time.",
        ],
      },
      {
        title: "When something else fits better",
        paragraphs: [
          "If you need your iPhone Calendar events, Reminders or Apple Health data on the wallpaper, you need a native app. A website can't read data that lives only on your phone. For Android, look for tools that support MacroDroid. Daily Wallpaper's images download anywhere, but automatic updates are built for iPhone, macOS and Windows.",
        ],
      },
    ],
    templates: ["life-calendar", "year-progress", "countdown", "month-calendar"],
  },
];

export const GUIDE_INDEX_COPY = {
  title: "More guides",
  related: "Wallpapers for this",
  faqTitle: "Questions",
  breadcrumbGuide: "Guide",
} as const;
