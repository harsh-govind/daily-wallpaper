import { SHORTCUT_NAME, SHORTCUTS_URLS } from "@/constants/shortcuts/setup";
import { desktopImagePath, deviceImagePath, iphoneLinkPath } from "@/lib/app/routes";
import type { DeviceKind } from "@/types/devices/device";
import type { DeviceLink, ShortcutSetupConfig, ShortcutSetupLinks } from "@/types/shortcuts/setup";

export function shortcutRunUrl() {
  return `${SHORTCUTS_URLS.run}?name=${encodeURIComponent(SHORTCUT_NAME)}`;
}

export function personalLink(origin: string, key: string) {
  return `${origin}${deviceImagePath(key)}`;
}

export function desktopLink(origin: string, key: string) {
  return `${origin}${desktopImagePath(key)}`;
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

export function displayedActiveIds(
  device: Pick<DeviceLink, "activeWallpaperId" | "activeDesktopWallpaperId"> | null,
  wallpapers: readonly { id: string; kind: DeviceKind }[],
) {
  const idsFor = (kind: DeviceKind) => wallpapers.filter((wallpaper) => wallpaper.kind === kind).map(({ id }) => id);

  return [
    displayedActiveId(device?.activeWallpaperId ?? null, idsFor("iphone")),
    displayedActiveId(device?.activeDesktopWallpaperId ?? null, idsFor("desktop")),
  ].filter((id): id is string => id !== null);
}

export function displayedActiveId(activeId: string | null, wallpaperIds: readonly string[]) {
  return activeId && wallpaperIds.includes(activeId) ? activeId : (wallpaperIds[0] ?? null);
}
