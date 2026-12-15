import {
  SHARE_NUMBER_PATTERN,
  SHARE_PARAM_MAX_LENGTH,
  SHARE_TEMPLATE_RULES,
  SHARE_TOKEN_MAX_LENGTH,
  SHARE_TOKEN_PATTERN,
  SHARE_TOKEN_SEPARATOR,
  SHARE_TOKEN_VERSION,
  SHARE_WEEK_START,
} from "@/constants/share/token";
import { isDateKey, startOfWeek } from "@/lib/utils/date";
import type { SharePayload } from "@/types/share/token";
import type { TemplateField } from "@/types/templates/definition";

export function isoWeekMonday(dateKey: string) {
  return isDateKey(dateKey) ? startOfWeek(dateKey, SHARE_WEEK_START) : null;
}

function toBase64Url(text: string) {
  const binary = Array.from(new TextEncoder().encode(text), (byte) => String.fromCharCode(byte)).join("");
  return btoa(binary).replaceAll("+", "-").replaceAll("/", "_").replaceAll("=", "");
}

function fromBase64Url(value: string) {
  const padded = value.replaceAll("-", "+").replaceAll("_", "/").padEnd(Math.ceil(value.length / 4) * 4, "=");
  const binary = atob(padded);
  return new TextDecoder("utf-8", { fatal: true }).decode(Uint8Array.from(binary, (char) => char.charCodeAt(0)));
}

function isValidFieldValue(field: TemplateField, value: string) {
  switch (field.type) {
    case "select":
      return field.options.some((option) => option.value === value);
    case "text":
      return (
        value === value.trim() &&
        value.length <= field.maxLength &&
        (!field.pattern || new RegExp(field.pattern, "i").test(value))
      );
    case "number": {
      const number = Number(value);
      return SHARE_NUMBER_PATTERN.test(value) && number >= field.min && number <= field.max;
    }
    case "date":
      return isDateKey(value);
    default:
      return false;
  }
}

function sanitizeParams(slug: string, params: Record<string, unknown>) {
  const rule = SHARE_TEMPLATE_RULES[slug];

  if (!rule) {
    return null;
  }

  const entries: [string, string][] = [];

  for (const key of rule.keys) {
    const value = params[key];
    const field = rule.fields.find((candidate) => candidate.key === key);

    if (value === undefined || value === "") {
      if (field && "required" in field && field.required) {
        return null;
      }

      continue;
    }

    if (typeof value !== "string" || value.length > SHARE_PARAM_MAX_LENGTH || !field) {
      return null;
    }

    if (rule.weekRoundedKeys.includes(key)) {
      const monday = isoWeekMonday(value);

      if (!monday) {
        return null;
      }

      entries.push([key, monday]);
    } else if (isValidFieldValue(field, value)) {
      entries.push([key, value]);
    } else {
      return null;
    }
  }

  if (rule.weekRoundedKeys.some((key) => !entries.some(([entryKey]) => entryKey === key))) {
    return null;
  }

  return Object.fromEntries(entries);
}

export function encodeShareToken({ slug, params }: SharePayload) {
  const safe = sanitizeParams(slug, params);

  if (!safe) {
    return null;
  }

  const token = `${SHARE_TOKEN_VERSION}${SHARE_TOKEN_SEPARATOR}${toBase64Url(JSON.stringify([slug, safe]))}`;
  return token.length <= SHARE_TOKEN_MAX_LENGTH ? token : null;
}

export function decodeShareToken(token: string): SharePayload | null {
  if (!token || token.length > SHARE_TOKEN_MAX_LENGTH) {
    return null;
  }

  const separator = token.indexOf(SHARE_TOKEN_SEPARATOR);
  const version = token.slice(0, separator);
  const body = token.slice(separator + 1);

  if (separator === -1 || version !== SHARE_TOKEN_VERSION || !SHARE_TOKEN_PATTERN.test(body)) {
    return null;
  }

  try {
    const decoded: unknown = JSON.parse(fromBase64Url(body));

    if (!Array.isArray(decoded) || decoded.length !== 2) {
      return null;
    }

    const [slug, params] = decoded;

    if (typeof slug !== "string" || !params || typeof params !== "object" || Array.isArray(params)) {
      return null;
    }

    const safe = sanitizeParams(slug, params);
    return safe ? { slug, params: safe } : null;
  } catch {
    return null;
  }
}
