import type { OnThisDayEntry } from "@/types/templates/sources";

export const ON_THIS_DAY_SAMPLE_DATE = "1969-07-20";

export const ON_THIS_DAY_SAMPLE: OnThisDayEntry = {
  year: 1969,
  text: "Apollo 11 lands on the Moon. Neil Armstrong and Buzz Aldrin become the first people to walk on its surface.",
};

export const ON_THIS_DAY_MODERN_FROM = 1900;

export const ON_THIS_DAY_KINDS = ["selected", "events", "births"] as const;
