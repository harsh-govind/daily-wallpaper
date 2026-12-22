import sharp from "sharp";

import { PHOTO_ERRORS, PHOTO_LIMITS, PHOTO_QUALITY, PHOTO_WORK } from "@/constants/photos/photo";
import { PhotoError } from "@/lib/photos/errors";
import { createWorkQueue } from "@/lib/utils/work-queue";
import type { PreparedPhoto } from "@/types/photos/photo";

sharp.cache(false);
sharp.concurrency(1);

export const runPhotoWork = createWorkQueue(PHOTO_WORK.concurrent, PHOTO_WORK.waiting, () => new PhotoError("busy", 503));

function isJpeg(data: Buffer) {
  return data.length > 3 && data[0] === 0xff && data[1] === 0xd8 && data[2] === 0xff;
}

export async function preparePhoto(upload: Buffer): Promise<PreparedPhoto> {
  if (!isJpeg(upload)) {
    throw new PhotoError("invalid", 415);
  }

  try {
    const { data: full, info } = await sharp(upload, { limitInputPixels: PHOTO_LIMITS.pixels, failOn: "error" })
      .rotate()
      .resize({ width: PHOTO_LIMITS.maxSide, height: PHOTO_LIMITS.maxSide, fit: "inside", withoutEnlargement: true })
      .toColourspace("srgb")
      .jpeg({ quality: PHOTO_QUALITY.stored })
      .toBuffer({ resolveWithObject: true });

    if (Math.min(info.width, info.height) < PHOTO_LIMITS.minSide) {
      throw new PhotoError("tooSmall", 422);
    }

    const preview = await sharp(full)
      .resize({ width: PHOTO_LIMITS.previewSide, height: PHOTO_LIMITS.previewSide, fit: "inside", withoutEnlargement: true })
      .jpeg({ quality: PHOTO_QUALITY.preview })
      .toBuffer();

    return { full, preview, width: info.width, height: info.height };
  } catch (error) {
    throw error instanceof PhotoError ? error : new PhotoError("invalid", 422);
  }
}

export function photoErrorResponse(error: unknown) {
  return error instanceof PhotoError
    ? Response.json({ error: error.message }, { status: error.status })
    : Response.json({ error: PHOTO_ERRORS.unavailable }, { status: 503 });
}
