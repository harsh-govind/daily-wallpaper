import Image from "next/image";
import Link from "next/link";

import { THUMBNAIL_QUERY } from "@/constants/templates/shared/api";
import { templateImagePath, templatePath } from "@/lib/app/routes";
import type { TemplateCardProps } from "@/types/components/templates";

export function TemplateCard({ template }: TemplateCardProps) {
  return (
    <Link
      href={templatePath(template.slug)}
      className="group flex flex-col gap-3 rounded-2xl p-2 transition-colors hover:bg-muted"
    >
      <div className="relative aspect-[9/19.5] w-full overflow-hidden rounded-[18px] border-4 border-neutral-800 bg-black shadow-lg transition-transform group-hover:-translate-y-0.5">
        <Image
          src={templateImagePath(template.slug, new URLSearchParams(THUMBNAIL_QUERY))}
          alt={`${template.name} wallpaper preview`}
          fill
          unoptimized
          sizes="200px"
          className="object-cover"
        />
      </div>
      <div className="space-y-0.5 px-1">
        <div className="flex items-center gap-2">
          <h2 className="text-sm font-medium">{template.name}</h2>
          {template.isNew ? (
            <span className="rounded-full bg-foreground px-1.5 py-px text-[10px] font-medium text-background">New</span>
          ) : null}
        </div>
        <p className="text-xs text-muted-foreground">{template.tagline}</p>
      </div>
    </Link>
  );
}
