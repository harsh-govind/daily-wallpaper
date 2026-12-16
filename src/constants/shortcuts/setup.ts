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
  oneTime: "One-time setup",
  skipToActivate: `I've set up the ${SHORTCUT_NAME} shortcut before`,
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
    title: "Get the shortcut",
    body: "Scan, then tap Add Shortcut. Only needed once per iPhone. It works for every wallpaper you save.",
    link: "install",
    action: "Get the shortcut",
  },
  {
    id: "activate",
    oneTime: false,
    title: "Set this wallpaper",
    body: "Scan to run the shortcut once. It remembers this wallpaper and sets it right away. Tap Allow if it asks. Scan another wallpaper's code anytime to switch.",
    link: "activate",
    action: "Set wallpaper now",
  },
  {
    id: "automate",
    oneTime: true,
    title: "Update it every day",
    body: "Scan to create the automation, then:",
    bullets: [
      "Choose Time of Day, set it to 06:00 and Daily.",
      "Pick Run Immediately.",
      `Add Run Shortcut and choose ${SHORTCUT_NAME}.`,
    ],
    link: "automate",
    action: "Create automation",
  },
] as const;
