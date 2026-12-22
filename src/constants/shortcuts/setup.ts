import type {
  IosGeneration,
  PhoneSetupFlow,
  PhoneSetupStep,
  SetupMethod,
} from "@/types/shortcuts/setup";

export const SHORTCUT_NAME = "Daily Wallpaper";

export const SHORTCUT_NAMES = { v1: SHORTCUT_NAME, v2: `${SHORTCUT_NAME} (V2)` } as const;

export const SHORTCUT_FILE = {
  paths: {
    v1: "src/assets/shortcuts/daily-wallpaper.shortcut",
    v2: "src/assets/shortcuts/Daily Wallpaper (V2).shortcut",
  },
  contentType: "application/octet-stream",
  cacheControl: "public, max-age=3600",
} as const;

export const SHORTCUTS_URLS = {
  run: "shortcuts://run-shortcut",
  open: "shortcuts://open-shortcut",
  create: "shortcuts://create-shortcut",
  createAutomation: "shortcuts://create-automation",
} as const;

export const LOCAL_HOSTNAMES = ["localhost", "127.0.0.1", "[::1]"] as const;

export const SETUP_QR = { size: 184, level: "M" } as const;

export const SETUP_WIZARD = {
  title: "Set up your iPhone",
  useStep: "Choose the wallpaper",
  use: "Use this wallpaper",
  using: "Switching…",
  inUse: "This wallpaper is selected",
  inUseNote: "Your iPhone shows it the next time it updates.",
  useFailed: "Couldn't switch. Try again.",
  scanStep: "Set up your iPhone, once",
  scanHint: "Scan this one code with your iPhone camera. The page it opens takes you through everything.",
  openPhonePage: "Start setup",
  alreadySetUp: "Already set up? You're done. The same shortcut works for every wallpaper you save.",
  linkCopied: "Link copied. Paste it when Shortcuts asks.",
  promptCopied: "Description copied. Paste it in Shortcuts.",
  done: "Done",
  failed: "Couldn't prepare the setup. Try again.",
} as const;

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
  metaTitle: "Set up your iPhone",
  title: "Set up your iPhone",
  lead: "Do this once. After that, your lock screen updates itself every day.",
  systemLabel: "Your iOS version",
  systemHint: "Not sure? Look in Settings, General, About.",
  methodLabel: "How to set it up",
  linkLabel: "Your personal link",
  promptLabel: "Description to paste",
  copy: "Copy",
  copied: "Copied",
  copyFailed: "Couldn't copy. Press and hold the text to copy it.",
  existingTitle: "Already set up?",
  existing: `Your current shortcut keeps working, so there's nothing to change. To move to ${SHORTCUT_NAMES.v2}, add it here, then delete the old ${SHORTCUT_NAME} shortcut and the automation that runs it.`,
} as const;

export const BUILT_IN_AUTOMATION_IOS = 27;

export const IOS_GENERATION_OPTIONS: { value: IosGeneration; label: string }[] = [
  { value: "current", label: "iOS 27 or later" },
  { value: "earlier", label: "iOS 26 or earlier" },
];

export const SETUP_METHOD_OPTIONS: { value: SetupMethod; label: string }[] = [
  { value: "shortcut", label: "Ready-made shortcut" },
  { value: "describe", label: "Apple Intelligence" },
];

const PHOTO_STEP: PhoneSetupStep = {
  title: "Use a photo on your lock screen",
  body: "Touch and hold your lock screen, tap +, choose Photos and pick any image. It gets replaced. Already a photo? Skip this.",
};

const ADD_STEP: PhoneSetupStep = {
  title: "Add the shortcut",
  body: "Tap Add Shortcut, then paste your link when it asks.",
  action: { kind: "install", label: "Copy link and add shortcut" },
};

const RUN_STEP: PhoneSetupStep = {
  title: "Run it once",
  body: "Tap Allow each time it asks. Your new wallpaper appears on your lock screen.",
  action: { kind: "run", label: "Run it now" },
};

export const PHONE_SETUP_STEPS: Record<PhoneSetupFlow, PhoneSetupStep[]> = {
  shortcut: [
    PHOTO_STEP,
    ADD_STEP,
    RUN_STEP,
    {
      title: "Turn on daily updates",
      body: "Open the shortcut and tap the arrow next to the time at the top. Set the time to 6:00 AM, turn on Automation and make sure it repeats every day.",
      action: { kind: "open", label: "Open the shortcut" },
    },
  ],
  describe: [
    PHOTO_STEP,
    {
      title: "Let your iPhone build it",
      body: "Paste the description into Describe a Shortcut and send it. This needs an iPhone 15 Pro or later with Apple Intelligence turned on.",
      action: { kind: "describe", label: "Copy description and open Shortcuts" },
    },
    {
      title: "Check what it made",
      body: "It should get your link and set the image as your lock screen, with Show Preview and Crop to Subject off. At the top, the time should be 6:00 AM every day with Automation on.",
    },
    { title: "Run it once", body: "Press play in the shortcut and tap Allow each time it asks. If something is off, use the ready-made shortcut instead." },
  ],
  earlier: [
    PHOTO_STEP,
    ADD_STEP,
    RUN_STEP,
    {
      title: "Turn on daily updates",
      body: `Choose Time of Day, set it to 06:00 and Daily, and pick Run Immediately. Then add Run Shortcut and choose ${SHORTCUT_NAME}.`,
      action: { kind: "automate", label: "Create automation" },
    },
  ],
};

export function describeShortcutPrompt(link: string) {
  return [
    `Make a shortcut named "${SHORTCUT_NAMES.v2}" that runs automatically every day at 6:00 AM without asking.`,
    `1. Get the contents of this URL: ${link}`,
    "2. Set that image as the wallpaper of my current Lock Screen only, with Show Preview off and Crop to Subject off.",
  ].join("\n");
}
