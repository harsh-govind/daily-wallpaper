import type { ReactNode } from "react";

import type { SetupStep, ShortcutSetupConfig, ShortcutSetupLinks } from "@/types/shortcuts/setup";

export type SetupWizardDialogProps = {
  name: string;
  wallpaperId: string | null;
  setup: ShortcutSetupConfig;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export type SetupStepViewProps = {
  step: SetupStep;
  children?: ReactNode;
};

export type SetupStepActionsProps = {
  step: SetupStep;
  links: ShortcutSetupLinks;
  active: boolean;
  activating: boolean;
  onActivate: () => void;
};

export type SetupLinkActionProps = {
  href: string;
  label: string;
  hint: string;
};

export type PersonalLinkLineProps = {
  link: string;
};

export type IphoneLinkPageProps = {
  params: Promise<{ key: string }>;
};

export type IphoneLinkViewProps = {
  link: string;
  installUrl: string;
};

export type DesktopSetupDialogProps = SetupWizardDialogProps;

export type CommandBlockProps = {
  label: string;
  command: string;
};

export type SetupStatusProps = {
  title: string;
  note: string;
};
