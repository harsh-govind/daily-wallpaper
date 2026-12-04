export const WALLPAPER_FONT = {
  family: "Inter",
  directory: "src/assets/fonts",
  weights: [400, 600],
  fileName: (weight: number) => `inter-latin-${weight}.ttf`,
} as const;
