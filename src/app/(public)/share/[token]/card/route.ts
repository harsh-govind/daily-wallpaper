import { SHARE_CARD_UNCACHED } from "@/constants/share/card";
import { clientIp } from "@/lib/security/client-ip";
import { rateLimitedResponse } from "@/services/security/rate-limit";
import { consumeShareCardLimit, readShareCard, renderShareCard } from "@/services/share/card";
import type { ShareRouteParams } from "@/types/share/card";

export async function GET(request: Request, { params }: ShareRouteParams) {
  const source = readShareCard((await params).token);

  if (!source) {
    return new Response(null, { status: 404, headers: { "Cache-Control": SHARE_CARD_UNCACHED } });
  }

  const limit = await consumeShareCardLimit(clientIp(request));

  if (!limit.allowed) {
    return rateLimitedResponse(limit);
  }

  return renderShareCard(source, true);
}
