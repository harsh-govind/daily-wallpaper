"use client";

import Image from "next/image";
import { useState } from "react";
import type { TransitionEvent } from "react";

import { cn } from "@/lib/utils";
import type { HalftoneLayer, HalftoneSwapProps } from "@/types/landing/hero";

function stackWith(stack: HalftoneLayer[], src: string): HalftoneLayer[] {
  const [base, top] = stack;

  if (base.src === src) {
    return [base];
  }

  if (top?.revealed) {
    return [top, { src, revealed: false }];
  }

  return [base, { src, revealed: false }];
}

function afterNextPaint(callback: () => void) {
  window.requestAnimationFrame(() => window.requestAnimationFrame(callback));
}

export function HalftoneSwap({ src, sizes, priority = false, onLoad }: HalftoneSwapProps) {
  const [shown, setShown] = useState(src);
  const [layers, setLayers] = useState<HalftoneLayer[]>(() => [{ src, revealed: true }]);

  if (shown !== src) {
    setShown(src);
    setLayers((stack) => stackWith(stack, src));
  }

  function handleLoad(layerSrc: string) {
    if (layerSrc.startsWith("blob:")) {
      URL.revokeObjectURL(layerSrc);
    }

    onLoad?.(layerSrc);
    afterNextPaint(() =>
      setLayers((stack) =>
        stack.some((layer) => layer.src === layerSrc && !layer.revealed)
          ? stack.map((layer) => (layer.src === layerSrc ? { ...layer, revealed: true } : layer))
          : stack,
      ),
    );
  }

  function handleRevealed(layerSrc: string, event: TransitionEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget) {
      return;
    }

    setLayers((stack) => (stack[1]?.src === layerSrc && stack[1].revealed ? [stack[1]] : stack));
  }

  return layers.map((layer, index) => (
    <div
      key={layer.src}
      data-revealed={index === 0 ? undefined : String(layer.revealed)}
      onTransitionEnd={index === 0 ? undefined : (event) => handleRevealed(layer.src, event)}
      className={cn("absolute inset-0", index > 0 && "halftone-reveal")}
    >
      <Image
        src={layer.src}
        alt=""
        fill
        unoptimized
        sizes={sizes}
        draggable={false}
        loading="eager"
        fetchPriority={priority && index === 0 ? "high" : "auto"}
        onLoad={() => handleLoad(layer.src)}
        className="object-cover select-none"
      />
    </div>
  ));
}
