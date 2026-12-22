import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { SHORTCUT_FILE, SHORTCUT_NAMES } from "@/constants/shortcuts/setup";
import type { ShortcutVersion } from "@/types/shortcuts/setup";

export async function createShortcutFileResponse(version: ShortcutVersion) {
  const file = await readFile(join(process.cwd(), SHORTCUT_FILE.paths[version]));

  return new Response(new Uint8Array(file), {
    headers: {
      "Content-Type": SHORTCUT_FILE.contentType,
      "Content-Disposition": `attachment; filename="${SHORTCUT_NAMES[version]}.shortcut"`,
      "Cache-Control": SHORTCUT_FILE.cacheControl,
    },
  });
}
