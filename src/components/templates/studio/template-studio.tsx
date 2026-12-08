"use client";

import { ArrowLeft, RotateCcw } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { FieldControl } from "@/components/templates/fields/field-control";
import { PhonePreview } from "@/components/templates/preview/phone-preview";
import { ExportPanel } from "@/components/templates/studio/export-panel";
import { FieldGroup } from "@/components/templates/studio/field-group";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { SavePanel } from "@/components/wallpapers/save/save-panel";
import { ROUTES } from "@/constants/app/routes";
import { LINK_NOTES } from "@/constants/wallpapers/saved";
import { useTemplateStudio } from "@/hooks/templates/use-template-studio";
import { useSaveWallpaper } from "@/hooks/wallpapers/use-save-wallpaper";
import type { TemplateStudioProps } from "@/types/components/templates";

export function TemplateStudio({ slug, saved }: TemplateStudioProps) {
  const studio = useTemplateStudio(slug, saved);
  const saver = useSaveWallpaper({
    slug,
    saved,
    query: studio.query,
    timeZone: studio.timeZone,
    defaultName: studio.definition?.name ?? slug,
  });
  const [showOverlay, setShowOverlay] = useState(true);

  if (!studio.definition) {
    return null;
  }

  const linkNote = !saver.isSaved ? LINK_NOTES.unsaved : saver.isDirty ? LINK_NOTES.unsavedChanges : LINK_NOTES.saved;
  const placeholder = studio.missing ? `Fill in “${studio.missing.label}” to see your wallpaper` : "Rendering…";

  return (
    <main className="min-h-screen bg-background px-6 py-10">
      <div className="mx-auto grid w-full max-w-5xl gap-10 md:grid-cols-[minmax(0,1fr)_340px] md:items-start">
        <div className="flex flex-col gap-6">
          <header className="space-y-3">
            <Link
              href={saved ? ROUTES.wallpapers : ROUTES.templates}
              className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="size-4" />
              {saved ? "My wallpapers" : "Templates"}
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
          <div className="flex items-center gap-2">
            <Checkbox
              id="show-overlay"
              checked={showOverlay}
              onCheckedChange={(checked) => setShowOverlay(checked === true)}
            />
            <Label htmlFor="show-overlay" className="text-xs font-normal text-muted-foreground">
              Show lock screen overlay
            </Label>
          </div>
          <SavePanel
            name={saver.name}
            onNameChange={saver.setName}
            onSave={saver.save}
            status={saver.status}
            error={saver.error}
            isDirty={saver.isDirty}
            isSaved={saver.isSaved}
            disabled={Boolean(studio.missing)}
          />
          <ExportPanel
            canDownload={Boolean(studio.rendered) && studio.status !== "loading" && !studio.missing}
            onDownload={studio.download}
            shareUrl={studio.shareUrl}
            linkNote={linkNote}
          />
        </aside>
      </div>
    </main>
  );
}
