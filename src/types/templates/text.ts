export type TextFont = "sans" | "serif" | "serif-italic";

export type TextSize = "auto" | "small" | "medium" | "large";

export type TextAlign = "left" | "center";

export type TextBlockContent = {
  eyebrow?: string;
  body: string;
  attribution?: string;
  font: TextFont;
  size: TextSize;
  align: TextAlign;
};
