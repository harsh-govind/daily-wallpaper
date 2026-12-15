"use client";

import { useCallback, useState, useSyncExternalStore } from "react";

import { DOTO_ADVANCE_EM } from "@/constants/landing/sign";
import { LANDING_DURATION_MS } from "@/constants/landing/motion";
import {
  daySignLines,
  localDayKey,
  msUntilLocalMidnight,
  nextSignCharacters,
  signColumns,
  signText,
} from "@/lib/landing/sign";
import { cn } from "@/lib/utils";
import type { SignCharacterStyle, SignState, SignStyle, TodaySignProps } from "@/types/landing/sign";

function subscribeToLocalDay(onChange: () => void) {
  let timer = 0;

  function arm() {
    timer = window.setTimeout(() => {
      onChange();
      arm();
    }, msUntilLocalMidnight(new Date()));
  }

  arm();
  document.addEventListener("visibilitychange", onChange);

  return () => {
    window.clearTimeout(timer);
    document.removeEventListener("visibilitychange", onChange);
  };
}

function readServerDay() {
  return null;
}

export function TodaySign({ todayKey, timeZone, override = null, className }: TodaySignProps) {
  const readLocalDay = useCallback(() => localDayKey(timeZone), [timeZone]);
  const localKey = useSyncExternalStore(subscribeToLocalDay, readLocalDay, readServerDay);
  const settled = localKey !== null;
  const lines = override ?? daySignLines(localKey ?? todayKey);
  const text = signText(lines);
  const [state, setState] = useState<SignState>(() => ({
    text,
    settled,
    characters: nextSignCharacters(null, lines, true),
  }));

  if (state.text !== text || state.settled !== settled) {
    setState({
      text,
      settled,
      characters: state.text === text ? state.characters : nextSignCharacters(state.characters, lines, state.settled),
    });
  }

  const signStyle: SignStyle = { "--sign-em": signColumns(lines) * DOTO_ADVANCE_EM };

  return (
    <div className={cn("@container w-full", className)}>
      <p
        aria-live="polite"
        suppressHydrationWarning
        style={signStyle}
        className="font-dot-round text-[length:min(52px,calc(100cqi/var(--sign-em)))] leading-[0.92] font-bold tracking-normal text-lp-ink sm:text-[length:min(clamp(56px,8.4vw,124px),calc(100cqi/var(--sign-em)))]"
      >
        <span className="sr-only">{`${lines.line1} ${lines.line2}`}</span>
        <span aria-hidden="true" className="block">
          {state.characters.map((line, lineIndex) => (
            <span key={lineIndex} className="block whitespace-pre">
              {line.map((character) => {
                const style: SignCharacterStyle | undefined =
                  character.rank === null
                    ? undefined
                    : {
                        "--i": character.rank,
                        transitionDelay: `calc(var(--i) * ${LANDING_DURATION_MS.signStagger}ms)`,
                      };

                return (
                  <span
                    key={character.key}
                    style={style}
                    className={cn(
                      "rond-100",
                      character.rank !== null &&
                        "motion-safe:transition-[opacity,font-variation-settings] motion-safe:duration-600 motion-safe:ease-lp-out motion-safe:starting:rond-0 motion-safe:starting:opacity-0",
                    )}
                  >
                    {character.char}
                  </span>
                );
              })}
            </span>
          ))}
        </span>
      </p>
    </div>
  );
}
