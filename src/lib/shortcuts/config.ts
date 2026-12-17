import { API_ROUTES } from "@/constants/app/routes";
import { publicOrigin } from "@/lib/app/public-origin";
import type { DeviceLink, ShortcutSetupConfig } from "@/types/shortcuts/setup";

export async function shortcutSetupConfig(device: DeviceLink | null = null): Promise<ShortcutSetupConfig> {
  const origin = await publicOrigin();
  return { origin, installUrl: process.env.SHORTCUT_ICLOUD_URL || `${origin}${API_ROUTES.shortcutFile}`, device };
}
