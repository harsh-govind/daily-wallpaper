"use client";

import { ArrowLeft, RotateCcw } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";

import { FieldControl } from "@/components/templates/fields/field-control";
import { PhonePreview } from "@/components/templates/preview/phone-preview";
import { ExportPanel } from "@/components/templates/studio/export-panel";
import { FieldGroup } from "@/components/templates/studio/field-group";
import { PresetStrip } from "@/components/templates/studio/preset-strip";
import { SetupWizardDialog } from "@/components/shortcuts/setup/setup-wizard-dialog";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { SavePanel } from "@/components/wallpapers/save/save-panel";
import { ROUTES } from "@/constants/app/routes";
import { SETUP_WIZARD } from "@/constants/shortcuts/setup";
import { STUDIO_COLUMN_MIN_WIDTH, STUDIO_MAX_COLUMNS } from "@/constants/templates/studio";
import { LINK_NOTES, SAVE_MESSAGES } from "@/constants/wallpapers/saved";
import { useAuth } from "@/hooks/auth/use-auth";
import { useColumnCount } from "@/hooks/templates/use-column-count";
import { useTemplateStudio } from "@/hooks/templates/use-template-studio";
import { distributeGroups } from "@/lib/templates/studio";
import { useSaveWallpaper } from "@/hooks/wallpapers/use-save-wallpaper";
import { savedImagePath } from "@/lib/app/routes";
import type { TemplateStudioProps } from "@/types/components/templates";

export function TemplateStudio({ slug, saved, preferences, setup }: TemplateStudioProps) {
  const studio = useTemplateStudio(slug, saved, preferences);
  const saver = useSaveWallpaper({
    slug,
    saved,
    query: studio.query,
    timeZone: studio.timeZone,
    defaultName: studio.definition?.name ?? slug,
  });
  const { isAuthenticated } = useAuth();
  const [showOverlay, setShowOverlay] = useState(true);
  const [setupId, setSetupId] = useState<string | null>(null);
  const [setupOpen, setSetupOpen] = useState(false);
  const [settingUpPhone, setSettingUpPhone] = useState(false);
  const [columnsRef, columnCount] = useColumnCount(STUDIO_COLUMN_MIN_WIDTH, STUDIO_MAX_COLUMNS);

  if (!studio.definition) {
    return null;
  }

  async function copyUrl() {
    const publicId = await saver.ensureSaved();

    if (!publicId) {
      throw new Error(saver.error ?? SAVE_MESSAGES.failed);
    }

    return `${window.location.origin}${savedImagePath(publicId)}`;
  }

  async function setUpPhone() {
    setSettingUpPhone(true);
    const publicId = await saver.ensureSaved();
    setSettingUpPhone(false);

    if (!publicId) {
      toast.error(saver.error ?? SETUP_WIZARD.failed);
      return;
    }

    setSetupId(publicId);
    setSetupOpen(true);
  }

  const linkNote = !isAuthenticated
    ? LINK_NOTES.signedOut
    : !saver.isSaved ? LINK_NOTES.unsaved : saver.isDirty ? LINK_NOTES.unsavedChanges : LINK_NOTES.saved;
  const placeholder = studio.missing ? `Fill in “${studio.missing.label}” to see your wallpaper` : "Rendering…";

  return (
    <main id="main-content" className="bg-background md:grid md:h-screen md:grid-cols-[minmax(0,1fr)_minmax(320px,380px)] md:overflow-hidden">
      <div className="flex min-h-0 flex-col gap-6 px-6 pt-8 md:h-screen md:px-8">
        <header className="flex items-start justify-between gap-4">
          <div className="min-w-0 space-y-2">
            <Link
              href={saved ? ROUTES.wallpapers : ROUTES.templates}
              className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="size-4" />
              {saved ? "My wallpapers" : "Templates"}
            </Link>
            <h1 className="text-3xl font-semibold tracking-normal">{studio.definition.name}</h1>
            <p className="max-w-2xl text-sm text-muted-foreground">{studio.definition.description}</p>
          </div>
          <Button variant="ghost" size="sm" className="shrink-0" onClick={studio.reset}>
            <RotateCcw />
            Reset
          </Button>
        </header>

        <PresetStrip activeId={studio.activePresetId} onApply={studio.applyPreset} />

        <div
          ref={columnsRef}
          className="grid min-h-0 flex-1 gap-4"
          style={{ gridTemplateColumns: `repeat(${columnCount}, minmax(0, 1fr))` }}
        >
          {distributeGroups(studio.groups, columnCount).map((column) => (
            <div
              key={column.map((group) => group.title).join("|")}
              className="flex min-h-0 flex-col gap-4 pb-8 md:-mr-2 md:overflow-y-auto md:pr-2"
            >
              {column.map((group) => (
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
          ))}
        </div>
      </div>

      <aside className="flex flex-col items-center gap-3 border-t bg-muted/30 px-6 pt-6 pb-16 md:h-screen md:min-h-0 md:border-t-0 md:border-l md:pt-6">
        <div className="flex h-[70vh] w-full min-h-0 items-center justify-center md:h-auto md:flex-1">
          <PhonePreview
            device={studio.rendered?.device ?? studio.device}
            widgets={studio.rendered?.widgets ?? studio.widgets}
            imageUrl={studio.missing ? null : (studio.rendered?.url ?? null)}
            loading={studio.status === "loading"}
            showOverlay={showOverlay}
            placeholder={placeholder}
          />
        </div>
        {studio.error ? <p role="alert" className="max-w-[320px] text-center text-sm text-destructive">{studio.error}</p> : null}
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
        {isAuthenticated ? <SavePanel
          name={saver.name}
          onNameChange={saver.setName}
          onSave={saver.save}
          status={saver.status}
          error={saver.error}
          isDirty={saver.isDirty}
          isSaved={saver.isSaved}
          disabled={Boolean(studio.missing)}
        /> : null}
        <ExportPanel
          canDownload={Boolean(studio.rendered) && studio.status !== "loading" && !studio.missing}
          onDownload={studio.download}
          canCopy={!studio.missing}
          onCopyUrl={copyUrl}
          onSetUpPhone={setUpPhone}
          settingUpPhone={settingUpPhone}
          linkNote={linkNote}
          requiresSignIn={!isAuthenticated}
        />
      </aside>
      <SetupWizardDialog
        name={saver.name}
        publicId={setupId}
        setup={setup}
        open={setupOpen}
        onOpenChange={setSetupOpen}
      />
    </main>
  );
}
