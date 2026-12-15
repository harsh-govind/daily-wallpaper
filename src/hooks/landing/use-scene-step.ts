"use client";

import { useEffect, useState } from "react";

import { MORNING_OBSERVER } from "@/constants/landing/morning";
import type { SceneStepState } from "@/types/landing/morning";

export function useSceneStep(lastStep: number) {
  const [root, setRoot] = useState<HTMLElement | null>(null);
  const [list, setList] = useState<HTMLElement | null>(null);
  const [state, setState] = useState<SceneStepState>({ step: 0, past: false });
  const [prefetch, setPrefetch] = useState(false);

  useEffect(() => {
    if (!list) {
      return;
    }

    const items = Array.from(list.children);
    const observer = new IntersectionObserver(
      (entries) => {
        const active = entries.filter((entry) => entry.isIntersecting).at(-1);

        if (!active) {
          return;
        }

        const step = items.indexOf(active.target);

        setState((current) => {
          if (current.past && step === lastStep) {
            return current;
          }

          return current.step === step && !current.past ? current : { step, past: false };
        });
      },
      { rootMargin: MORNING_OBSERVER.stepRootMargin },
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [list, lastStep]);

  useEffect(() => {
    if (!root) {
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting || entry.boundingClientRect.height === 0) {
        return;
      }

      const next = entry.boundingClientRect.bottom <= (entry.rootBounds?.top ?? 0)
        ? { step: lastStep, past: true }
        : { step: 0, past: false };

      setState((current) => (current.step === next.step && current.past === next.past ? current : next));
    });

    observer.observe(root);
    return () => observer.disconnect();
  }, [root, lastStep]);

  useEffect(() => {
    if (!root || prefetch) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPrefetch(true);
        }
      },
      { rootMargin: MORNING_OBSERVER.prefetchRootMargin },
    );

    observer.observe(root);
    return () => observer.disconnect();
  }, [root, prefetch]);

  return { rootRef: setRoot, listRef: setList, step: state.step, past: state.past, prefetch };
}
