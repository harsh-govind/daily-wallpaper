export type WallpaperTheme = {
  id: string;
  label: string;
  background: string;
  levels: readonly [string, string, string, string, string];
  future: string;
  today: string;
  text: string;
  mutedText: string;
};

export const THEMES: WallpaperTheme[] = [
  {
    id: "github",
    label: "GitHub",
    background: "#000000",
    levels: ["#1b1f24", "#0e4429", "#006d32", "#26a641", "#39d353"],
    future: "#0d0d0d",
    today: "#ffffff",
    text: "#f5f5f5",
    mutedText: "#7d8590",
  },
  {
    id: "mono",
    label: "Mono",
    background: "#000000",
    levels: ["#1c1c1c", "#4a4a4a", "#7a7a7a", "#b0b0b0", "#f0f0f0"],
    future: "#0d0d0d",
    today: "#ffffff",
    text: "#f5f5f5",
    mutedText: "#808080",
  },
  {
    id: "ember",
    label: "Ember",
    background: "#000000",
    levels: ["#1e1a18", "#5c1f12", "#a3321b", "#e0522f", "#ff8a5c"],
    future: "#0d0d0d",
    today: "#ffffff",
    text: "#f5f5f5",
    mutedText: "#8a7f7a",
  },
  {
    id: "ocean",
    label: "Ocean",
    background: "#000000",
    levels: ["#171c24", "#0c2d6b", "#1858c4", "#3b8cff", "#8cc4ff"],
    future: "#0d0d0d",
    today: "#ffffff",
    text: "#f5f5f5",
    mutedText: "#7a8494",
  },
];

export const DEFAULT_THEME_ID = "github";

export function findTheme(id: string | null | undefined): WallpaperTheme {
  return THEMES.find((theme) => theme.id === id) ?? THEMES[0];
}
