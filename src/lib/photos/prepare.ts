import { PHOTO_COPY } from "@/constants/photos/copy";
import { PHOTO_CONTENT_TYPE, PHOTO_LIMITS, PHOTO_QUALITY } from "@/constants/photos/photo";

export function uploadSize(width: number, height: number) {
  const scale = Math.min(1, PHOTO_LIMITS.maxSide / Math.max(width, height), Math.sqrt(PHOTO_LIMITS.clientPixels / (width * height)));

  return { width: Math.max(1, Math.floor(width * scale)), height: Math.max(1, Math.floor(height * scale)) };
}

export async function prepareUpload(file: File): Promise<Blob> {
  const url = URL.createObjectURL(file);

  try {
    const image = new Image();
    image.src = url;
    await image.decode();

    const { width, height } = uploadSize(image.naturalWidth, image.naturalHeight);
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext("2d");

    if (!context) {
      throw new Error(PHOTO_COPY.unreadable);
    }

    context.fillStyle = "#000000";
    context.fillRect(0, 0, width, height);
    context.drawImage(image, 0, 0, width, height);
    let blob: Blob | null = null;

    for (const quality of PHOTO_QUALITY.client) {
      blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, PHOTO_CONTENT_TYPE, quality));

      if (!blob || blob.size <= PHOTO_LIMITS.uploadBytes) {
        break;
      }
    }

    canvas.width = 0;
    canvas.height = 0;

    if (!blob) {
      throw new Error(PHOTO_COPY.unreadable);
    }

    return blob;
  } catch {
    throw new Error(PHOTO_COPY.unreadable);
  } finally {
    URL.revokeObjectURL(url);
  }
}
