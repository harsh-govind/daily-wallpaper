import { FIELD_GROUPS } from "@/constants/templates/shared/common-fields";
import {
  activityCellFields,
  activityStatFields,
  dayLayoutFields,
  levelModeField,
  rangeFields,
} from "@/constants/templates/shared/field-factories";
import { GITHUB_USERNAME_PATTERN } from "@/constants/templates/github/api";
import type { TemplateDefinition } from "@/types/templates/definition";

export const GITHUB_FIELD_KEYS = {
  username: "username",
} as const;

export const GITHUB_TEMPLATE: TemplateDefinition = {
  slug: "github",
  name: "GitHub Contributions",
  tagline: "Your commits as a dot grid",
  description:
    "Your GitHub contribution graph rebuilt for the lock screen, for any period, as flowing dots, weekday-aligned weeks or month calendars.",
  category: "data",
  usesCells: true,
  fields: [
    {
      key: GITHUB_FIELD_KEYS.username,
      label: "GitHub username",
      group: FIELD_GROUPS.content,
      type: "text",
      placeholder: "octocat",
      maxLength: 39,
      pattern: GITHUB_USERNAME_PATTERN.source,
      required: true,
      defaultValue: "",
    },
    ...rangeFields({ allowPickYear: true }),
    ...dayLayoutFields(),
    levelModeField(),
    ...activityCellFields(),
    ...activityStatFields(),
  ],
  sampleValues: { username: "octocat" },
};
