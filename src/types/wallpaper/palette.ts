export type PalettePreset = {
  id: string;
  label: string;
  background: string;
  empty: string;
  future: string;
  accent: string;
  text: string;
  muted: string;
  levels?: readonly [string, string, string, string, string];
};
