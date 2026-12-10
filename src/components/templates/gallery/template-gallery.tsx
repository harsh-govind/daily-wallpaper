"use client";

import { useState } from "react";

import { SiteHeader } from "@/components/layout/site-header";
import { TemplateGrid } from "@/components/templates/gallery/template-grid";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { TEMPLATE_CATEGORIES } from "@/constants/templates/categories";
import { GALLERY_SECTIONS, TEMPLATE_DEFINITIONS } from "@/constants/templates/registry";
import { splitByPopularity } from "@/lib/templates/registry";
import type { TemplateCategory } from "@/types/templates/definition";

export function TemplateGallery() {
  const [category, setCategory] = useState<TemplateCategory | "all">("all");
  const templates = TEMPLATE_DEFINITIONS.filter(
    (template) => category === "all" || template.category === category,
  );
  const sections = category === "all" ? splitByPopularity(templates) : null;

  return (
    <main id="main-content" className="min-h-screen bg-background px-6 pt-5 pb-10">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
        <SiteHeader />
        <header className="space-y-2">
          <h1 className="text-3xl font-semibold tracking-normal">Templates</h1>
          <p className="text-sm text-muted-foreground">
            Living lock screen wallpapers for iPhone. Pick one, make it yours, and let it update itself every day.
          </p>
        </header>

        <ToggleGroup
          type="single"
          size="sm"
          value={category}
          onValueChange={(next) => {
            const match = TEMPLATE_CATEGORIES.find((option) => option.id === next);
            if (match) {
              setCategory(match.id);
            }
          }}
          aria-label="Category"
          className="flex-wrap"
        >
          {TEMPLATE_CATEGORIES.map((option) => (
            <ToggleGroupItem key={option.id} value={option.id} className="px-3">
              {option.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>

        {sections ? (
          <>
            <section className="flex flex-col gap-4" aria-labelledby="popular-templates">
              <h2 id="popular-templates" className="text-lg font-medium">
                {GALLERY_SECTIONS.popular}
              </h2>
              <TemplateGrid templates={sections.popular} />
            </section>
            <section className="flex flex-col gap-4 border-t pt-8" aria-labelledby="more-templates">
              <h2 id="more-templates" className="text-lg font-medium">
                {GALLERY_SECTIONS.more}
              </h2>
              <TemplateGrid templates={sections.more} />
            </section>
          </>
        ) : (
          <TemplateGrid templates={templates} />
        )}
      </div>
    </main>
  );
}
