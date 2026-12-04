export type ContributionLevels = readonly [string, string, string, string, string];

export type WallpaperTheme = {
  id: string;
  label: string;
  background: string;
  levels: ContributionLevels;
  future: string;
  today: string;
  text: string;
  mutedText: string;
};
