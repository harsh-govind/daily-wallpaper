"use client";

import type { KeyboardEvent } from "react";

import { HERO_COPY, PALETTE_KEY_STEPS } from "@/constants/landing/hero";
import { cn } from "@/lib/utils";
import type { PaletteDotsProps } from "@/types/landing/hero";

export function PaletteDots({ palettes, value, onChange, className }: PaletteDotsProps) {
  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const step = PALETTE_KEY_STEPS[event.key];

    if (!step) {
      return;
    }

    event.preventDefault();
    const index = palettes.findIndex((palette) => palette.id === value);
    const next = (Math.max(0, index) + step + palettes.length) % palettes.length;
    const buttons = event.currentTarget.querySelectorAll<HTMLButtonElement>("[role='radio']");

    onChange(palettes[next]);
    buttons[next]?.focus();
  }

  return (
    <div
      role="radiogroup"
      aria-label={HERO_COPY.paletteLabel}
      onKeyDown={handleKeyDown}
      className={cn("-mx-3 flex flex-wrap pointer-fine:-mx-1", className)}
    >
      {palettes.map((palette) => {
        const checked = palette.id === value;

        return (
          <button
            key={palette.id}
            type="button"
            role="radio"
            aria-checked={checked}
            aria-label={palette.label}
            title={palette.label}
            tabIndex={checked ? 0 : -1}
            onClick={() => onChange(palette)}
            className="grid size-11 place-items-center rounded-full transition-transform duration-120 ease-lp-out active:scale-[0.97] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-lp-focus pointer-fine:size-[26px]"
          >
            <span
              aria-hidden="true"
              className={cn(
                "size-[18px] rounded-full outline outline-1 -outline-offset-1 outline-lp-ink/35 ring-lp-ink dark:outline-lp-ink/15 ring-offset-2 ring-offset-lp-bg",
                checked && "ring-1",
              )}
              style={{ backgroundColor: palette.accent }}
            />
          </button>
        );
      })}
    </div>
  );
}
