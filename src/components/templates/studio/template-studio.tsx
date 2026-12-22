"use client";

import { ChevronDown, ImagePlus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { DesktopSetupDialog } from "@/components/shortcuts/desktop/desktop-setup-dialog";
import { SetupWizardDialog } from "@/components/shortcuts/setup/setup-wizard-dialog";
import { PresetStrip } from "@/components/templates/studio/preset-strip";
import { StudioActions } from "@/components/templates/studio/studio-actions";
import { StudioFields } from "@/components/templates/studio/studio-fields";
import { StudioHeader } from "@/components/templates/studio/studio-header";
import { StudioStage } from "@/components/templates/studio/studio-stage";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PHOTO_COPY } from "@/constants/photos/copy";
import { SETUP_WIZARD } from "@/constants/shortcuts/setup";
import { COMMON_FIELD_KEYS } from "@/constants/templates/shared/common-fields";
import {
  STUDIO_ACTIONS_COPY,
  STUDIO_COPY,
  STUDIO_FRAME_CLASS,
  STUDIO_MESSAGES,
  STUDIO_TABS,
} from "@/constants/templates/studio";
import { SAVE_MESSAGES } from "@/constants/wallpapers/saved";
import { useAuth } from "@/hooks/auth/use-auth";
import { useTemplateStudio } from "@/hooks/templates/use-template-studio";
import { useSaveWallpaper } from "@/hooks/wallpapers/use-save-wallpaper";
import { savedImagePath } from "@/lib/app/routes";
import { copyDeferredText } from "@/lib/browser/clipboard";
import { splitStudioGroups } from "@/lib/templates/studio";
import type { TemplateStudioProps } from "@/types/components/templates";
import type { StudioTab } from "@/types/templates/studio";

