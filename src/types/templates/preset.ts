import type { OptionValues } from "@/types/templates/definition";

export type StylePreset = {
  id: string;
  label: string;
  values: OptionValues;
};

export type PresetSwatch = {
  background: string;
  dots: string[];
  radius: string;
  ring: boolean;
  diamond: boolean;
};

export type DesktopLook = {
  backdrop: string;
  backdropPattern?: string;
  backdropIntensity: number;
  panel: boolean;
  grain: boolean;
};
