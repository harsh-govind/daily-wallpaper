"use client";

import { ArrowLeft, RotateCcw } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { FieldControl } from "@/components/templates/fields/field-control";
import { PhonePreview } from "@/components/templates/preview/phone-preview";
import { ExportPanel } from "@/components/templates/studio/export-panel";
import { FieldGroup } from "@/components/templates/studio/field-group";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/app/routes";
import { useTemplateStudio } from "@/hooks/templates/use-template-studio";
import type { TemplateStudioProps } from "@/types/components/templates";

export function TemplateStudio({ slug }: TemplateStudioProps) {
  const studio = useTemplateStudio(slug);
  const [showOverlay, setShowOverlay] = useState(true);

  if (!studio.definition) {
    return null;
  }

  const placeholder = studio.missing ? `Fill in “${studio.missing.label}” to see your wallpaper` : "Rendering…";

  return (
    <main className="min-h-screen bg-background px-6 py-10">
      <div className="mx-auto grid w-full max-w-5xl gap-10 md:grid-cols-[minmax(0,1fr)_340px] md:items-start">
        <div className="flex flex-col gap-6">
          <header className="space-y-3">
            <Link
              href={ROUTES.templates}
              className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="size-4" />
              Templates
            </Link>
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-2">
                <h1 className="text-3xl font-semibold tracking-normal">{studio.definition.name}</h1>
                <p className="text-sm text-muted-foreground">{studio.definition.description}</p>
              </div>
              <Button variant="ghost" size="sm" onClick={studio.reset}>
                <RotateCcw />
                Reset
              </Button>
            </div>
          </header>

          {studio.groups.map((group) => (
            <FieldGroup key={group.title} title={group.title}>
              {group.fields.map((field) => (
                <FieldControl
                  key={field.key}
                  field={field}
                  value={studio.values[field.key] ?? field.defaultValue}
                  onChange={(value) => studio.setValue(field.key, value)}
                />
              ))}
            </FieldGroup>
          ))}
        </div>

        <aside className="flex flex-col items-center gap-4 md:sticky md:top-10">
          <PhonePreview
            device={studio.rendered?.device ?? studio.device}
            widgets={studio.rendered?.widgets ?? studio.widgets}
            imageUrl={studio.missing ? null : (studio.rendered?.url ?? null)}
            loading={studio.status === "loading"}
            showOverlay={showOverlay}
            placeholder={placeholder}
          />
          {studio.error ? <p className="max-w-[320px] text-center text-sm text-destructive">{studio.error}</p> : null}
          <label className="flex items-center gap-2 text-xs text-muted-foreground">
            <input
              type="checkbox"
              checked={showOverlay}
              onChange={(event) => setShowOverlay(event.target.checked)}
            />
            Show lock screen overlay
          </label>
          <ExportPanel
            canDownload={Boolean(studio.rendered) && studio.status !== "loading" && !studio.missing}
            onDownload={studio.download}
            shareUrl={studio.shareUrl}
          />
        </aside>
      </div>
    </main>
  );
}
