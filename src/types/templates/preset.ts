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

/** Background options a template starts with on a computer. */
export type DesktopLook = {
  backdrop: string;
  backdropPattern?: string;
  backdropIntensity: number;
  panel: boolean;
  grain: boolean;
};
