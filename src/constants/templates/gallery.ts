export const GALLERY_COPY = {
  label: "Templates",
  index: "Index",
  heading: "Twenty-six ways to count a day.",
  intro:
    "Each template is redrawn every day with that day's numbers. Pick one, give it what it needs, and save it as a link your iPhone or computer fetches every day.",
  facts: ["Free", "MIT licensed", "iPhone, Mac & Windows"],
  factSeparator: " · ",
  filterLabel: "Category",
  newBadge: "New",
  previewAlt: (name: string) => `${name} wallpaper preview`,
  needsPrefix: "Needs ",
  needsNothing: "Needs nothing",
  needsSeparator: ", ",
  needsLast: " and ",
  rangeSeparator: "–",
} as const;

export const GALLERY_NUMBER_DIGITS = 2;

export const GALLERY_THUMB_SIZES = "(min-width: 1024px) 240px, (min-width: 640px) 30vw, 45vw";
