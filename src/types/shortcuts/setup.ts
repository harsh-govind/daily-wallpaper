import type { SETUP_STEPS } from "@/constants/shortcuts/setup";

export type ShortcutSetupConfig = {
  origin: string;
  installUrl: string;
};

export type ShortcutSetupLinks = {
  install: string;
  activate: string;
  automate: string;
};

export type SetupStep = (typeof SETUP_STEPS)[number];
