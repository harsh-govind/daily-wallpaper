import Image from "next/image";
import Link from "next/link";

import { DEFAULT_MODEL_ID, IPHONE_MODELS } from "@/constants/devices/iphone";
import {
  SECTION_IDS,
  TODAY_WALL_COLUMNS,
  TODAY_WALL_COPY,
  TODAY_WALL_REPO_URL,
  TODAY_WALL_SPAN_VARS,
} from "@/constants/landing/sections";
import { TEMPLATE_DEFINITIONS } from "@/constants/templates/registry";
import { dailyThumbnailPath, templatePath } from "@/lib/app/routes";
import { findIphoneModel } from "@/lib/devices/iphone";
import { needsFact, ordinal, trailingSpan, wallDate } from "@/lib/landing/sections";
import type { TodayWallProps, WallSpanStyle } from "@/types/landing/sections";

export function TodayWall({ todayKey }: TodayWallProps) {
  const count = TEMPLATE_DEFINITIONS.length;
  const device = findIphoneModel(DEFAULT_MODEL_ID) ?? IPHONE_MODELS[0];
  const titleId = `${SECTION_IDS.wall}-title`;
  const spanStyle: WallSpanStyle = {
    [TODAY_WALL_SPAN_VARS.base]: trailingSpan(count, TODAY_WALL_COLUMNS.base),
    [TODAY_WALL_SPAN_VARS.sm]: trailingSpan(count, TODAY_WALL_COLUMNS.sm),
    [TODAY_WALL_SPAN_VARS.lg]: trailingSpan(count, TODAY_WALL_COLUMNS.lg),
  };

  return (
    <section id={SECTION_IDS.wall} aria-labelledby={titleId} className="scroll-mt-6">
      <div className="mx-auto w-full max-w-[1440px] px-4 py-24 sm:px-6 md:py-32 lg:px-12">
        <h2
          id={titleId}
          className="max-w-[24ch] text-[clamp(32px,4vw,48px)] leading-[1.05] font-semibold tracking-[-0.03em] text-balance text-lp-ink"
        >
          {TODAY_WALL_COPY.title(wallDate(todayKey))}
        </h2>
        <p className="mt-5 max-w-[60ch] text-[17px] leading-[1.55] text-pretty text-lp-ink-2">
          {TODAY_WALL_COPY.lead(count)}
        </p>
        <ul className="mt-12 grid grid-cols-2 gap-px border border-lp-line bg-lp-line sm:grid-cols-3 lg:grid-cols-6">
          {TEMPLATE_DEFINITIONS.map((template) => (
            <li key={template.slug} className="bg-lp-bg">
              <Link
                href={templatePath(template.slug)}
                className="group flex h-full flex-col gap-3 p-3 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-lp-focus sm:p-4"
              >
                <Image
                  src={dailyThumbnailPath(template.slug, todayKey)}
                  alt={TODAY_WALL_COPY.imageAlt(template.name)}
                  width={device.ptWidth}
                  height={device.ptHeight}
                  unoptimized
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full rounded-[10px] bg-lp-frame wallpaper-outline"
                />
                <span className="flex flex-col gap-1">
                  <span className="text-[15px] leading-[1.3] font-medium text-lp-ink transition-colors duration-150 ease-lp-out pointer-fine:group-hover:text-lp-ink-2">
                    {template.name}
                  </span>
                  <span className="text-[13px] leading-[1.4] text-pretty text-lp-ink-2">{template.tagline}</span>
                  <span className="mt-1 font-mono text-[12px] leading-[1.5] text-lp-ink-2">{needsFact(template)}</span>
                </span>
              </Link>
            </li>
          ))}
          <li
            style={spanStyle}
            className="col-span-(--wall-span) bg-lp-bg sm:col-span-(--wall-span-sm) lg:col-span-(--wall-span-lg)"
          >
            <a
              href={TODAY_WALL_REPO_URL}
              target="_blank"
              rel="noreferrer"
              className="group flex h-full min-h-40 flex-col justify-end gap-2 p-4 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-lp-focus sm:p-6"
            >
              <span className="text-[20px] leading-[1.2] font-semibold tracking-[-0.01em] text-lp-ink transition-colors duration-150 ease-lp-out pointer-fine:group-hover:text-lp-ink-2">
                {TODAY_WALL_COPY.addTitle(ordinal(count + 1))}
              </span>
              <span className="max-w-[48ch] text-[15px] leading-[1.55] text-pretty text-lp-ink-2">
                {TODAY_WALL_COPY.addLead}
                <code className="font-mono text-[13px] [overflow-wrap:anywhere] text-lp-ink">
                  {TODAY_WALL_COPY.addPath}
                </code>
                {TODAY_WALL_COPY.addTail}
              </span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
