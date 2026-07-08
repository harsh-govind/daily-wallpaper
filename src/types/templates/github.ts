import type { ReactElement } from "react";

export type ContributionDay = {
  date: string;
  count: number;
  level: number;
};

export type DeviceSpec = {
  label: string;
  width: number;
  height: number;
  lockScreenTopMargin: number;
  lockScreenBottomMargin: number;
};

export type WallpaperData = {
  username: string;
  device: DeviceSpec;
  days: ContributionDay[];
};

export type GithubWallpaperTemplate = {
  element: ReactElement;
  fileName: string;
  height: number;
  width: number;
};
