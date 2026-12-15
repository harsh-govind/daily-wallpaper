import { BYTES_PER_KILOBYTE, SHORTCUT_ACTIONS_COPY } from "@/constants/landing/sections";
import { SERVER_TIMING } from "@/constants/templates/shared/api";
import { readServerTiming } from "@/lib/app/server-timing";
import type { ShortcutRunResult } from "@/types/landing/sections";

export function delay(ms: number, signal: AbortSignal) {
  return new Promise<void>((resolve, reject) => {
    if (signal.aborted) {
      reject(signal.reason);
      return;
    }

    const timer = setTimeout(resolve, Math.max(0, ms));
    signal.addEventListener(
      "abort",
      () => {
        clearTimeout(timer);
        reject(signal.reason);
      },
      { once: true },
    );
  });
}

async function imageSize(url: string) {
  const image = new Image();
  image.src = url;
  await image.decode();

  return { width: image.naturalWidth, height: image.naturalHeight };
}

export async function fetchWallpaper(url: string, signal: AbortSignal): Promise<ShortcutRunResult> {
  const response = await fetch(url, { cache: "no-store", signal });

  if (!response.ok) {
    throw new Error(String(response.status));
  }

  const blob = await response.blob();
  const imageUrl = URL.createObjectURL(blob);

  try {
    const { width, height } = await imageSize(imageUrl);

    return {
      status: response.status,
      type: blob.type || response.headers.get("Content-Type") || "",
      width,
      height,
      bytes: blob.size,
      ms: readServerTiming(response.headers.get(SERVER_TIMING.header)),
      imageUrl,
    };
  } catch (error) {
    URL.revokeObjectURL(imageUrl);
    throw error;
  }
}

export function imageDimensions({ width, height }: Pick<ShortcutRunResult, "width" | "height">) {
  return `${width}×${height}`;
}

export function describeRun(result: ShortcutRunResult) {
  return SHORTCUT_ACTIONS_COPY.result(
    result.status,
    result.type,
    imageDimensions(result),
    Math.max(1, Math.round(result.bytes / BYTES_PER_KILOBYTE)),
    result.ms,
  );
}
