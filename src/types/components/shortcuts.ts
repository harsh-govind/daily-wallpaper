import type { SetupStep, ShortcutSetupConfig } from "@/types/shortcuts/setup";

export type SetupWizardDialogProps = {
  name: string;
  publicId: string | null;
  setup: ShortcutSetupConfig;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export type SetupStepViewProps = {
  step: SetupStep;
  href: string | null;
};
