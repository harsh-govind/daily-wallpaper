import { TemplateCard } from "@/components/templates/gallery/template-card";
import { GALLERY_PRIORITY_COUNT } from "@/constants/templates/gallery";
import type { GallerySectionProps } from "@/types/components/templates";

export function GallerySection({ id, title, templates, priority = false }: GallerySectionProps) {
  return (
    <section aria-labelledby={id}>
      <h2 id={id} className="text-xl font-bold tracking-[-0.015em]">
        {title}
      </h2>
      <ul role="list" className="mt-5 grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-5">
        {templates.map((template, index) => (
          <li key={template.slug}>
            <TemplateCard template={template} priority={priority && index < GALLERY_PRIORITY_COUNT} />
          </li>
        ))}
      </ul>
    </section>
  );
}
