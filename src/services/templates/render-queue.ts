import { RENDER_LIMITS } from "@/constants/templates/shared/render-limits";
import { createWeightedQueue } from "@/lib/utils/weighted-queue";
import type { ScreenClass } from "@/types/devices/iphone";

export class RenderBusyError extends Error {}

const run = createWeightedQueue(RENDER_LIMITS.capacity, RENDER_LIMITS.waiting, () => new RenderBusyError());

export function queueRender<T>({ pxWidth, pxHeight }: Pick<ScreenClass, "pxWidth" | "pxHeight">, work: () => Promise<T>) {
  return run(RENDER_LIMITS.baseWeight + (pxWidth * pxHeight) / 1_000_000, work);
}
