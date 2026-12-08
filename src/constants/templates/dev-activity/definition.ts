import { FIELD_GROUPS } from "@/constants/templates/shared/common-fields";
import {
  activityCellFields,
  activityStatFields,
  dayLayoutFields,
  levelModeField,
  rangeFields,
} from "@/constants/templates/shared/field-factories";
import type { TemplateDefinition, TemplateField } from "@/types/templates/definition";

export const DEV_ACTIVITY_FIELD_KEYS = {
  github: "github",
  gitlab: "gitlab",
  leetcode: "leetcode",
  codeforces: "codeforces",
  breakdown: "breakdown",
} as const;

const USERNAME_FIELDS: TemplateField[] = [
  ["github", "GitHub username", "torvalds"],
  ["gitlab", "GitLab username", "gitlab-bot"],
  ["leetcode", "LeetCode username", "lee215"],
  ["codeforces", "Codeforces handle", "tourist"],
].map(([key, label, placeholder]): TemplateField => ({
  key,
  label,
  group: FIELD_GROUPS.content,
  type: "text",
  placeholder,
  maxLength: 40,
  pattern: "^[A-Za-z0-9_.-]+$",
  defaultValue: "",
}));

export const DEV_ACTIVITY_TEMPLATE: TemplateDefinition = {
  slug: "dev-activity",
  name: "Dev Activity",
  tagline: "GitHub, GitLab, LeetCode and Codeforces in one heatmap",
  description:
    "Every place you ship code, merged into a single activity heatmap. Add any mix of GitHub, GitLab, LeetCode and Codeforces accounts.",
  category: "data",
  usesCells: true,
  fields: [
    ...USERNAME_FIELDS,
    ...rangeFields({
      defaultRange: "last-365",
      options: [
        { value: "last-365", label: "Last 365 days" },
        { value: "this-year", label: "This year" },
        { value: "last-90", label: "Last 90 days" },
        { value: "this-month", label: "This month" },
        { value: "last-30", label: "Last 30 days" },
      ],
    }),
    ...dayLayoutFields(),
    levelModeField(),
    ...activityCellFields(),
    ...activityStatFields("total", "longest-streak"),
    {
      key: DEV_ACTIVITY_FIELD_KEYS.breakdown,
      label: "Per-platform breakdown",
      group: FIELD_GROUPS.text,
      hint: "Replaces the second line with totals per platform.",
      type: "toggle",
      defaultValue: false,
    },
  ],
  sampleValues: { github: "octocat" },
};
