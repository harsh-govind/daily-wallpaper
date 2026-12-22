import type { CSSProperties } from "react";
import Link from "next/link";

import { SheetDesktopScreen } from "@/components/landing/sheet-desktop-screen";
import { DESKTOP_MODELS } from "@/constants/devices/desktop";
import { COMMON_FIELD_KEYS } from "@/constants/templates/shared/common-fields";
import {
  SHEET_CONTAINER_CLASS,
  SHEET_DESKTOP_COPY,
  SHEET_DESKTOP_SAMPLE,
  SHEET_IDS,
  SHEET_LABEL_CLASS,
  SHEET_LINKS,
  SHEET_SECTION_TITLE_CLASS,
} from "@/constants/landing/sheet";
import { TEMPLATE_DEFINITIONS } from "@/constants/templates/registry";
import { sampleImagePath } from "@/lib/app/routes";
import { findDesktopModel } from "@/lib/devices/desktop";
import { cn } from "@/lib/utils";
import type { SheetTemplatesProps } from "@/types/landing/sheet";

export function SheetDesktop({ todayKey }: SheetTemplatesProps) {
  const { slug, display, position } = SHEET_DESKTOP_SAMPLE;
  const device = findDesktopModel(display) ?? DESKTOP_MODELS[0];
  const name = TEMPLATE_DEFINITIONS.find((definition) => definition.slug === slug)?.name ?? slug;
  const imageUrl = sampleImagePath(slug, todayKey, {
    [COMMON_FIELD_KEYS.screen]: "desktop",
    [COMMON_FIELD_KEYS.display]: device.id,
    [COMMON_FIELD_KEYS.desktopPosition]: position,
  });
  const titleId = `${SHEET_IDS.desktop}-title`;

  return (
    <section id={SHEET_IDS.desktop} aria-labelledby={titleId} className={cn(SHEET_CONTAINER_CLASS, "scroll-mt-6")}>
      <div className="grid grid-cols-1 gap-x-5 gap-y-12 border-t-2 border-foreground py-24 lg:grid-cols-12">
        <div className="sheet-rise lg:col-span-4">
          <span className={SHEET_LABEL_CLASS}>{SHEET_DESKTOP_COPY.label}</span>
          <h2 id={titleId} className={cn(SHEET_SECTION_TITLE_CLASS, "mt-3")}>
            {SHEET_DESKTOP_COPY.title}
          </h2>
          <p className="mt-5 text-[17px] leading-normal text-pretty text-muted-foreground">{SHEET_DESKTOP_COPY.lead}</p>
          <Link
            href={SHEET_LINKS.desktopGuide}
            className="mt-5 inline-block text-sm font-bold underline-offset-[3px] outline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-foreground"
          >
            {SHEET_DESKTOP_COPY.guide}
          </Link>
        </div>

        <figure className="sheet-rise min-w-0 [--rise:1] lg:col-span-7 lg:col-start-6">
          <SheetDesktopScreen device={device} imageUrl={imageUrl} label={SHEET_DESKTOP_COPY.imageLabel(name)} />
          <figcaption className="mt-5 flex flex-col gap-1.5">
            {SHEET_DESKTOP_COPY.commands.map((item) => (
              <p
                key={item.platform}
                className="flex min-w-0 gap-3 bg-foreground px-4 py-3 font-mono text-[13px] font-semibold text-background"
              >
                <span className="w-16 shrink-0 text-signal">{item.platform}</span>
                <span className="min-w-0 [overflow-wrap:anywhere]">{item.command}</span>
              </p>
            ))}
          </figcaption>
        </figure>

        <ol role="list" className="grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-3 lg:col-span-12">
          {SHEET_DESKTOP_COPY.points.map((point, index) => (
            <li
              key={point.title}
              style={{ "--rise": index } as CSSProperties}
              className="sheet-rise border-t-2 border-foreground pt-3.5"
            >
              <h3 className="text-[21px] font-bold tracking-[-0.02em]">{point.title}</h3>
              <p className="mt-2 text-base leading-normal text-pretty text-muted-foreground">{point.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
