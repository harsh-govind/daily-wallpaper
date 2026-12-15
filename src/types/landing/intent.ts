export type IntentKind = "birthday" | "github" | "countdown" | "none";

export type ParsedIntent = {
  kind: IntentKind;
  slug: string | null;
  params: Record<string, string>;
  label: string;
  echo: string;
};

export type DatePartOrder = "dmy" | "mdy" | "ymd";
