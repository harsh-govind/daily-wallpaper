"use client";

import { Check, Play, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

import {
  SHORTCUT_ACTIONS_COPY,
  SHORTCUT_BLOCK_ICONS,
  SHORTCUT_BLOCKS,
  SHORTCUT_PREVIEW_HEIGHT,
  SHORTCUT_RUN_STEP_MS,
  SHORTCUT_TICK_LABELS,
} from "@/constants/landing/sections";
import { delay, describeRun, fetchWallpaper, imageDimensions } from "@/lib/landing/shortcut-run";
import { cn } from "@/lib/utils";
import type {
  ShortcutRunnerProps,
  ShortcutRunState,
  ShortcutTickProps,
  ShortcutTickState,
} from "@/types/landing/sections";

function ShortcutTick({ state }: ShortcutTickProps) {
  return (
    <span
      role="img"
      aria-label={SHORTCUT_TICK_LABELS[state]}
      className={cn(
        "grid size-5 shrink-0 place-items-center rounded-full border transition-[background-color,border-color,color] duration-150 ease-lp-out",
        state === "pending" && "border-lp-ink-3 text-transparent",
        state === "active" && "border-lp-ink text-transparent",
        state === "done" && "border-lp-ink bg-lp-ink text-lp-bg",
        state === "failed" && "border-lp-ink text-lp-ink",
      )}
    >
      {state === "failed" ? <X aria-hidden className="size-3" /> : <Check aria-hidden className="size-3" strokeWidth={3} />}
    </span>
  );
}

export function ShortcutRunner({ sampleUrl }: ShortcutRunnerProps) {
  const [run, setRun] = useState(0);
  const [state, setState] = useState<ShortcutRunState>({ phase: "idle", done: 0, result: null });
  const imageUrl = state.result?.imageUrl;

  useEffect(() => {
    if (!imageUrl) {
      return;
    }

    return () => URL.revokeObjectURL(imageUrl);
  }, [imageUrl]);

  useEffect(() => {
    if (run === 0) {
      return;
    }

    const controller = new AbortController();
    const started = performance.now();

    fetchWallpaper(sampleUrl, controller.signal)
      .then(async (result) => {
        await delay(SHORTCUT_RUN_STEP_MS - (performance.now() - started), controller.signal).catch((error) => {
          URL.revokeObjectURL(result.imageUrl);
          throw error;
        });
        setState({ phase: "running", done: 2, result });
        await delay(SHORTCUT_RUN_STEP_MS, controller.signal);
        setState({ phase: "done", done: 3, result });
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setState((current) => ({ ...current, phase: "failed" }));
        }
      });

    return () => controller.abort();
  }, [run, sampleUrl]);

  function start() {
    setState({ phase: "running", done: 1, result: null });
    setRun((count) => count + 1);
  }

  const running = state.phase === "running";
  const finished = state.phase === "done" ? state.result : null;

  return (
    <div className="flex flex-col gap-5">
      <ol aria-label={SHORTCUT_ACTIONS_COPY.stackLabel} className="flex flex-col gap-2">
        {SHORTCUT_BLOCKS.map((block, index) => {
          const Icon = SHORTCUT_BLOCK_ICONS[block.id];
          const tick: ShortcutTickState =
            index < state.done
              ? "done"
              : index === state.done && state.phase === "failed"
                ? "failed"
                : index === state.done && running
                  ? "active"
                  : "pending";

          return (
            <li
              key={block.id}
              className="flex min-h-14 items-center gap-3 rounded-[14px] border border-lp-line bg-lp-surface px-3.5 py-3"
            >
              <span
                aria-hidden="true"
                className="grid size-8 shrink-0 place-items-center rounded-[8px] bg-lp-ink text-lp-bg"
              >
                <Icon className="size-4" />
              </span>
              <span className="flex min-w-0 flex-1 flex-wrap items-center gap-x-2 gap-y-1">
                <span className="text-[15px] leading-[1.3] font-medium text-lp-ink">{block.title}</span>
                {block.tokens.map((token) => (
                  <span
                    key={token}
                    className={cn(
                      "min-w-0 rounded-[6px] bg-lp-line px-1.5 py-0.5 leading-[1.4] text-lp-ink [overflow-wrap:anywhere]",
                      block.monoTokens ? "font-mono text-[13px]" : "text-[14px] font-medium",
                    )}
                  >
                    {token}
                  </span>
                ))}
              </span>
              {block.id === "set" && finished ? (
                <Image
                  src={finished.imageUrl}
                  alt={SHORTCUT_ACTIONS_COPY.previewAlt}
                  width={Math.round((SHORTCUT_PREVIEW_HEIGHT * finished.width) / finished.height)}
                  height={SHORTCUT_PREVIEW_HEIGHT}
                  unoptimized
                  className="shrink-0 rounded-[3px] wallpaper-outline"
                />
              ) : null}
              <ShortcutTick state={tick} />
            </li>
          );
        })}
      </ol>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <button
          type="button"
          onClick={start}
          disabled={running}
          className="inline-flex h-10 items-center gap-2 rounded-full border border-lp-line px-4 text-[15px] font-medium text-lp-ink transition-[background-color,scale,opacity] duration-120 ease-lp-out [text-box:trim-both_cap_alphabetic] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lp-focus disabled:opacity-60 pointer-fine:hover:bg-lp-surface"
        >
          <Play aria-hidden className="size-3.5 fill-current" />
          {running ? SHORTCUT_ACTIONS_COPY.running : state.phase === "idle" ? SHORTCUT_ACTIONS_COPY.run : SHORTCUT_ACTIONS_COPY.runAgain}
        </button>
        <p className="min-w-0 font-mono text-[13px] leading-[1.5] text-lp-ink-2 tabular-nums" aria-live="polite">
          {state.phase === "failed" ? SHORTCUT_ACTIONS_COPY.failed : null}
          {finished ? (
            <>
              <span aria-hidden="true">{describeRun(finished)}</span>
              <span className="sr-only">
                {SHORTCUT_ACTIONS_COPY.resultAnnouncement(imageDimensions(finished), finished.ms)}
              </span>
            </>
          ) : null}
        </p>
      </div>
    </div>
  );
}
