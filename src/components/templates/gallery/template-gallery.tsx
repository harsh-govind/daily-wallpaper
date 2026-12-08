"use client";

import { Bookmark } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { TemplateCard } from "@/components/templates/gallery/template-card";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/app/routes";
import { TEMPLATE_CATEGORIES } from "@/constants/templates/categories";
import { TEMPLATE_DEFINITIONS } from "@/constants/templates/registry";
import { SEGMENT_CLASS } from "@/constants/templates/fields";
import { cn } from "@/lib/utils";
import type { TemplateCategory } from "@/types/templates/definition";

export function TemplateGallery() {
  const [category, setCategory] = useState<TemplateCategory | "all">("all");
  const templates = TEMPLATE_DEFINITIONS.filter(
    (template) => category === "all" || template.category === category,
  );

  return (
    <main className="min-h-screen bg-background px-6 py-10">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
        <header className="flex items-start justify-between gap-4">
          <div className="min-w-0 space-y-2">
            <h1 className="text-3xl font-semibold tracking-normal">Templates</h1>
            <p className="text-sm text-muted-foreground">
              Living lock screen wallpapers for iPhone. Pick one, make it yours, and let it update itself every day.
            </p>
          </div>
          <Button variant="outline" className="shrink-0" asChild>
            <Link href={ROUTES.wallpapers}>
              <Bookmark />
              My wallpapers
            </Link>
          </Button>
        </header>

        <nav className="flex flex-wrap gap-1">
          {TEMPLATE_CATEGORIES.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => setCategory(option.id)}
              aria-pressed={option.id === category}
              className={cn(
                SEGMENT_CLASS,
                "px-3",
                option.id === category ? "bg-foreground text-background" : "text-muted-foreground hover:bg-muted",
              )}
            >
              {option.label}
            </button>
          ))}
        </nav>

        <div className="grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 lg:grid-cols-5">
          {templates.map((template) => (
            <TemplateCard key={template.slug} template={template} />
          ))}
        </div>
      </div>
    </main>
  );
}
