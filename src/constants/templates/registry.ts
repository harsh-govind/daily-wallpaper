import { TIME_TOGETHER_TEMPLATE } from "@/constants/templates/time-together/definition";
import { BIRTHDAYS_TEMPLATE } from "@/constants/templates/birthdays/definition";
import { GOAL_PACE_TEMPLATE } from "@/constants/templates/goal-pace/definition";
import { TEAM_HOURS_TEMPLATE } from "@/constants/templates/team-hours/definition";
import { WEEK_AHEAD_TEMPLATE } from "@/constants/templates/week-ahead/definition";
import { AIR_QUALITY_TEMPLATE } from "@/constants/templates/air-quality/definition";
import { SKY_CALENDAR_TEMPLATE } from "@/constants/templates/sky-calendar/definition";
import { AURORA_TEMPLATE } from "@/constants/templates/aurora/definition";
import { MONTH_CALENDAR_TEMPLATE } from "@/constants/templates/month-calendar/definition";
import { PREGNANCY_TEMPLATE } from "@/constants/templates/pregnancy/definition";
import { STREAK_TEMPLATE } from "@/constants/templates/streak/definition";
import { LIFE_NUMBERS_TEMPLATE } from "@/constants/templates/life-numbers/definition";
import { SUN_DIAL_TEMPLATE } from "@/constants/templates/sun-dial/definition";
import { DAILY_PATTERN_TEMPLATE } from "@/constants/templates/daily-pattern/definition";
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
  QUOTES_TEMPLATE,
  COUNTDOWN_TEMPLATE,
  DAY_PROGRESS_TEMPLATE,
  MONTH_CALENDAR_TEMPLATE,
  DEV_ACTIVITY_TEMPLATE,
  MOON_TEMPLATE,
  DAILY_PATTERN_TEMPLATE,
  STREAK_TEMPLATE,
  GOAL_PACE_TEMPLATE,
  TIME_TOGETHER_TEMPLATE,
  BIRTHDAYS_TEMPLATE,
  LIFE_NUMBERS_TEMPLATE,
  WEEK_AHEAD_TEMPLATE,
  PREGNANCY_TEMPLATE,
  ON_THIS_DAY_TEMPLATE,
  SKY_CALENDAR_TEMPLATE,
  DAYLIGHT_TEMPLATE,
  SUN_DIAL_TEMPLATE,
  AURORA_TEMPLATE,
  TEAM_HOURS_TEMPLATE,
  SOLAR_TERMS_TEMPLATE,
  AIR_QUALITY_TEMPLATE,
  TEMPERATURE_TEMPLATE,
];

/** Full rows on each device: five phones or three computer screens across. */
export const POPULAR_TEMPLATE_COUNT = { iphone: 10, desktop: 9 } as const;

export const GALLERY_SECTIONS = {
  popular: "Popular",
  more: "More templates",
} as const;
