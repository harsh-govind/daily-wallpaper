import { COUNTDOWN_FIELD_KEYS, COUNTDOWN_TEMPLATE } from "@/constants/templates/countdown/definition";
import { GITHUB_FIELD_KEYS, GITHUB_TEMPLATE } from "@/constants/templates/github/definition";
import { LIFE_CALENDAR_TEMPLATE, LIFE_FIELD_KEYS } from "@/constants/templates/life-calendar/definition";
import { COMMON_FIELD_KEYS, DEVICE_FIELDS, STYLE_FIELDS } from "@/constants/templates/shared/common-fields";
import type { ShareTemplateRule } from "@/types/share/token";

export const SHARE_TOKEN_VERSION = "1";

export const SHARE_TOKEN_SEPARATOR = ".";

export const SHARE_TOKEN_MAX_LENGTH = 512;

export const SHARE_PARAM_MAX_LENGTH = 64;

export const SHARE_WEEK_START = 1;

export const SHARE_TOKEN_PATTERN = /^[A-Za-z0-9_-]+$/;

export const SHARE_NUMBER_PATTERN = /^\d{1,3}$/;

export const SHARE_TEMPLATE_RULES: Record<string, ShareTemplateRule> = {
  [LIFE_CALENDAR_TEMPLATE.slug]: {
    keys: [
      LIFE_FIELD_KEYS.birthDate,
      LIFE_FIELD_KEYS.lifespan,
      LIFE_FIELD_KEYS.unit,
      COMMON_FIELD_KEYS.palette,
      COMMON_FIELD_KEYS.model,
    ],
    weekRoundedKeys: [LIFE_FIELD_KEYS.birthDate],
    fields: [...LIFE_CALENDAR_TEMPLATE.fields, ...STYLE_FIELDS, ...DEVICE_FIELDS],
  },
  [GITHUB_TEMPLATE.slug]: {
    keys: [GITHUB_FIELD_KEYS.username, COMMON_FIELD_KEYS.palette, COMMON_FIELD_KEYS.model],
    weekRoundedKeys: [],
    fields: [...GITHUB_TEMPLATE.fields, ...STYLE_FIELDS, ...DEVICE_FIELDS],
  },
  [COUNTDOWN_TEMPLATE.slug]: {
    keys: [
      COUNTDOWN_FIELD_KEYS.target,
      COUNTDOWN_FIELD_KEYS.title,
      COMMON_FIELD_KEYS.palette,
      COMMON_FIELD_KEYS.model,
    ],
    weekRoundedKeys: [],
    fields: [...COUNTDOWN_TEMPLATE.fields, ...STYLE_FIELDS, ...DEVICE_FIELDS],
  },
};
