import { SHARE_IMAGE_TYPE } from "@/constants/share/copy";
import { TEMPLATE_QUERY_KEYS, THUMBNAIL_QUERY } from "@/constants/templates/shared/api";
import { shareRenderParams } from "@/lib/share/card";
import { createTemplateResponse } from "@/services/templates/handler";
import type { SharePayload } from "@/types/share/token";

export async function shareWallpaperDataUrl(payload: SharePayload, timeZone: string) {
  const params = shareRenderParams(payload, timeZone, {
    [TEMPLATE_QUERY_KEYS.size]: THUMBNAIL_QUERY[TEMPLATE_QUERY_KEYS.size],
  });

  try {
    const response = await createTemplateResponse(payload.slug, params);

    if (!response.ok) {
      return null;
    }

    const body = Buffer.from(await response.arrayBuffer());
    return `data:${SHARE_IMAGE_TYPE};base64,${body.toString("base64")}`;
  } catch {
    return null;
  }
}
