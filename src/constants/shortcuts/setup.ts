export const SHORTCUT_NAME = "Daily Wallpaper";

export const SHORTCUT_FILE = {
  path: "src/assets/shortcuts/daily-wallpaper.shortcut",
  downloadName: `${SHORTCUT_NAME}.shortcut`,
  contentType: "application/octet-stream",
  cacheControl: "public, max-age=3600",
} as const;

export const SHORTCUTS_URLS = {
  run: "shortcuts://run-shortcut",
  createAutomation: "shortcuts://create-automation",
} as const;

export const LOCAL_HOSTNAMES = ["localhost", "127.0.0.1", "[::1]"] as const;

export const SETUP_QR = { size: 184, level: "M" } as const;

export const SETUP_WIZARD = {
  title: "Set up your iPhone",
  scanHint: "Scan with your iPhone camera",
  phoneScanHint: "Scan with your iPhone camera. The page it opens copies your link and adds the shortcut.",
  oneTime: "Only needed once",
  skipToUse: "I've done this before, skip ahead",
  personalLabel: "Your personal link",
  copyLink: "Copy link",
  copied: "Copied",
  linkCopied: "Link copied. Paste it when Shortcuts asks.",
  copyFailed: "Couldn't copy. Copy the link by hand instead.",
  use: "Use this wallpaper",
  using: "Switching…",
  inUse: "This wallpaper is selected",
  inUseNote: "Your iPhone shows it the next time it updates.",
  useFailed: "Couldn't switch. Try again.",
  back: "Back",
  next: "Continue",
  done: "Done",
  failed: "Couldn't prepare the setup. Try again.",
  stepLabel: (step: number, total: number) => `Step ${step} of ${total}`,
  stepStatus: (step: number, total: number, title: string) => `Step ${step} of ${total}: ${title}`,
} as const;

export const SETUP_STEPS = [
  {
    id: "prepare",
    oneTime: true,
    title: "Prepare your lock screen",
    body: "Daily Wallpaper replaces the photo on your lock screen, so it needs to be a photo. Colors, gradients and live wallpapers won't work.",
    bullets: [
      "Touch and hold your lock screen, then tap +.",
      "Choose Photos and pick any image. It will be replaced.",
    ],
  },
  {
    id: "install",
    oneTime: true,
    title: "Add the shortcut",
    body: "Tap Add Shortcut, then paste your personal link when Shortcuts asks for it. The same link works for every wallpaper you save.",
    link: "phone",
    action: "Copy link and add shortcut",
  },
  {
    id: "use",
    oneTime: false,
    title: "Use this wallpaper",
    body: "Select it for your iPhone, then run the shortcut once to see it right away. Tap Allow if it asks.",
    link: "run",
    action: "Run it once now",
  },
  {
    id: "automate",
    oneTime: true,
    title: "Update it every day",
    body: "Create an automation on your iPhone with these settings:",
    bullets: [
      "Choose Time of Day, set it to 06:00 and Daily.",
      "Pick Run Immediately.",
      `Add Run Shortcut and choose ${SHORTCUT_NAME}.`,
    ],
    link: "automate",
    action: "Create automation",
  },
] as const;

export const DEVICE_LINK_COPY = {
  title: "Device links",
  description: "Your iPhone and computer use these private links to get each day's wallpaper. You only need them if you set things up by hand.",
  label: "iPhone link",
  desktopLabel: "Computer link",
  copy: "Copy",
  copied: "Copied",
  copyFailed: "Couldn't copy the link. Try again.",
  regenerate: "Replace both links…",
  regenerating: "Replacing…",
  confirmTitle: "Replace both device links?",
  confirmDescription: `Your devices stop updating until you set them up again: add the ${SHORTCUT_NAME} shortcut on your iPhone and rerun the command on your computer.`,
  confirm: "Replace links",
  cancel: "Cancel",
  regenerated: "New links ready",
  regeneratedDescription: "Set up your iPhone and computer again to keep them updating.",
  failed: "Couldn't replace the links. Try again.",
} as const;

export const IPHONE_LINK_COPY = {
  metaTitle: "Add the shortcut",
  title: "Add the shortcut to your iPhone",
  lead: "This lets your iPhone fetch a new wallpaper every day. You only do it once.",
  steps: [
    "Tap the button below. It copies your link and opens Shortcuts.",
    "Tap Add Shortcut, then paste the link when it asks.",
    "Go back to your computer and continue with the next step.",
  ],
  action: "Copy link and add shortcut",
  linkLabel: "Your personal link",
  copy: "Copy link",
  copied: "Copied",
  copyFailed: "Couldn't copy. Press and hold the link to copy it.",
} as const;
