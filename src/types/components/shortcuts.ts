import type { IosGeneration, ShortcutSetupConfig, ShortcutVersion } from "@/types/shortcuts/setup";

export type SetupWizardDialogProps = {
  name: string;
  wallpaperId: string | null;
  setup: ShortcutSetupConfig;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export type IphoneLinkPageProps = {
  params: Promise<{ key: string }>;
};

export type IphoneLinkViewProps = {
  link: string;
  installUrls: Record<ShortcutVersion, string>;
  initialGeneration: IosGeneration;
};

export type CopyBlockProps = {
  label: string;
  text: string;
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
