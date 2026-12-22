import sharp, { type OverlayOptions } from "sharp";

import { PHOTO_LIMITS, PHOTO_QUALITY } from "@/constants/photos/photo";
import { PHOTO_BACKDROP } from "@/constants/wallpaper/backdrop";
import { photoCrop } from "@/lib/wallpaper/photo-crop";
import type { PhotoCompositionInput } from "@/types/wallpaper/backdrop";
import type { Rect } from "@/types/wallpaper/layout";

async function frostedPanel(base: sharp.Sharp, rect: Rect, radius: number, blur: number): Promise<OverlayOptions> {
  const shrink = PHOTO_BACKDROP.blurShrink;
  const soft = await base
    .extract({ left: rect.x, top: rect.y, width: rect.width, height: rect.height })
    .resize({ width: Math.max(1, Math.round(rect.width / shrink)), height: Math.max(1, Math.round(rect.height / shrink)), fit: "fill" })
    .blur(Math.max(0.3, blur / shrink))
    .png()
    .toBuffer();
  const mask = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${rect.width}" height="${rect.height}"><rect width="100%" height="100%" rx="${radius}" ry="${radius}"/></svg>`,
  );
  const input = await sharp(soft)
    .resize({ width: rect.width, height: rect.height, fit: "fill" })
    .ensureAlpha()
    .composite([{ input: mask, blend: "dest-in" }])
    .png()
    .toBuffer();

  return { input, left: rect.x, top: rect.y };
}

function wholePixels(rect: Rect, width: number, height: number): Rect {
  const x = Math.min(width - 1, Math.max(0, Math.round(rect.x)));
  const y = Math.min(height - 1, Math.max(0, Math.round(rect.y)));

  return {
    x,
    y,
    width: Math.max(1, Math.min(width - x, Math.round(rect.width))),
    height: Math.max(1, Math.min(height - y, Math.round(rect.height))),
  };
}

export async function composePhotoWallpaper({
  photo,
  overlay,
  width,
  height,
  focusX,
  focusY,
  panel,
  panelRadius,
  panelBlur,
}: PhotoCompositionInput) {
  const size = await sharp(photo, { limitInputPixels: PHOTO_LIMITS.pixels }).metadata();
  const crop = photoCrop({ width: size.width, height: size.height }, { width, height }, focusX, focusY);
  const { data, info } = await sharp(photo, { limitInputPixels: PHOTO_LIMITS.pixels })
    .extract({ left: crop.x, top: crop.y, width: crop.width, height: crop.height })
    .resize({ width, height, fit: "fill" })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const raw = { width: info.width, height: info.height, channels: info.channels };
  const frosted = panel ? wholePixels(panel, width, height) : null;
  const layers = frosted ? [await frostedPanel(sharp(data, { raw }), frosted, panelRadius, panelBlur)] : [];

  return sharp(data, { raw })
    .composite([...layers, { input: overlay, left: 0, top: 0 }])
    .jpeg({ quality: PHOTO_QUALITY.wallpaper, chromaSubsampling: "4:4:4" })
    .toBuffer();
}
