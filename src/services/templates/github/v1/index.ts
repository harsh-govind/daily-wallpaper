import type {
  DeviceSpec,
  GithubWallpaperTemplate,
} from "@/types/templates/github";

import { fetchContributionDays } from "./contributions";
import {
  createWallpaperTemplate,
  normalizeCurrentYearContributions,
} from "./wallpaper";

type CreateGithubWallpaperInput = {
  username: string;
  device: DeviceSpec;
};

export async function createGithubWallpaper({
  username,
  device,
}: CreateGithubWallpaperInput): Promise<GithubWallpaperTemplate | null> {
  const days = await fetchContributionDays(username);

  if (!days.length) {
    return null;
  }

  return createWallpaperTemplate({
    username,
    device,
    days: normalizeCurrentYearContributions(days),
  });
}
