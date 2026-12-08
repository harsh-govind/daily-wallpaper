import { MAX_OPTIONS_BYTES, SAVED_ERRORS, SAVED_NAME_MAX_LENGTH } from "@/constants/wallpapers/saved";
import { findTemplateDefinition, templateFields } from "@/lib/templates/registry";
import { isValidTimeZone } from "@/lib/utils/date";
import type { SavedOptions, SavedWallpaperInput, SavedWallpaperUpdate } from "@/types/wallpapers/saved";

type Parsed<T> = { ok: true; value: T } | { ok: false; error: string };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function isSavedOptions(value: unknown): value is SavedOptions {
  return isRecord(value) && Object.values(value).every((entry) => typeof entry === "string");
}

function isWithinSize(value: unknown) {
  return JSON.stringify(value).length <= MAX_OPTIONS_BYTES;
}

function parseName(value: unknown) {
  const name = typeof value === "string" ? value.trim() : "";
  return name && name.length <= SAVED_NAME_MAX_LENGTH ? name : null;
}

export function sanitizeOptions(templateSlug: string, options: SavedOptions): SavedOptions {
  const definition = findTemplateDefinition(templateSlug);
  const keys = new Set(definition ? templateFields(definition).map((field) => field.key) : []);

  return Object.fromEntries(Object.entries(options).filter(([key]) => keys.has(key)));
}

export function parseSavedInput(body: unknown): Parsed<SavedWallpaperInput> {
  if (!isRecord(body) || !isSavedOptions(body.options)) {
    return { ok: false, error: SAVED_ERRORS.invalidBody };
  }

  if (!isWithinSize(body.options)) {
    return { ok: false, error: SAVED_ERRORS.optionsTooLarge };
  }

  const name = parseName(body.name);

  if (!name) {
    return { ok: false, error: SAVED_ERRORS.invalidName };
  }

  const templateSlug = typeof body.templateSlug === "string" ? body.templateSlug : "";

  if (!findTemplateDefinition(templateSlug)) {
    return { ok: false, error: SAVED_ERRORS.unknownTemplate };
  }

  const timeZone = typeof body.timeZone === "string" ? body.timeZone : "";

  if (!isValidTimeZone(timeZone)) {
    return { ok: false, error: SAVED_ERRORS.invalidTimeZone };
  }

  return {
    ok: true,
    value: { name, templateSlug, timeZone, options: sanitizeOptions(templateSlug, body.options) },
  };
}

export function parseSavedUpdate(body: unknown): Parsed<SavedWallpaperUpdate> {
  if (!isRecord(body)) {
    return { ok: false, error: SAVED_ERRORS.invalidBody };
  }

  const update: SavedWallpaperUpdate = {};

  if (body.name !== undefined) {
    const name = parseName(body.name);

    if (!name) {
      return { ok: false, error: SAVED_ERRORS.invalidName };
    }

    update.name = name;
  }

  if (body.options !== undefined) {
    if (!isSavedOptions(body.options)) {
      return { ok: false, error: SAVED_ERRORS.invalidBody };
    }

    if (!isWithinSize(body.options)) {
      return { ok: false, error: SAVED_ERRORS.optionsTooLarge };
    }

    update.options = body.options;
  }

  if (body.timeZone !== undefined) {
    if (typeof body.timeZone !== "string" || !isValidTimeZone(body.timeZone)) {
      return { ok: false, error: SAVED_ERRORS.invalidTimeZone };
    }

    update.timeZone = body.timeZone;
  }

  return { ok: true, value: update };
}
