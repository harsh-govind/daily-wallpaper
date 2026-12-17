import { SETUP_STEPS } from "@/constants/shortcuts/setup";
import type { SetupStep } from "@/types/shortcuts/setup";

export const NEEDS_LABEL_OVERRIDES: Record<string, string> = {
  "Started on": "start date",
};

export const SETUP_PANEL_COPY = {
  title: "Set it up.",
  photoNote: "Your lock screen must be a Photo wallpaper.",
  qrTitle: "Get the Shortcut",
  qrCaption: "Scan with your iPhone camera to get the Shortcut. Have your personal link from Settings ready to paste.",
  iosLead: "On this iPhone, tap to start:",
  inAppTitle: "Open this page in Safari to set it up.",
  inAppBody:
    "Shortcuts links and Google sign-in don’t work inside an app’s built-in browser. Tap the ••• menu and choose Open in Safari, or try the button.",
  openInSafari: "Open in Safari",
  copyLink: "Copy this page’s link",
  androidTitle: "The Shortcut is for iPhone.",
  androidBody:
    "On Android you can still download any wallpaper. Daily updates need an automation app that can set a wallpaper from a URL.",
} as const;

export const SETUP_STEP_ACTIONS: Partial<Record<SetupStep["id"], string>> = Object.fromEntries(
  SETUP_STEPS.flatMap((step) => ("action" in step ? [[step.id, step.action]] : [])),
);

export const SAFARI_SCHEME_PREFIX = "x-safari-";

export const COPY_BUTTON_COPY = {
  copied: "Copied",
  failed: "Couldn’t copy. Select the text instead.",
} as const;

export const COPY_RESET_MS = 1600;
