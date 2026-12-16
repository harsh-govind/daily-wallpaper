import { TemplateGrid } from "@/components/templates/gallery/template-grid";
import { sectionRange } from "@/lib/templates/gallery";
import type { GallerySectionProps } from "@/types/components/templates";

export function GallerySection({ id, title, templates }: GallerySectionProps) {
  const range = sectionRange(templates);

  return (
    <section className="flex flex-col gap-8" aria-labelledby={id}>
      <div className="flex items-baseline justify-between gap-4 border-t-2 border-foreground pt-3">
        <h2 id={id} className="text-xs font-semibold tracking-[0.12em] uppercase">
          {title}
        </h2>
        {range ? (
          <span className="text-xs font-semibold tracking-[0.12em] text-muted-foreground tabular-nums">{range}</span>
        ) : null}
      </div>
      <TemplateGrid templates={templates} />
    </section>
  );
}
