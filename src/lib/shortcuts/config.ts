import { API_ROUTES } from "@/constants/app/routes";
import { publicOrigin } from "@/lib/app/public-origin";
import type { DeviceLink, ShortcutSetupConfig, ShortcutVersion } from "@/types/shortcuts/setup";

export async function shortcutSetupConfig(device: DeviceLink | null = null): Promise<ShortcutSetupConfig> {
  return { origin: await publicOrigin(), device };
}

export function shortcutInstallUrls(origin: string): Record<ShortcutVersion, string> {
  return {
    v1: process.env.SHORTCUT_ICLOUD_URL || `${origin}${API_ROUTES.shortcutFile}`,
    v2: process.env.SHORTCUT_V2_ICLOUD_URL || `${origin}${API_ROUTES.shortcutFileV2}`,
  };
}
