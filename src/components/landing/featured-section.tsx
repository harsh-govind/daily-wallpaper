import Link from "next/link";

import { TemplateCard } from "@/components/templates/gallery/template-card";
import { Button } from "@/components/ui/button";
import { PAGE_CONTAINER_CLASS, SECTION_TITLE_CLASS } from "@/constants/app/shell";
import { FEATURED_COPY, FEATURED_SLUGS, HOME_LINKS } from "@/constants/landing/home";
import { TEMPLATE_DEFINITIONS } from "@/constants/templates/registry";
import { findTemplateDefinition } from "@/lib/templates/registry";
import { cn } from "@/lib/utils";

export function FeaturedSection() {
  const all = (
    <Button variant="outline" asChild>
      <Link href={HOME_LINKS.templates}>{FEATURED_COPY.all(TEMPLATE_DEFINITIONS.length)}</Link>
    </Button>
  );

  return (
    <section aria-labelledby="featured-title" className="border-t border-border">
      <div className={cn(PAGE_CONTAINER_CLASS, "py-16 sm:py-20")}>
        <h2 id="featured-title" className={SECTION_TITLE_CLASS}>
          {FEATURED_COPY.title}
        </h2>
        <ul role="list" className="mt-8 grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-5">
          {FEATURED_SLUGS.map((slug) => {
            const template = findTemplateDefinition(slug);

            return template ? (
              <li key={slug} className="sm:max-lg:last:hidden">
                <TemplateCard template={template} />
              </li>
            ) : null;
          })}
        </ul>
        <div className="mt-10 flex justify-center">{all}</div>
      </div>
    </section>
  );
}
