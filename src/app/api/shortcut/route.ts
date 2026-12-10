import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { SHORTCUT_FILE } from "@/constants/shortcuts/setup";

export const runtime = "nodejs";

export async function GET() {
  const file = await readFile(join(process.cwd(), SHORTCUT_FILE.path));

  return new Response(new Uint8Array(file), {
    headers: {
      "Content-Type": SHORTCUT_FILE.contentType,
      "Content-Disposition": `attachment; filename="${SHORTCUT_FILE.downloadName}"`,
      "Cache-Control": SHORTCUT_FILE.cacheControl,
    },
  });
}
