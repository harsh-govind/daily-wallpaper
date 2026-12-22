import { TemplateCard } from "@/components/templates/gallery/template-card";
import { GALLERY_PRIORITY_COUNT } from "@/constants/templates/gallery";
import { cn } from "@/lib/utils";
import type { TemplateGridProps } from "@/types/components/templates";

export function TemplateGrid({ templates, kind, defaultKind, priority = false }: TemplateGridProps) {
  return (
    <ul
      role="list"
      className={cn(
        "grid gap-x-4 gap-y-9 sm:gap-x-6",
        kind === "desktop" ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5",
      )}
    >
      {templates.map((template, index) => (
        <li key={template.slug}>
          <TemplateCard
            template={template}
            kind={kind}
            defaultKind={defaultKind}
            priority={priority && index < GALLERY_PRIORITY_COUNT}
          />
        </li>
      ))}
    </ul>
  );
}
