import { FIELD_GROUPS } from "@/constants/templates/shared/common-fields";
import type { TemplateField } from "@/types/templates/definition";

export const LOCATION_FIELD_KEYS = {
  city: "city",
} as const;

export function locationFields(defaultCity: string): TemplateField[] {
  return [
    {
      key: LOCATION_FIELD_KEYS.city,
      label: "City",
      group: FIELD_GROUPS.content,
      hint: "Any city name. Coordinates and time zone are looked up for you.",
      type: "text",
      placeholder: "Tokyo",
      maxLength: 80,
      required: true,
      defaultValue: defaultCity,
    },
  ];
}

export const COUNTRY_OPTIONS = [
  ["US", "United States"],
  ["GB", "United Kingdom"],
  ["CA", "Canada"],
  ["AU", "Australia"],
  ["NZ", "New Zealand"],
  ["IE", "Ireland"],
  ["DE", "Germany"],
  ["FR", "France"],
  ["ES", "Spain"],
  ["IT", "Italy"],
  ["NL", "Netherlands"],
  ["BE", "Belgium"],
  ["CH", "Switzerland"],
  ["AT", "Austria"],
  ["SE", "Sweden"],
  ["NO", "Norway"],
  ["DK", "Denmark"],
  ["FI", "Finland"],
  ["PL", "Poland"],
  ["PT", "Portugal"],
  ["BR", "Brazil"],
  ["MX", "Mexico"],
  ["AR", "Argentina"],
  ["JP", "Japan"],
  ["KR", "South Korea"],
  ["CN", "China"],
  ["SG", "Singapore"],
  ["ZA", "South Africa"],
].map(([value, label]) => ({ value, label }));
