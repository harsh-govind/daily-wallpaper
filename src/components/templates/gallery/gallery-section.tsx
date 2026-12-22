import { TemplateGrid } from "@/components/templates/gallery/template-grid";
import type { GallerySectionProps } from "@/types/components/templates";

export function GallerySection({ id, title, ...grid }: GallerySectionProps) {
  return (
    <section aria-labelledby={id}>
      <h2 id={id} className="mb-5 text-xl font-bold tracking-[-0.015em]">
        {title}
      </h2>
      <TemplateGrid {...grid} />
    </section>
  );
}
