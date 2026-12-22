"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import { DESKTOP_MODELS } from "@/constants/devices/desktop";
import { IPHONE_MODELS } from "@/constants/devices/iphone";
import { PHOTO_CONTENT_TYPE } from "@/constants/photos/photo";
import { STYLE_PRESETS } from "@/constants/templates/presets";
import { COMMON_FIELD_KEYS } from "@/constants/templates/shared/common-fields";
import { PREVIEW_DEBOUNCE_MS, STUDIO_MESSAGES } from "@/constants/templates/studio";
import { templateImagePath } from "@/lib/app/routes";
import { saveFile } from "@/lib/browser/download";
import { detectDesktopModel } from "@/lib/devices/desktop";
import { detectIphoneModel, findIphoneModel } from "@/lib/devices/iphone";
import { deviceKindOf, findDevice } from "@/lib/devices/screen";
import {
  defaultOptionValues,
  isFieldVisible,
  missingRequiredField,
  parseOptionValues,
  serializeOptionValues,
} from "@/lib/templates/options";
import { withPhotoSize, withScreen } from "@/lib/templates/desktop-look";
import { isPresetActive, presetValuesFor } from "@/lib/templates/presets";
import { findTemplateDefinition, templateFields } from "@/lib/templates/registry";
import { readStoredValues, saveStoredValues } from "@/lib/templates/storage";
import { buildTemplateQuery, groupFields, handoffValues } from "@/lib/templates/studio";
import { currentTimeZone, todayInTimeZone } from "@/lib/utils/date";
import { parseWidgetPlacement } from "@/lib/wallpaper/options";
import type { DeviceKind } from "@/types/devices/device";
import type { OptionValue, OptionValues } from "@/types/templates/definition";
import type { StylePreset } from "@/types/templates/preset";
import type { RenderedWallpaper, StudioStatus, TemplateApiError } from "@/types/templates/studio";
import type { UserPreferences } from "@/types/profile/profile";
import type { SavedWallpaperRecord } from "@/types/wallpapers/saved";

function initialValues(slug: string, saved?: SavedWallpaperRecord, preferences?: UserPreferences | null): OptionValues {
  const definition = findTemplateDefinition(slug);

  if (!definition) {
    return {};
  }

  const fields = templateFields(definition);
  const todayKey = todayInTimeZone(currentTimeZone());

  if (saved) {
    return parseOptionValues(fields, new URLSearchParams(saved.options), todayKey);
  }

  const preferred = findIphoneModel(preferences?.defaultModel) ?? detectIphoneModel();
  const desktop = detectDesktopModel();
  const stored = readStoredValues(slug);
  const seeded = {
    ...(preferred ? { [COMMON_FIELD_KEYS.model]: preferred.id } : {}),
    ...(desktop ? { [COMMON_FIELD_KEYS.display]: desktop.id } : {}),
    ...stored,
    ...handoffValues(fields, window.location.search),
  };

  const values = parseOptionValues(fields, new URLSearchParams(serializeOptionValues(seeded)), todayKey);
  const arrivesOnDesktop = deviceKindOf(values) === "desktop" && deviceKindOf(stored) !== "desktop";

  return arrivesOnDesktop ? withScreen(slug, values, defaultOptionValues(fields, todayKey), "desktop") : values;
}

export function useTemplateStudio(slug: string, saved?: SavedWallpaperRecord, preferences?: UserPreferences | null) {
  const definition = findTemplateDefinition(slug);
  const fields = useMemo(() => (definition ? templateFields(definition) : []), [definition]);
  const [timeZone] = useState(() => saved?.timeZone ?? preferences?.timeZone ?? currentTimeZone());
  const defaults = useMemo(() => defaultOptionValues(fields, todayInTimeZone(timeZone)), [fields, timeZone]);
  const [values, setValues] = useState<OptionValues>(() => initialValues(slug, saved, preferences));
  const [status, setStatus] = useState<StudioStatus>("loading");
  const [error, setError] = useState<string | null>(null);
  const [rendered, setRendered] = useState<RenderedWallpaper | null>(null);
  const requestId = useRef(0);

  const visibleFields = useMemo(() => fields.filter((field) => isFieldVisible(field, values)), [fields, values]);
  const groups = useMemo(() => groupFields(visibleFields), [visibleFields]);
  const missing = missingRequiredField(fields, values);
  const device =
    findDevice(values) ?? (deviceKindOf(values) === "desktop" ? DESKTOP_MODELS[0] : IPHONE_MODELS[0]);
  const widgets = parseWidgetPlacement(String(values[COMMON_FIELD_KEYS.widgets]));
  const query = useMemo(
    () => buildTemplateQuery(fields, values, defaults, timeZone).toString(),
    [fields, values, defaults, timeZone],
  );

  useEffect(() => {
    if (!saved) {
      saveStoredValues(slug, values);
    }
  }, [slug, saved, values]);

  useEffect(
    () => () => {
      if (rendered) {
        URL.revokeObjectURL(rendered.url);
      }
    },
    [rendered],
  );

  useEffect(() => {
    if (!definition || missing) {
      return;
    }

    const id = ++requestId.current;
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setStatus("loading");

      try {
        const response = await fetch(templateImagePath(slug, new URLSearchParams(query)), {
          signal: controller.signal,
        });

        if (!response.ok) {
          const body: TemplateApiError | null = await response.json().catch(() => null);
          throw new Error(body?.error ?? STUDIO_MESSAGES.generationFailed);
        }

        const blob = await response.blob();

        if (id !== requestId.current) {
          return;
        }

        setRendered({
          url: URL.createObjectURL(blob),
          blob,
          fileName: `${slug}-${device.id}.${blob.type === PHOTO_CONTENT_TYPE ? "jpg" : "png"}`,
          device,
          widgets,
        });
        setError(null);
        setStatus("idle");
      } catch (caught) {
        if (controller.signal.aborted || id !== requestId.current) {
          return;
        }

        setStatus("error");
        setError(caught instanceof Error ? caught.message : STUDIO_MESSAGES.unknown);
      }
    }, PREVIEW_DEBOUNCE_MS);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [definition, missing, slug, query, device, widgets]);

  function setValue(key: string, value: OptionValue) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  function setScreen(kind: DeviceKind) {
    setValues((current) => withScreen(slug, current, defaults, kind));
  }

  function startPhoto() {
    setValues((current) => withPhotoSize({ ...current, [COMMON_FIELD_KEYS.backdrop]: "photo" }));
  }

  function reset() {
    setValues(defaults);
  }

  function restore(previous: OptionValues) {
    setValues(previous);
  }

  function applyPreset(preset: StylePreset) {
    setValues((current) => ({
      ...current,
      ...presetValuesFor(preset, fields),
      ...(current[COMMON_FIELD_KEYS.backdrop] === "photo" ? { [COMMON_FIELD_KEYS.backdrop]: "photo" } : {}),
    }));
  }

  const activePresetId = STYLE_PRESETS.find((preset) => isPresetActive(preset, fields, values))?.id ?? null;

  async function download() {
    if (rendered) {
      await saveFile(rendered.blob, rendered.fileName);
    }
  }

  return {
    definition,
    groups,
    values,
    setValue,
    setScreen,
    startPhoto,
    reset,
    restore,
    applyPreset,
    activePresetId,
    device,
    widgets,
    missing,
    status: missing ? "idle" : status,
    error: missing ? null : error,
    rendered,
    download,
    query,
    timeZone,
  };
}
