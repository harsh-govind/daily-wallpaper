import { PROFILE_ERRORS, PROFILE_NAME_MAX_LENGTH } from "@/constants/profile/profile";
import { findIphoneModel } from "@/lib/devices/iphone";
import { isValidTimeZone } from "@/lib/utils/date";
import { isRecord } from "@/lib/utils/guards";
import type { ParseResult } from "@/types/app/validation";
import type { ProfileUpdate } from "@/types/profile/profile";

export function parseProfileUpdate(body: unknown): ParseResult<ProfileUpdate> {
  if (!isRecord(body)) {
    return { ok: false, error: PROFILE_ERRORS.invalidBody };
  }

  const update: ProfileUpdate = {};

  if (body.name !== undefined) {
    const name = typeof body.name === "string" ? body.name.trim() : "";

    if (!name || name.length > PROFILE_NAME_MAX_LENGTH) {
      return { ok: false, error: PROFILE_ERRORS.invalidName };
    }

    update.name = name;
  }

  if (body.defaultModel !== undefined) {
    const model = body.defaultModel === null ? null : findIphoneModel(String(body.defaultModel));

    if (body.defaultModel !== null && !model) {
      return { ok: false, error: PROFILE_ERRORS.invalidModel };
    }

    update.defaultModel = model?.id ?? null;
  }

  if (body.timeZone !== undefined) {
    if (body.timeZone !== null && !isValidTimeZone(String(body.timeZone))) {
      return { ok: false, error: PROFILE_ERRORS.invalidTimeZone };
    }

    update.timeZone = body.timeZone === null ? null : String(body.timeZone);
  }

  if (body.applyTimeZoneToAll === true) {
    update.applyTimeZoneToAll = true;
  }

  return { ok: true, value: update };
}
