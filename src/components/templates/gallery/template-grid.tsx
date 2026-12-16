import { TemplateCard } from "@/components/templates/gallery/template-card";
import type { TemplateGridProps } from "@/types/components/templates";

export function TemplateGrid({ templates }: TemplateGridProps) {
  return (
    <div className="grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
      {templates.map((template) => (
        <TemplateCard key={template.slug} template={template} />
      ))}
    </div>
  );
}
