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
  title: "Set up on iPhone",
  scanHint: "Scan with your iPhone camera",
  phoneScanHint: "Scan with your iPhone camera. The page it opens copies your link and adds the shortcut.",
  oneTime: "One-time setup",
  skipToUse: `I've added the ${SHORTCUT_NAME} shortcut before`,
  personalLabel: "Your personal link",
  copyLink: "Copy link",
  copied: "Copied",
  linkCopied: "Link copied. Paste it when Shortcuts asks.",
  copyFailed: "Couldn't copy. Copy the link by hand instead.",
  use: "Use this wallpaper",
  using: "Switching…",
  inUse: "On your iPhone",
  inUseNote: "Your personal link serves this wallpaper now.",
  useFailed: "Couldn't switch. Try again.",
  back: "Back",
  next: "Continue",
  done: "Done",
  failed: "Couldn't prepare the setup. Try again.",
  stepLabel: (step: number, total: number) => `Step ${String(step).padStart(2, "0")} / ${String(total).padStart(2, "0")}`,
  stepStatus: (step: number, total: number, title: string) => `Step ${step} of ${total}: ${title}`,
} as const;

export const SETUP_STEPS = [
  {
    id: "prepare",
    oneTime: true,
    title: "Prepare your lock screen",
    body: "The shortcut swaps the photo on your current lock screen, so that lock screen has to be a Photo wallpaper. Colors, gradients and live wallpapers won't work.",
    bullets: [
      "Long press your lock screen and tap + to add a new wallpaper.",
      "Choose Photos and pick any image. It gets replaced in a moment.",
    ],
  },
  {
    id: "install",
    oneTime: true,
    title: "Add the shortcut",
    body: "Tap Add Shortcut, then paste your personal link when Shortcuts asks for it. Only needed once per iPhone. The same link works for every wallpaper you save.",
    link: "phone",
    action: "Copy link and add shortcut",
  },
  {
    id: "use",
    oneTime: false,
    title: "Use this wallpaper",
    body: "Your personal link serves one saved wallpaper at a time. Make it this one, then run the shortcut once to see it right away. Tap Allow if it asks.",
    link: "run",
    action: "Run it once now",
  },
  {
    id: "automate",
    oneTime: true,
    title: "Update it every day",
    body: "Create the automation, then:",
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
  title: "Your personal links",
  description: `The ${SHORTCUT_NAME} shortcut and the desktop updater fetch these links every day. Each serves whichever saved wallpaper you pick with Use on my iPhone or Use on my desktop, so switching never needs a reinstall.`,
  label: "iPhone link",
  desktopLabel: "Desktop link",
  copy: "Copy link",
  copied: "Link copied",
  regenerate: "Regenerate link",
  regenerating: "Regenerating…",
  confirmTitle: "Regenerate your links?",
  confirmDescription: `Both current links stop working right away. Add the ${SHORTCUT_NAME} shortcut again on your iPhone and rerun the desktop install command, or they will stop updating.`,
  confirm: "Regenerate",
  cancel: "Cancel",
  regenerated: "New links ready",
  regeneratedDescription: "Add the shortcut again on your iPhone and rerun the desktop install command.",
  failed: "Couldn't regenerate the link. Try again.",
} as const;

export const IPHONE_LINK_COPY = {
  metaTitle: "Add the shortcut",
  label: "Daily Wallpaper for iPhone",
  title: "Add the shortcut.",
  lead: "Tap the button. It copies your personal link and opens Shortcuts. Tap Add Shortcut, then paste the link when it asks.",
  action: "Copy link and add shortcut",
  linkLabel: "Your personal link",
  copy: "Copy link",
  copied: "Copied",
  copyFailed: "Couldn't copy. Press and hold the link to copy it.",
  next: "Back on your computer, continue with the next step.",
} as const;
