"use client";

import Link from "next/link";

import { DeviceToggle } from "@/components/templates/preview/device-toggle";
import { TemplateGrid } from "@/components/templates/gallery/template-grid";
import { Button } from "@/components/ui/button";
import { PAGE_CONTAINER_CLASS, SECTION_TITLE_CLASS } from "@/constants/app/shell";
import { FEATURED_COPY, FEATURED_COUNT, FEATURED_SLUGS, HOME_LINKS } from "@/constants/landing/home";
import { TEMPLATE_DEFINITIONS } from "@/constants/templates/registry";
import { useLandingDevice } from "@/hooks/landing/use-landing-device";
import { galleryHref } from "@/lib/templates/gallery";
import { findTemplateDefinition } from "@/lib/templates/registry";
import { cn } from "@/lib/utils";

export function FeaturedSection() {
  const { kind, setKind, defaultKind } = useLandingDevice();
  const templates = FEATURED_SLUGS.slice(0, FEATURED_COUNT[kind]).flatMap((slug) => findTemplateDefinition(slug) ?? []);

  return (
    <section aria-labelledby="featured-title" className="border-t border-border">
      <div className={cn(PAGE_CONTAINER_CLASS, "py-16 sm:py-20")}>
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h2 id="featured-title" className={SECTION_TITLE_CLASS}>
            {FEATURED_COPY.title}
          </h2>
          <DeviceToggle value={kind} onValueChange={setKind} />
        </div>
        <TemplateGrid templates={templates} kind={kind} defaultKind={defaultKind} />
        <div className="mt-10 flex justify-center">
          <Button variant="outline" asChild>
            <Link href={galleryHref(HOME_LINKS.templates, { query: "", category: "all" }, { kind, defaultKind })}>
              {FEATURED_COPY.all(TEMPLATE_DEFINITIONS.length)}
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
