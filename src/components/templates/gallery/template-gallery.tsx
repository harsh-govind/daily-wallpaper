"use client";

import { useState } from "react";

import { SiteHeader } from "@/components/layout/site-header";
import { GallerySection } from "@/components/templates/gallery/gallery-section";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { TEMPLATE_CATEGORIES } from "@/constants/templates/categories";
import { GALLERY_COPY } from "@/constants/templates/gallery";
import { GALLERY_SECTIONS, TEMPLATE_DEFINITIONS } from "@/constants/templates/registry";
import { templateRange } from "@/lib/templates/gallery";
import { splitByPopularity } from "@/lib/templates/registry";
import type { TemplateCategory } from "@/types/templates/definition";
import { SignalStop } from "@/components/brand/signal-stop";

export function TemplateGallery() {
  const [category, setCategory] = useState<TemplateCategory | "all">("all");
  const templates = TEMPLATE_DEFINITIONS.filter(
    (template) => category === "all" || template.category === category,
  );
  const sections = category === "all" ? splitByPopularity(templates) : null;
  const active = TEMPLATE_CATEGORIES.find((option) => option.id === category);

  return (
    <main id="main-content" className="min-h-screen bg-background px-[clamp(18px,3.5vw,40px)] pt-5 pb-24">
      <div className="mx-auto flex w-full max-w-[1360px] flex-col">
        <SiteHeader />

        <header className="mt-6 grid grid-cols-1 gap-5 border-t-2 border-foreground pt-2 md:grid-cols-12">
          <div className="min-w-0 md:col-span-7">
            <div className="grid grid-cols-3 gap-5 text-xs font-semibold tracking-[0.12em] text-muted-foreground uppercase">
              <span>{GALLERY_COPY.label}</span>
              <span>{GALLERY_COPY.index}</span>
              <span>{templateRange()}</span>
            </div>
            <p
              aria-hidden
              className="mt-6 -ml-[0.06em] text-[clamp(160px,26vw,380px)] leading-[0.76] font-black tracking-[-0.045em]"
            >
              {TEMPLATE_DEFINITIONS.length}
              <SignalStop />
            </p>
          </div>
          <div className="flex min-w-0 flex-col justify-end md:col-span-5 md:pb-2">
            <h1 className="text-[clamp(34px,4.2vw,60px)] leading-none font-extrabold tracking-[-0.045em]">
              {GALLERY_COPY.heading}
            </h1>
            <p className="mt-5 max-w-[31em] text-lg leading-relaxed text-muted-foreground">{GALLERY_COPY.intro}</p>
            <p className="mt-4 text-xs font-semibold tracking-[0.12em] text-muted-foreground uppercase">
              {GALLERY_COPY.facts.join(GALLERY_COPY.factSeparator)}
            </p>
          </div>
        </header>

        <ToggleGroup
          type="single"
          spacing={0}
          value={category}
          onValueChange={(next) => {
            const match = TEMPLATE_CATEGORIES.find((option) => option.id === next);
            if (match) {
              setCategory(match.id);
            }
          }}
          aria-label={GALLERY_COPY.filterLabel}
          className="mt-16 w-full flex-wrap justify-start border-y border-border"
        >
          {TEMPLATE_CATEGORIES.map((option) => (
            <ToggleGroupItem
              key={option.id}
              value={option.id}
              className="h-11 rounded-none border-b-2 border-transparent px-4 text-sm font-semibold hover:bg-transparent hover:text-signal data-[state=on]:border-signal data-[state=on]:bg-transparent data-[state=on]:text-foreground"
            >
              {option.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>

        <div className="mt-12 flex flex-col gap-20">
          {sections ? (
            <>
              <GallerySection id="popular-templates" title={GALLERY_SECTIONS.popular} templates={sections.popular} />
              <GallerySection id="more-templates" title={GALLERY_SECTIONS.more} templates={sections.more} />
            </>
          ) : (
            <GallerySection id="category-templates" title={active?.label ?? GALLERY_COPY.label} templates={templates} />
          )}
        </div>
      </div>
    </main>
  );
}
