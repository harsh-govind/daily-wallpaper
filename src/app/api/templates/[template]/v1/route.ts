import type { NextRequest } from "next/server";

import { RATE_LIMITS } from "@/constants/app/rate-limits";
import { TEMPLATE_QUERY_KEYS } from "@/constants/templates/shared/api";
import { COMMON_FIELD_KEYS } from "@/constants/templates/shared/common-fields";
import { clientIp } from "@/lib/security/client-ip";
import { getSessionUserId } from "@/services/auth/session";
import { consumeRateLimit, rateLimitedResponse } from "@/services/security/rate-limit";
import { cachedSample } from "@/services/templates/sample-cache";
import { createTemplateResponse } from "@/services/templates/handler";

export const runtime = "nodejs";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ template: string }> },
) {
  const searchParams = request.nextUrl.searchParams;
  const bucket = searchParams.get(TEMPLATE_QUERY_KEYS.size) === "thumb" ? "thumbnail" : "preview";
  const limit = await consumeRateLimit(bucket, clientIp(request), RATE_LIMITS[bucket]);

  if (!limit.allowed) {
    return rateLimitedResponse(limit);
  }

  const { template } = await params;
  const usesPhoto = searchParams.get(COMMON_FIELD_KEYS.backdrop) === "photo";

  if (!usesPhoto && searchParams.get(TEMPLATE_QUERY_KEYS.sample) === "1") {
    return cachedSample(template, searchParams, () => createTemplateResponse(template, searchParams));
  }

  return createTemplateResponse(template, searchParams, { photoOwnerId: usesPhoto ? await getSessionUserId() : null });
}
