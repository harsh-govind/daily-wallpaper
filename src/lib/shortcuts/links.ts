import { SHORTCUT_NAME, SHORTCUTS_URLS } from "@/constants/shortcuts/setup";
import { deviceImagePath, iphoneLinkPath } from "@/lib/app/routes";
import type { ShortcutSetupConfig, ShortcutSetupLinks } from "@/types/shortcuts/setup";

export function shortcutRunUrl() {
  return `${SHORTCUTS_URLS.run}?name=${encodeURIComponent(SHORTCUT_NAME)}`;
}

export function personalLink(origin: string, key: string) {
  return `${origin}${deviceImagePath(key)}`;
}

export function shortcutSetupLinks(setup: Pick<ShortcutSetupConfig, "origin" | "installUrl">, key: string): ShortcutSetupLinks {
  return {
    install: setup.installUrl,
    personal: personalLink(setup.origin, key),
    phone: `${setup.origin}${iphoneLinkPath(key)}`,
    run: shortcutRunUrl(),
    automate: SHORTCUTS_URLS.createAutomation,
  };
}

export function displayedActiveId(activeId: string | null, wallpaperIds: readonly string[]) {
  return activeId && wallpaperIds.includes(activeId) ? activeId : (wallpaperIds[0] ?? null);
}
