import { FIELD_GROUPS } from "@/constants/templates/shared/common-fields";
import type { TemplateDefinition } from "@/types/templates/definition";

export const SKY_CALENDAR_FIELD_KEYS = {
  hemisphere: "hemisphere",
  count: "count",
  moons: "moons",
  meteors: "meteors",
  seasons: "seasons",
  moonNames: "moonNames",
} as const;

export const SKY_CALENDAR_TEMPLATE: TemplateDefinition = {
  slug: "sky-calendar",
  name: "Sky Calendar",
  tagline: "Next full moon, meteor shower and solstice",
  description:
    "The next things worth looking up for: full and new moons computed to the minute, blue moons, equinoxes and solstices, and the peaks of the major meteor showers, each with how many days away.",
  category: "sky",
  usesCells: false,
  fields: [
    {
      key: SKY_CALENDAR_FIELD_KEYS.count,
      label: "Events shown",
      group: FIELD_GROUPS.content,
      type: "select",
      display: "segmented",
      options: [
        { value: "4", label: "4" },
        { value: "6", label: "6" },
        { value: "8", label: "8" },
      ],
      defaultValue: "6",
    },
    {
      key: SKY_CALENDAR_FIELD_KEYS.moons,
      label: "Full and new moons",
      group: FIELD_GROUPS.content,
      type: "toggle",
      defaultValue: true,
    },
    {
      key: SKY_CALENDAR_FIELD_KEYS.moonNames,
      label: "Traditional moon names",
      group: FIELD_GROUPS.content,
      hint: "Wolf Moon, Harvest Moon and the rest, as used in North America.",
      type: "toggle",
      defaultValue: true,
      showWhen: { key: SKY_CALENDAR_FIELD_KEYS.moons, equals: "true" },
    },
    {
      key: SKY_CALENDAR_FIELD_KEYS.meteors,
      label: "Meteor showers",
      group: FIELD_GROUPS.content,
      type: "toggle",
      defaultValue: true,
    },
    {
      key: SKY_CALENDAR_FIELD_KEYS.seasons,
      label: "Equinoxes and solstices",
      group: FIELD_GROUPS.content,
      type: "toggle",
      defaultValue: true,
    },
    {
      key: SKY_CALENDAR_FIELD_KEYS.hemisphere,
      label: "Hemisphere",
      group: FIELD_GROUPS.content,
      type: "select",
      display: "segmented",
      options: [
        { value: "north", label: "North" },
        { value: "south", label: "South" },
      ],
      defaultValue: "north",
    },
  ],
  sampleValues: { palette: "violet" },
};
