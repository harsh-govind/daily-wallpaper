import { TIME_TOGETHER_SERVER_MODULE } from "@/services/templates/time-together/generate";
import { BIRTHDAYS_SERVER_MODULE } from "@/services/templates/birthdays/generate";
import { GOAL_PACE_SERVER_MODULE } from "@/services/templates/goal-pace/generate";
import { TEAM_HOURS_SERVER_MODULE } from "@/services/templates/team-hours/generate";
import { WEEK_AHEAD_SERVER_MODULE } from "@/services/templates/week-ahead/generate";
import { AIR_QUALITY_SERVER_MODULE } from "@/services/templates/air-quality/generate";
import { SKY_CALENDAR_SERVER_MODULE } from "@/services/templates/sky-calendar/generate";
import { AURORA_SERVER_MODULE } from "@/services/templates/aurora/generate";
import { MONTH_CALENDAR_SERVER_MODULE } from "@/services/templates/month-calendar/generate";
import { PREGNANCY_SERVER_MODULE } from "@/services/templates/pregnancy/generate";
import { STREAK_SERVER_MODULE } from "@/services/templates/streak/generate";
import { LIFE_NUMBERS_SERVER_MODULE } from "@/services/templates/life-numbers/generate";
import { SUN_DIAL_SERVER_MODULE } from "@/services/templates/sun-dial/generate";
import { DAILY_PATTERN_SERVER_MODULE } from "@/services/templates/daily-pattern/generate";
import { COUNTDOWN_SERVER_MODULE } from "@/services/templates/countdown/generate";
import { DAY_PROGRESS_SERVER_MODULE } from "@/services/templates/day-progress/generate";
import { DAYLIGHT_SERVER_MODULE } from "@/services/templates/daylight/generate";
import { DEV_ACTIVITY_SERVER_MODULE } from "@/services/templates/dev-activity/generate";
import { GITHUB_SERVER_MODULE } from "@/services/templates/github/generate";
import { LIFE_CALENDAR_SERVER_MODULE } from "@/services/templates/life-calendar/generate";
import { MOON_SERVER_MODULE } from "@/services/templates/moon/generate";
import { ON_THIS_DAY_SERVER_MODULE } from "@/services/templates/on-this-day/generate";
import { QUOTES_SERVER_MODULE } from "@/services/templates/quotes/generate";
import { SOLAR_TERMS_SERVER_MODULE } from "@/services/templates/solar-terms/generate";
import { TEMPERATURE_SERVER_MODULE } from "@/services/templates/temperature/generate";
import { YEAR_PROGRESS_SERVER_MODULE } from "@/services/templates/year-progress/generate";
import type { TemplateServerModule } from "@/types/templates/render";

export const TEMPLATE_SERVER_MODULES: Record<string, TemplateServerModule> = {
  "life-calendar": LIFE_CALENDAR_SERVER_MODULE,
  "year-progress": YEAR_PROGRESS_SERVER_MODULE,
  github: GITHUB_SERVER_MODULE,
  "dev-activity": DEV_ACTIVITY_SERVER_MODULE,
  "day-progress": DAY_PROGRESS_SERVER_MODULE,
  countdown: COUNTDOWN_SERVER_MODULE,
  quotes: QUOTES_SERVER_MODULE,
  moon: MOON_SERVER_MODULE,
  daylight: DAYLIGHT_SERVER_MODULE,
  temperature: TEMPERATURE_SERVER_MODULE,
  "solar-terms": SOLAR_TERMS_SERVER_MODULE,
  "on-this-day": ON_THIS_DAY_SERVER_MODULE,
  "month-calendar": MONTH_CALENDAR_SERVER_MODULE,
  "pregnancy": PREGNANCY_SERVER_MODULE,
  "streak": STREAK_SERVER_MODULE,
  "life-numbers": LIFE_NUMBERS_SERVER_MODULE,
  "sun-dial": SUN_DIAL_SERVER_MODULE,
  "daily-pattern": DAILY_PATTERN_SERVER_MODULE,
  "time-together": TIME_TOGETHER_SERVER_MODULE,
  "birthdays": BIRTHDAYS_SERVER_MODULE,
  "goal-pace": GOAL_PACE_SERVER_MODULE,
  "team-hours": TEAM_HOURS_SERVER_MODULE,
  "week-ahead": WEEK_AHEAD_SERVER_MODULE,
  "air-quality": AIR_QUALITY_SERVER_MODULE,
  "sky-calendar": SKY_CALENDAR_SERVER_MODULE,
  "aurora": AURORA_SERVER_MODULE,
};
