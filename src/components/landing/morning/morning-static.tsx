import Image from "next/image";

import { MorningPhone } from "@/components/landing/morning/morning-phone";
import { MorningScreenChrome } from "@/components/landing/morning/morning-screen-chrome";
import { StaticRing } from "@/components/landing/morning/push-ring";
import { ShortcutsBanner } from "@/components/landing/morning/shortcuts-banner";
import { MORNING_PANEL_LABELS, MORNING_PANELS, MORNING_STEPS } from "@/constants/landing/morning";
import type { MorningViewProps } from "@/types/landing/morning";

export function MorningStatic({ frames, device }: MorningViewProps) {
  return (
    <ol className="mx-auto hidden w-full max-w-[1440px] gap-x-6 gap-y-12 px-4 pt-12 motion-reduce:grid sm:grid-cols-3 sm:px-6 lg:px-12 [@media(max-height:699.98px)]:grid">
      {MORNING_PANELS.map((panel) => (
        <li key={panel.kind} className="flex items-start gap-5 sm:flex-col sm:gap-6">
          <MorningPhone
            device={device}
            size="panel"
            label={
              panel.kind === "after" ? MORNING_PANEL_LABELS.after(frames.dayNumber) : MORNING_PANEL_LABELS[panel.kind]
            }
          >
            <Image
              src={panel.kind === "after" ? frames.toSrc : frames.fromSrc}
              alt=""
              fill
              unoptimized
              sizes="240px"
              className="object-cover"
            />
            <MorningScreenChrome device={device} dateLabel={frames.dateLabel} clock={panel.time} />
            {panel.kind === "running" ? <ShortcutsBanner device={device} shown /> : null}
            {panel.kind === "after" ? <StaticRing ring={frames.ring} /> : null}
          </MorningPhone>
          <div className="min-w-0 flex-1">
            <p className="font-dot-round text-[48px] leading-none font-semibold">
              <time dateTime={panel.time}>{panel.time}</time>
            </p>
            {panel.steps.map((index) => (
              <p key={index} className="mt-3 max-w-[60ch] text-[17px] leading-[1.55] text-pretty text-lp-ink-2">
                {MORNING_STEPS[index]?.body}
              </p>
            ))}
          </div>
        </li>
      ))}
    </ol>
  );
}
