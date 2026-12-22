export const GALLERY_COPY = {
  heading: "Choose a template",
  intro: "Every template redraws itself each day. Pick one to preview it with your own details.",
  searchLabel: "Search templates",
  searchPlaceholder: "Search, like “countdown” or “weather”…",
  clearSearch: "Clear search",
  filterLabel: "Category",
  newBadge: "New",
  previewAlt: (name: string) => `${name} wallpaper preview`,
  results: (count: number) => `${count} ${count === 1 ? "template" : "templates"}`,
  emptyTitle: "No templates match",
  emptyBody: "Try a shorter word, or clear the filters to see everything.",
  emptyAction: "Show all templates",
  needsPrefix: "Add your ",
  needsNothing: "Ready to use",
  needsSeparator: ", ",
  needsLast: " and ",
} as const;

export const GALLERY_PARAMS = { query: "q", category: "category" } as const;

export const GALLERY_PRIORITY_COUNT = 5;

export const GALLERY_THUMB_SIZES = "(min-width: 1024px) 220px, (min-width: 640px) 30vw, 45vw";

export const NEEDS_LABEL_OVERRIDES: Record<string, string> = {
  "Started on": "start date",
};
