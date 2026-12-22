import type { ReactNode } from "react";

import { Check } from "lucide-react";
import Link from "next/link";

import { PresetSwatchTile } from "@/components/templates/studio/preset-swatch";
import { WallpaperThumb } from "@/components/templates/preview/wallpaper-thumb";
import { PAGE_CONTAINER_CLASS, SECTION_TITLE_CLASS, TEXT_LINK_CLASS } from "@/constants/app/shell";
import { HOME_LINKS, HOW_COPY, HOW_PICK_SLUGS, HOW_PRESET_IDS } from "@/constants/landing/home";
import { STYLE_PRESETS } from "@/constants/templates/presets";
import { THUMBNAIL_QUERY } from "@/constants/templates/shared/api";
import { templateImagePath } from "@/lib/app/routes";
import { cn } from "@/lib/utils";

const VISUALS: Record<(typeof HOW_COPY.steps)[number]["id"], ReactNode> = {
  pick: (
    <div className="grid w-full grid-cols-4 gap-2.5 self-start px-6 pt-8">
      {HOW_PICK_SLUGS.map((slug) => (
        <WallpaperThumb
          key={slug}
          src={templateImagePath(slug, new URLSearchParams(THUMBNAIL_QUERY))}
          alt=""
          sizes="80px"
        />
      ))}
    </div>
  ),
  personalize: (
    <div className="grid w-full max-w-72 grid-cols-3 gap-2.5 px-6">
      {STYLE_PRESETS.filter((preset) => HOW_PRESET_IDS.some((id) => id === preset.id)).map((preset, index) => (
        <PresetSwatchTile key={preset.id} preset={preset} active={index === 1} />
      ))}
    </div>
  ),
  automate: (
    <div className="flex items-center gap-4 rounded-2xl border border-border bg-background py-4 pr-7 pl-4">
      <span className="grid size-10 place-items-center rounded-full bg-primary text-primary-foreground">
        <Check className="size-5" strokeWidth={2.5} />
      </span>
      <div>
        <p className="text-2xl leading-none font-bold tracking-[-0.02em] tabular-nums">{HOW_COPY.updateTime}</p>
        <p className="mt-1.5 text-sm leading-none text-muted-foreground">{HOW_COPY.updateRepeat}</p>
      </div>
    </div>
  ),
};

export function HowSection() {
  return (
    <section id={HOME_LINKS.how.slice(1)} aria-labelledby="how-title" className="scroll-mt-20 border-t border-border">
      <div className={cn(PAGE_CONTAINER_CLASS, "py-16 sm:py-20")}>
        <h2 id="how-title" className={SECTION_TITLE_CLASS}>
          {HOW_COPY.title}
        </h2>
        <ol role="list" className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-6">
          {HOW_COPY.steps.map((step, index) => (
            <li key={step.id}>
              <div aria-hidden="true" className="flex h-44 items-center justify-center overflow-hidden rounded-2xl bg-muted">
                {VISUALS[step.id]}
              </div>
              <h3 className="mt-5 text-lg font-semibold tracking-[-0.01em]">
                {index + 1}. {step.title}
              </h3>
              <p className="mt-1.5 max-w-[38ch] leading-relaxed text-pretty text-muted-foreground">{step.body}</p>
            </li>
          ))}
        </ol>
        <Link href={HOME_LINKS.guide} className={cn(TEXT_LINK_CLASS, "mt-8 inline-block")}>
          {HOW_COPY.guide}
        </Link>
      </div>
    </section>
  );
}
