import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";

import { DEFAULT_MODEL_ID, IPHONE_MODELS } from "@/constants/devices/iphone";
import {
  SHEET_CONTAINER_CLASS,
  SHEET_FEATURED_SLUGS,
  SHEET_IDS,
  SHEET_LABEL_CLASS,
  SHEET_LINKS,
  SHEET_TEMPLATES_COPY,
} from "@/constants/landing/sheet";
import { TEMPLATE_DEFINITIONS } from "@/constants/templates/registry";
import { templatePath } from "@/lib/app/routes";
import { findIphoneModel } from "@/lib/devices/iphone";
import { indexNumber, sheetCards } from "@/lib/landing/sheet";
import { cn } from "@/lib/utils";
import type { SheetTemplatesProps } from "@/types/landing/sheet";

export function SheetTemplates({ todayKey }: SheetTemplatesProps) {
  const device = findIphoneModel(DEFAULT_MODEL_ID) ?? IPHONE_MODELS[0];
  const count = TEMPLATE_DEFINITIONS.length;
  const cards = sheetCards({
    definitions: TEMPLATE_DEFINITIONS,
    slugs: SHEET_FEATURED_SLUGS,
    todayKey,
  });
  const titleId = `${SHEET_IDS.sheets}-title`;
  const focus =
    "outline-offset-4 focus-visible:outline-2 focus-visible:outline-foreground";

  return (
    <section
      id={SHEET_IDS.sheets}
      aria-labelledby={titleId}
      className={cn(SHEET_CONTAINER_CLASS, "scroll-mt-6 pt-24 pb-10")}
    >
      <div className="grid grid-cols-1 items-end gap-x-5 gap-y-6 lg:grid-cols-12">
        <div className="sheet-rise lg:col-span-7">
          <span className={SHEET_LABEL_CLASS}>
            {SHEET_TEMPLATES_COPY.label}
          </span>
          <h2
            id={titleId}
            className="mt-3 text-[clamp(40px,5vw,72px)] leading-[0.95] font-extrabold tracking-[-0.05em] text-balance"
          >
            {SHEET_TEMPLATES_COPY.title(count)}
          </h2>
        </div>
        <p className="sheet-rise text-[17px] leading-normal text-pretty text-muted-foreground [--rise:1] lg:col-span-4 lg:col-start-9">
          {SHEET_TEMPLATES_COPY.lead(cards.length)}
        </p>
      </div>

      <ul
        role="list"
        className="mt-14 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 sm:gap-y-10 lg:grid-cols-4"
      >
        {cards.map((card, index) => (
          <li
            key={card.slug}
            className="sheet-rise"
            style={{ "--rise": index % 4 } as CSSProperties}
          >
            <Link href={card.href} className={cn("group block", focus)}>
              <figure>
                <Image
                  src={card.image}
                  alt={SHEET_TEMPLATES_COPY.imageAlt(card.name)}
                  width={device.ptWidth}
                  height={device.ptHeight}
                  unoptimized
                  loading="lazy"
                  decoding="async"
                  className="aspect-[9/16] h-auto w-full bg-black object-cover object-center transition-transform duration-150 pointer-fine:group-hover:-translate-y-1"
                />
                <figcaption className="mt-3.5 flex flex-col gap-0.5 border-t border-foreground pt-2">
                  <strong className="text-base font-bold pointer-fine:group-hover:text-signal">
                    {card.name}
                  </strong>
                  <span className="text-[13px] text-muted-foreground tabular-nums">
                    {SHEET_TEMPLATES_COPY.spec(device.pxWidth, device.pxHeight)}
                  </span>
                  <span className="text-[13px] text-muted-foreground">
                    {card.needs}
                  </span>
                </figcaption>
              </figure>
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-18 flex flex-wrap justify-between gap-3 border-t-2 border-foreground pt-3">
        <span className={SHEET_LABEL_CLASS}>
          {SHEET_TEMPLATES_COPY.indexLabel(count)}
        </span>
        <Link
          href={SHEET_LINKS.templates}
          className={cn(
            "text-sm font-bold underline-offset-[3px] hover:underline",
            focus,
          )}
        >
          {SHEET_TEMPLATES_COPY.open}
        </Link>
      </div>
      <ol
        role="list"
        className="mt-1 grid grid-cols-2 gap-x-3 sm:gap-x-5 lg:grid-cols-4"
      >
        {TEMPLATE_DEFINITIONS.map((template, index) => (
          <li
            key={template.slug}
            className="sheet-rise border-b border-border"
            style={{ "--rise": index % 4 } as CSSProperties}
          >
            <Link
              href={templatePath(template.slug)}
              className={cn(
                "flex items-baseline gap-3.5 py-2.5 pointer-fine:hover:text-signal",
                focus,
              )}
            >
              <span className="w-5 text-xs font-bold text-muted-foreground tabular-nums">
                {indexNumber(index)}
              </span>
              <span className="text-[17px] font-semibold tracking-[-0.01em]">
                {template.name}
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
