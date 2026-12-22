import { createShortcutFileResponse } from "@/services/shortcuts/file";

export const runtime = "nodejs";

export async function GET() {
  return createShortcutFileResponse("v2");
}
