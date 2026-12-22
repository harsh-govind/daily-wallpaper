"use client";

import { Search, X } from "lucide-react";
import { useState } from "react";

import { PageShell } from "@/components/layout/page-shell";
import { GallerySection } from "@/components/templates/gallery/gallery-section";
import { DeviceToggle } from "@/components/templates/preview/device-toggle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { ROUTES } from "@/constants/app/routes";
import { PAGE_CONTAINER_CLASS, PAGE_TITLE_CLASS } from "@/constants/app/shell";
import { TEMPLATE_CATEGORIES } from "@/constants/templates/categories";
import { GALLERY_COPY } from "@/constants/templates/gallery";
import { GALLERY_SECTIONS, TEMPLATE_DEFINITIONS } from "@/constants/templates/registry";
import { filterTemplates, galleryHref, parseGalleryCategory } from "@/lib/templates/gallery";
import { splitByPopularity } from "@/lib/templates/registry";
import { cn } from "@/lib/utils";
import type { TemplateGalleryProps } from "@/types/components/templates";
import type { DeviceKind } from "@/types/devices/device";
import type { GalleryFilter } from "@/types/templates/gallery";

export function TemplateGallery({ initialQuery, initialCategory, initialKind, defaultKind }: TemplateGalleryProps) {
  const [filter, setFilter] = useState<GalleryFilter>({ query: initialQuery, category: initialCategory });
  const [kind, setKind] = useState<DeviceKind>(initialKind);
  const templates = filterTemplates(TEMPLATE_DEFINITIONS, filter);
  const filtered = filter.query.trim() !== "" || filter.category !== "all";
  const sections = splitByPopularity(templates, kind);
  const activeLabel = TEMPLATE_CATEGORIES.find((option) => option.id === filter.category)?.label;
  const resultsTitle = filter.category === "all" || !activeLabel
    ? GALLERY_COPY.results(templates.length)
    : `${activeLabel}: ${GALLERY_COPY.results(templates.length)}`;

  const grid = { kind, defaultKind };

  function change(next: Partial<GalleryFilter>, nextKind = kind) {
    const merged = { ...filter, ...next };
    setFilter(merged);
    setKind(nextKind);
    window.history.replaceState(null, "", galleryHref(ROUTES.templates, merged, { kind: nextKind, defaultKind }));
  }

  return (
    <PageShell wide className="pt-8 pb-20 sm:pt-12 sm:pb-24">
      <div className={PAGE_CONTAINER_CLASS}>
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className={PAGE_TITLE_CLASS}>{GALLERY_COPY.heading}</h1>
            <p className="mt-2 max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">{GALLERY_COPY.intro}</p>
          </div>
          <DeviceToggle value={kind} onValueChange={(next) => change({}, next)} className="shrink-0" />
        </div>
      </div>

      <search className="mt-5 block bg-background md:sticky md:top-16 md:z-30">
        <div className={cn(PAGE_CONTAINER_CLASS, "flex flex-col gap-3 py-3 md:flex-row md:items-center md:justify-between")}>
          <div className="relative md:w-88">
            <Search aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="text"
              enterKeyHint="search"
              autoComplete="off"
              spellCheck={false}
              value={filter.query}
              onChange={(event) => change({ query: event.target.value })}
              aria-label={GALLERY_COPY.searchLabel}
              placeholder={GALLERY_COPY.searchPlaceholder}
              className="px-10"
            />
            {filter.query ? (
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label={GALLERY_COPY.clearSearch}
                onClick={() => change({ query: "" })}
                className="absolute top-0 right-0 h-10 text-muted-foreground pointer-coarse:h-11"
              >
                <X />
              </Button>
            ) : null}
          </div>
          <ToggleGroup
            type="single"
            value={filter.category}
            onValueChange={(next) => change({ category: parseGalleryCategory(next) })}
            aria-label={GALLERY_COPY.filterLabel}
            className="-mx-4 w-auto max-w-none scrollbar-none gap-1.5 overflow-x-auto px-4 py-0.5 sm:mx-0 sm:px-0"
          >
            {TEMPLATE_CATEGORIES.map((option) => (
              <ToggleGroupItem
                key={option.id}
                value={option.id}
                className="h-9 rounded-full border border-border px-4 text-sm font-medium hover:bg-secondary data-[state=on]:border-primary data-[state=on]:bg-primary data-[state=on]:text-primary-foreground pointer-coarse:h-11"
              >
                {option.label}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>
      </search>

      <p aria-live="polite" className="sr-only">
        {filtered ? GALLERY_COPY.results(templates.length) : ""}
      </p>

      <div className={cn(PAGE_CONTAINER_CLASS, "mt-5 flex flex-col gap-16")}>
        {!templates.length ? (
          <div className="flex flex-col items-center rounded-2xl bg-muted px-6 py-16 text-center">
            <h2 className="text-xl font-bold tracking-[-0.015em]">{GALLERY_COPY.emptyTitle}</h2>
            <p className="mt-2 text-muted-foreground">{GALLERY_COPY.emptyBody}</p>
            <Button className="mt-6" onClick={() => change({ query: "", category: "all" })}>
              {GALLERY_COPY.emptyAction}
            </Button>
          </div>
        ) : filtered ? (
          <GallerySection id="matching-templates" title={resultsTitle} templates={templates} {...grid} priority />
        ) : (
          <>
            <GallerySection id="popular-templates" title={GALLERY_SECTIONS.popular} templates={sections.popular} {...grid} priority />
            <GallerySection id="more-templates" title={GALLERY_SECTIONS.more} templates={sections.more} {...grid} />
          </>
        )}
      </div>
    </PageShell>
  );
}
