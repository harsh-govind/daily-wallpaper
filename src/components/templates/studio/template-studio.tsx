"use client";

import { ArrowLeft, RotateCcw } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";

import { FieldControl } from "@/components/templates/fields/field-control";
import { ScreenPreview } from "@/components/templates/preview/screen-preview";
import { ExportPanel } from "@/components/templates/studio/export-panel";
import { FieldGroup } from "@/components/templates/studio/field-group";
import { PresetStrip } from "@/components/templates/studio/preset-strip";
import { DesktopSetupDialog } from "@/components/shortcuts/desktop/desktop-setup-dialog";
import { SetupWizardDialog } from "@/components/shortcuts/setup/setup-wizard-dialog";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { SavePanel } from "@/components/wallpapers/save/save-panel";
import { ROUTES } from "@/constants/app/routes";
import { SETUP_WIZARD } from "@/constants/shortcuts/setup";
import { EXPORT_COPY, STUDIO_COLUMN_MIN_WIDTH, STUDIO_COPY, STUDIO_MAX_COLUMNS } from "@/constants/templates/studio";
import { LINK_NOTES, SAVE_MESSAGES } from "@/constants/wallpapers/saved";
import { useAuth } from "@/hooks/auth/use-auth";
import { useColumnCount } from "@/hooks/templates/use-column-count";
import { useTemplateStudio } from "@/hooks/templates/use-template-studio";
import { indexNumber, templateNumber } from "@/lib/templates/gallery";
import { distributeGroups } from "@/lib/templates/studio";
import { useSaveWallpaper } from "@/hooks/wallpapers/use-save-wallpaper";
import { savedImagePath } from "@/lib/app/routes";
import type { TemplateStudioProps } from "@/types/components/templates";
import { SignalStop } from "@/components/brand/signal-stop";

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
    const wallpaper = await saver.ensureSaved();

    if (!wallpaper) {
      throw new Error(saver.error ?? SAVE_MESSAGES.failed);
    }

    return `${window.location.origin}${savedImagePath(wallpaper.publicId)}`;
  }

  async function setUpPhone() {
    setSettingUpPhone(true);
    const wallpaper = await saver.ensureSaved();
    setSettingUpPhone(false);

    if (!wallpaper) {
      toast.error(saver.error ?? SETUP_WIZARD.failed);
      return;
    }

    setSetupId(wallpaper.id);
    setSetupOpen(true);
  }

  const onDesktop = studio.device.kind === "desktop";
  const SetupDialog = onDesktop ? DesktopSetupDialog : SetupWizardDialog;
  const linkNote = !isAuthenticated
    ? LINK_NOTES.signedOut
    : !saver.isSaved ? LINK_NOTES.unsaved : saver.isDirty ? LINK_NOTES.unsavedChanges : LINK_NOTES.saved;
  const placeholder = studio.missing ? STUDIO_COPY.missing(studio.missing.label) : STUDIO_COPY.rendering;
  const groupNumber = (title: string) =>
    indexNumber(studio.groups.findIndex((group) => group.title === title) + 1);

  return (
    <main
      id="main-content"
      className="bg-background md:grid md:h-screen md:grid-cols-[minmax(0,1fr)_minmax(340px,420px)] md:overflow-hidden"
    >
      <div className="flex min-h-0 flex-col gap-8 px-[clamp(18px,3.5vw,40px)] pt-5 md:h-screen">
        <header className="flex flex-col gap-6">
          <div className="flex items-center justify-between gap-4 border-b-2 border-foreground pb-3">
            <Link
              href={saved ? ROUTES.wallpapers : ROUTES.templates}
              className="inline-flex items-center gap-1.5 text-sm font-semibold hover:text-signal"
            >
              <ArrowLeft className="size-4" />
              {saved ? STUDIO_COPY.backToSaved : STUDIO_COPY.backToTemplates}
            </Link>
            <Button variant="ghost" size="sm" className="shrink-0 font-semibold" onClick={studio.reset}>
              <RotateCcw />
              {STUDIO_COPY.reset}
            </Button>
          </div>
          <div className="grid gap-4 lg:grid-cols-12 lg:gap-5">
            <div className="flex min-w-0 items-baseline gap-4 lg:col-span-7">
              <span
                aria-hidden
                className="text-[clamp(56px,7vw,104px)] leading-[0.76] font-black tracking-[-0.045em]"
              >
                {templateNumber(studio.definition)}
                <SignalStop />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold tracking-[0.12em] text-muted-foreground uppercase">
                  {STUDIO_COPY.templateLabel}
                </p>
                <h1 className="mt-1 text-[clamp(30px,3.4vw,48px)] leading-none font-extrabold tracking-[-0.045em]">
                  {studio.definition.name}
                </h1>
              </div>
            </div>
            <p className="max-w-[34em] text-base leading-relaxed text-muted-foreground lg:col-span-5 lg:self-end">
              {studio.definition.description}
            </p>
          </div>
        </header>

        <PresetStrip activeId={studio.activePresetId} onApply={studio.applyPreset} />

        <div
          ref={columnsRef}
          className="grid min-h-0 flex-1 gap-x-8"
          style={{ gridTemplateColumns: `repeat(${columnCount}, minmax(0, 1fr))` }}
        >
          {distributeGroups(studio.groups, columnCount).map((column) => (
            <div
              key={column.map((group) => group.title).join("|")}
              className="flex min-h-0 flex-col pb-8 md:-mr-2 md:overflow-y-auto md:pr-2"
            >
              {column.map((group) => (
                <FieldGroup key={group.title} title={group.title} number={groupNumber(group.title)}>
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

      <aside className="flex flex-col gap-5 border-t-2 border-foreground px-[clamp(18px,3.5vw,40px)] pt-5 pb-16 md:h-screen md:min-h-0 md:overflow-y-auto md:border-t-0 md:border-l md:border-l-border md:px-8">
        <div className="flex items-baseline justify-between gap-4 border-b border-foreground pb-3 text-xs font-semibold tracking-[0.12em] uppercase">
          <span>{STUDIO_COPY.previewLabel}</span>
          <span className="text-muted-foreground">{studio.definition.name}</span>
        </div>
        <div className="flex h-[70vh] w-full min-h-0 items-center justify-center md:h-auto md:min-h-[420px] md:flex-1">
          <ScreenPreview
            device={studio.rendered?.device ?? studio.device}
            widgets={studio.rendered?.widgets ?? studio.widgets}
            imageUrl={studio.missing ? null : (studio.rendered?.url ?? null)}
            loading={studio.status === "loading"}
            showOverlay={showOverlay}
            placeholder={placeholder}
          />
        </div>
        {studio.error ? <p role="alert" className="text-center text-sm text-destructive">{studio.error}</p> : null}
        <div className="flex items-center justify-center gap-2">
          <Checkbox
            id="show-overlay"
            checked={showOverlay}
            onCheckedChange={(checked) => setShowOverlay(checked === true)}
          />
          <Label htmlFor="show-overlay" className="text-xs font-semibold text-muted-foreground">
            {onDesktop ? STUDIO_COPY.showDesktopOverlay : STUDIO_COPY.showOverlay}
          </Label>
        </div>
        <section className="flex flex-col gap-4 border-t-2 border-foreground pt-3" aria-label={EXPORT_COPY.heading}>
          <h2 className="text-xs font-semibold tracking-[0.12em] uppercase">{EXPORT_COPY.heading}</h2>
          {isAuthenticated ? (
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
          ) : null}
          <ExportPanel
            canDownload={Boolean(studio.rendered) && studio.status !== "loading" && !studio.missing}
            onDownload={studio.download}
            canCopy={!studio.missing}
            onCopyUrl={copyUrl}
            onSetUpPhone={setUpPhone}
            settingUpPhone={settingUpPhone}
            onDesktop={onDesktop}
            linkNote={linkNote}
            requiresSignIn={!isAuthenticated}
          />
        </section>
      </aside>
      <SetupDialog
        name={saver.name}
        wallpaperId={setupId}
        setup={setup}
        open={setupOpen}
        onOpenChange={setSetupOpen}
      />
    </main>
  );
}
