import { COUNTDOWN_TEMPLATE } from "@/constants/templates/countdown/definition";
import { DAY_PROGRESS_TEMPLATE } from "@/constants/templates/day-progress/definition";
import { DAYLIGHT_TEMPLATE } from "@/constants/templates/daylight/definition";
import { DEV_ACTIVITY_TEMPLATE } from "@/constants/templates/dev-activity/definition";
import { GITHUB_TEMPLATE } from "@/constants/templates/github/definition";
import { LIFE_CALENDAR_TEMPLATE } from "@/constants/templates/life-calendar/definition";
import { MOON_TEMPLATE } from "@/constants/templates/moon/definition";
import { ON_THIS_DAY_TEMPLATE } from "@/constants/templates/on-this-day/definition";
import { QUOTES_TEMPLATE } from "@/constants/templates/quotes/definition";
import { SOLAR_TERMS_TEMPLATE } from "@/constants/templates/solar-terms/definition";
import { TEMPERATURE_TEMPLATE } from "@/constants/templates/temperature/definition";
import { YEAR_PROGRESS_TEMPLATE } from "@/constants/templates/year-progress/definition";
import type { TemplateDefinition } from "@/types/templates/definition";

export const TEMPLATE_DEFINITIONS: TemplateDefinition[] = [
  LIFE_CALENDAR_TEMPLATE,
  YEAR_PROGRESS_TEMPLATE,
  GITHUB_TEMPLATE,
  DEV_ACTIVITY_TEMPLATE,
  DAY_PROGRESS_TEMPLATE,
  COUNTDOWN_TEMPLATE,
  QUOTES_TEMPLATE,
  MOON_TEMPLATE,
  DAYLIGHT_TEMPLATE,
  TEMPERATURE_TEMPLATE,
  SOLAR_TERMS_TEMPLATE,
  ON_THIS_DAY_TEMPLATE,
];
