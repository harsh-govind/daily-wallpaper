import { API_ROUTES } from "@/constants/app/routes";
import { SHORTCUT_NAME, SHORTCUTS_URLS } from "@/constants/shortcuts/setup";
import type { ShortcutSetupConfig, ShortcutSetupLinks } from "@/types/shortcuts/setup";

export function shortcutRunUrl(text: string) {
  const query = [`name=${encodeURIComponent(SHORTCUT_NAME)}`, "input=text", `text=${encodeURIComponent(text)}`].join("&");
  return `${SHORTCUTS_URLS.run}?${query}`;
}

export function shortcutSetupLinks(setup: ShortcutSetupConfig, publicId: string): ShortcutSetupLinks {
  return {
    install: setup.installUrl,
    activate: shortcutRunUrl(`${setup.origin}${API_ROUTES.savedImage}/${publicId}`),
    automate: SHORTCUTS_URLS.createAutomation,
  };
}