const PANEL_CLASS = "flex flex-col gap-8 px-4 py-6 lg:min-h-0 lg:flex-1 lg:overflow-y-auto lg:overscroll-contain lg:px-6";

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
  const [tab, setTab] = useState<StudioTab>("content");
  const [invalidKey, setInvalidKey] = useState<string | null>(null);
  const [setupId, setSetupId] = useState<string | null>(null);
  const [setupOpen, setSetupOpen] = useState(false);
  const [settingUp, setSettingUp] = useState(false);

  if (!studio.definition) {
    return null;
  }

  const { missing } = studio;
  const groups = splitStudioGroups(studio.groups);
  const onDesktop = studio.device.kind === "desktop";
  const SetupDialog = onDesktop ? DesktopSetupDialog : SetupWizardDialog;
  const fieldProps = {
    values: studio.values,
    onChange: studio.setValue,
    invalidKey: missing?.key === invalidKey ? invalidKey : null,
  };

  function changeTab(next: string) {
    setTab(STUDIO_TABS.find((option) => option.id === next)?.id ?? "content");
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function isComplete() {
    if (!missing) {
      return true;
    }

    setTab("content");
    setInvalidKey(missing.key);
    window.requestAnimationFrame(() => document.getElementById(missing.key)?.focus());
    return false;
  }

  async function save() {
    if (isComplete() && (await saver.save())) {
      toast.success(STUDIO_ACTIONS_COPY.savedToast);
    }
  }

  async function setUp() {
    if (!isComplete()) {
      return;
    }

    setSettingUp(true);
    const wallpaper = await saver.ensureSaved();
    setSettingUp(false);

    if (!wallpaper) {
      toast.error(saver.error ?? SETUP_WIZARD.failed);
      return;
    }

    setSetupId(wallpaper.id);
    setSetupOpen(true);
  }

  async function savedImageUrl() {
    const wallpaper = await saver.ensureSaved();

    if (!wallpaper) {
      throw new Error(saver.error ?? SAVE_MESSAGES.failed);
    }

    return `${window.location.origin}${savedImagePath(wallpaper.publicId)}`;
  }

  async function copyLink() {
    if (!isComplete()) {
      return;
    }

    try {
      await copyDeferredText(savedImageUrl());
      toast.success(STUDIO_ACTIONS_COPY.linkCopied);
    } catch (caught) {
      toast.error(caught instanceof Error ? caught.message : STUDIO_MESSAGES.copyFailed);
    }
  }

  function reset() {
    const previous = studio.values;
    studio.reset();
    toast(STUDIO_COPY.resetDone, {
      action: { label: STUDIO_COPY.undo, onClick: () => studio.restore(previous) },
    });
  }

  return (
    <div className={STUDIO_FRAME_CLASS}>
      <StudioHeader
        templateName={studio.definition.name}
        isSavedWallpaper={Boolean(saved)}
        name={isAuthenticated ? saver.name : null}
        onNameChange={saver.setName}
        onReset={reset}
      />
      <main
        id="main-content"
        className="lg:grid lg:min-h-0 lg:flex-1 lg:grid-cols-[minmax(0,1fr)_420px] lg:grid-rows-[minmax(0,1fr)]"
      >
        <StudioStage
          device={studio.rendered?.device ?? studio.device}
          kind={studio.device.kind}
          onKindChange={studio.setScreen}
          desktopSize={Number(studio.values[COMMON_FIELD_KEYS.desktopSize])}
          onDesktopSizeChange={(size) => studio.setValue(COMMON_FIELD_KEYS.desktopSize, size)}
          widgets={studio.rendered?.widgets ?? studio.widgets}
          imageUrl={missing ? null : (studio.rendered?.url ?? null)}
          loading={studio.status === "loading"}
          placeholder={missing ? STUDIO_COPY.missing(missing.label) : STUDIO_COPY.rendering}
          error={studio.error}
        />
        <div className="flex flex-col lg:min-h-0 lg:border-l lg:border-border">
          <Tabs
            value={tab}
            onValueChange={changeTab}
            className="flex flex-col lg:min-h-0 lg:flex-1"
          >
            <TabsList aria-label={STUDIO_COPY.tabsLabel} className="sticky top-[calc(3.5rem+var(--stage-height))] z-10 shrink-0 bg-background px-4 lg:static lg:px-6">
              {STUDIO_TABS.map((option) => (
                <TabsTrigger key={option.id} value={option.id}>
                  {option.label}
                </TabsTrigger>
              ))}
            </TabsList>
            <TabsContent value="content" className={PANEL_CLASS}>
              <p className="leading-relaxed text-pretty text-muted-foreground">{studio.definition.description}</p>
              <StudioFields groups={groups.content} {...fieldProps} />
            </TabsContent>
            <TabsContent value="style" className={PANEL_CLASS}>
              {groups.photo.length ? (
                <StudioFields groups={groups.photo} {...fieldProps} />
              ) : (
                <div className="flex flex-col gap-2">
                  <Button variant="outline" onClick={studio.startPhoto}>
                    <ImagePlus />
                    {PHOTO_COPY.start}
                  </Button>
                  <p className="text-[13px] leading-relaxed text-pretty text-muted-foreground">{PHOTO_COPY.startHint}</p>
                </div>
              )}
              <PresetStrip activeId={studio.activePresetId} onApply={studio.applyPreset} />
              <StudioFields groups={groups.colors} {...fieldProps} />
              <details className="group border-t border-border pt-2">
                <summary className="flex h-11 cursor-pointer list-none items-center justify-between rounded-lg text-base font-semibold outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
                  {STUDIO_COPY.fineTune}
                  <ChevronDown
                    aria-hidden="true"
                    className="size-5 text-muted-foreground transition-transform group-open:rotate-180"
                  />
                </summary>
                <div className="flex flex-col gap-8 pt-4">
                  <StudioFields groups={groups.fineTune} {...fieldProps} />
                </div>
              </details>
            </TabsContent>
            <TabsContent value="device" className={PANEL_CLASS}>
              <p className="leading-relaxed text-pretty text-muted-foreground">
                {onDesktop ? STUDIO_COPY.desktopIntro : STUDIO_COPY.phoneIntro}
              </p>
              <StudioFields groups={groups.device} hideTitles {...fieldProps} />
            </TabsContent>
          </Tabs>
          <StudioActions
            onDesktop={onDesktop}
            requiresSignIn={!isAuthenticated}
            settingUp={settingUp}
            saving={saver.status === "saving"}
            isDirty={saver.isDirty}
            isSaved={saver.isSaved}
            canDownload={Boolean(studio.rendered) && studio.status !== "loading" && !missing}
            error={saver.error}
            onSetUp={setUp}
            onSave={save}
            onDownload={studio.download}
            onCopyLink={copyLink}
          />
        </div>
      </main>
      <SetupDialog name={saver.name} wallpaperId={setupId} setup={setup} open={setupOpen} onOpenChange={setSetupOpen} />
    </div>
  );
}
