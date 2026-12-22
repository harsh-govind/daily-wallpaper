import type { DesktopLook } from "@/types/templates/preset";

const pattern = (backdropPattern: string, backdropIntensity = 45): DesktopLook => ({
  backdrop: "pattern",
  backdropPattern,
  backdropIntensity,
  panel: true,
  grain: false,
});

const wash = (backdrop: string, backdropIntensity = 80): DesktopLook => ({
  backdrop,
  backdropIntensity,
  panel: false,
  grain: true,
});

/**
 * Wide screens leave a lot of room around the content, so each template starts with a background there.
 * Every look is drawn from the template's own palette.
 */
export const DESKTOP_LOOKS: Record<string, DesktopLook> = {
  "life-calendar": pattern("triangles", 50),
  "year-progress": wash("aurora"),
  github: pattern("truchet"),
  quotes: pattern("petals", 25),
  countdown: pattern("petals", 60),
  "day-progress": pattern("rings", 60),
  "month-calendar": wash("gradient"),
  "dev-activity": wash("glow"),
  moon: pattern("moons", 35),
  "daily-pattern": wash("glow"),
  streak: pattern("squares"),
  "goal-pace": wash("horizon"),
  "time-together": pattern("petals"),
  birthdays: pattern("crosses", 35),
  "life-numbers": pattern("maze", 25),
  "week-ahead": wash("aurora", 60),
  pregnancy: wash("aurora"),
  "on-this-day": pattern("weave", 25),
  "sky-calendar": wash("aurora"),
  daylight: wash("horizon"),
  "sun-dial": wash("horizon"),
  aurora: wash("aurora"),
  "team-hours": wash("gradient"),
  "solar-terms": pattern("rings", 40),
  "air-quality": wash("gradient", 60),
  temperature: wash("glow", 60),
};
