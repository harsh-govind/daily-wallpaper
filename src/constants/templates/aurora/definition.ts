import { locationFields } from "@/constants/templates/shared/locations";
import type { TemplateDefinition } from "@/types/templates/definition";

export const AURORA_TEMPLATE: TemplateDefinition = {
  slug: "aurora",
  name: "Aurora Watch",
  tagline: "Will the northern lights reach you this week?",
  description:
    "NOAA's three-day geomagnetic forecast as a bar per three hours, with a line at the Kp your city needs to see the aurora, worked out from its magnetic latitude, not just its map latitude.",
  category: "sky",
  usesCells: false,
  fields: [...locationFields("")],
  sampleValues: { city: "Reykjavik", palette: "github" },
};
