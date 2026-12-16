import Image from "next/image";
import Link from "next/link";

import { THUMBNAIL_QUERY } from "@/constants/templates/shared/api";
import { GALLERY_COPY, GALLERY_THUMB_SIZES } from "@/constants/templates/gallery";
import { templateImagePath, templatePath } from "@/lib/app/routes";
import { needsCaption, templateNumber } from "@/lib/templates/gallery";
import type { TemplateCardProps } from "@/types/components/templates";

export function TemplateCard({ template }: TemplateCardProps) {
  return (
    <Link
      href={templatePath(template.slug)}
      className="group flex flex-col outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
    >
      <div className="relative aspect-[9/19.5] w-full overflow-hidden border border-border bg-foreground transition-transform duration-150 group-hover:-translate-y-0.5">
        <Image
          src={templateImagePath(template.slug, new URLSearchParams(THUMBNAIL_QUERY))}
          alt={GALLERY_COPY.previewAlt(template.name)}
          fill
          unoptimized
          sizes={GALLERY_THUMB_SIZES}
          className="object-cover"
        />
      </div>
      <div className="mt-3 flex items-baseline gap-3 border-t border-foreground pt-2">
        <span className="w-6 shrink-0 text-xs font-bold tabular-nums text-muted-foreground">
          {templateNumber(template)}
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="flex items-baseline gap-2 text-base leading-tight font-bold tracking-[-0.01em] group-hover:text-signal">
            {template.name}
            {template.isNew ? (
              <span className="text-[10px] font-semibold tracking-[0.12em] text-signal uppercase">
                {GALLERY_COPY.newBadge}
              </span>
            ) : null}
          </h3>
          <p className="mt-1 text-xs font-semibold tracking-[0.02em] text-muted-foreground">{needsCaption(template)}</p>
        </div>
      </div>
    </Link>
  );
}
