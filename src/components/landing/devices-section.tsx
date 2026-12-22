import Link from "next/link";

import { DesktopSample } from "@/components/landing/desktop-sample";
import { PAGE_CONTAINER_CLASS, SECTION_TITLE_CLASS, TEXT_LINK_CLASS } from "@/constants/app/shell";
import { DESKTOP_MODELS } from "@/constants/devices/desktop";
import { DEVICES_COPY } from "@/constants/landing/home";
import { COMMON_FIELD_KEYS } from "@/constants/templates/shared/common-fields";
import { sampleImagePath } from "@/lib/app/routes";
import { findDesktopModel } from "@/lib/devices/desktop";
import { desktopLookQuery } from "@/lib/templates/desktop-look";
import { cn } from "@/lib/utils";
import type { DevicesSectionProps } from "@/types/landing/home";

export function DevicesSection({ todayKey }: DevicesSectionProps) {
  const { slug, display, position } = DEVICES_COPY.sample;
  const device = findDesktopModel(display) ?? DESKTOP_MODELS[0];
  const imageUrl = sampleImagePath(slug, todayKey, {
    ...desktopLookQuery(slug),
    [COMMON_FIELD_KEYS.screen]: "desktop",
    [COMMON_FIELD_KEYS.display]: device.id,
    [COMMON_FIELD_KEYS.desktopPosition]: position,
  });

  return (
    <section aria-labelledby="devices-title" className="border-t border-border">
      <div className={cn(PAGE_CONTAINER_CLASS, "grid grid-cols-1 items-center gap-10 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16")}>
        <div>
          <h2 id="devices-title" className={SECTION_TITLE_CLASS}>
            {DEVICES_COPY.title}
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-pretty text-muted-foreground">{DEVICES_COPY.lead}</p>
          <div className="mt-8 flex flex-col gap-7">
            {DEVICES_COPY.items.map((item) => (
              <div key={item.id}>
                <h3 className="text-lg font-semibold tracking-[-0.01em]">{item.title}</h3>
                <p className="mt-1 leading-relaxed text-pretty text-muted-foreground">{item.body}</p>
                <Link href={item.href} className={cn(TEXT_LINK_CLASS, "mt-2 inline-block")}>
                  {item.link}
                </Link>
              </div>
            ))}
          </div>
        </div>
        <DesktopSample device={device} imageUrl={imageUrl} label={DEVICES_COPY.sampleLabel} />
      </div>
    </section>
  );
}
