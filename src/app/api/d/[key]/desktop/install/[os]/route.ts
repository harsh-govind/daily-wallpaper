import type { NextRequest } from "next/server";

import { RATE_LIMITS } from "@/constants/app/rate-limits";
import { DESKTOP_INSTALL_ERRORS, DESKTOP_SCRIPT_HEADERS } from "@/constants/shortcuts/desktop";
import { publicOrigin } from "@/lib/app/public-origin";
import { clientIp } from "@/lib/security/client-ip";
import { desktopInstallScript, isDesktopPlatform } from "@/lib/shortcuts/desktop-scripts";
import { desktopLink } from "@/lib/shortcuts/links";
import { consumeRateLimit, rateLimitedResponse } from "@/services/security/rate-limit";
import { deviceKeyExists } from "@/services/shortcuts/device";
import type { DesktopInstallRouteContext } from "@/types/shortcuts/desktop";

export const runtime = "nodejs";

export const dynamic = "force-dynamic";

function scriptError(message: string, status: number) {
  return new Response(`echo "${message}"\n`, { status, headers: DESKTOP_SCRIPT_HEADERS });
}

export async function GET(request: NextRequest, { params }: DesktopInstallRouteContext) {
  const { key, os } = await params;
  const limit = await consumeRateLimit("device", `${clientIp(request)}:${key}`, RATE_LIMITS.savedImage);

  if (!limit.allowed) {
    return rateLimitedResponse(limit);
  }

  if (!isDesktopPlatform(os)) {
    return scriptError(DESKTOP_INSTALL_ERRORS.unknownPlatform, 404);
  }

  if (!(await deviceKeyExists(key))) {
    return scriptError(DESKTOP_INSTALL_ERRORS.unknownLink, 404);
  }

  return new Response(desktopInstallScript(os, desktopLink(await publicOrigin(), key)), {
    headers: DESKTOP_SCRIPT_HEADERS,
  });
}
