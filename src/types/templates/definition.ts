export type TemplateCategory = "time" | "data" | "life" | "words" | "sky" | "art";

export type FieldOption = {
  value: string;
  label: string;
};

export type FieldCondition = {
  key: string;
  equals: string | string[];
};

type FieldBase = {
  key: string;
  legacyKey?: string;
  label: string;
  group: string;
  hint?: string;
  showWhen?: FieldCondition;
};

export type SelectField = FieldBase & {
  type: "select";
  options: FieldOption[];
  defaultValue: string;
  display?: "dropdown" | "segmented" | "palette";
};

export type TextField = FieldBase & {
  type: "text";
  defaultValue: string;
  placeholder?: string;
  maxLength: number;
  pattern?: string;
  required?: boolean;
};

export type TextAreaField = FieldBase & {
  type: "textarea";
  defaultValue: string;
  placeholder?: string;
  maxLength: number;
};

export type NumberField = FieldBase & {
  type: "number";
  defaultValue: number;
  min: number;
  max: number;
  step: number;
  unit?: string;
};

export type DateField = FieldBase & {
  type: "date";
  defaultValue: string;
  required?: boolean;
};

export type ToggleField = FieldBase & {
  type: "toggle";
  defaultValue: boolean;
};

export type ColorField = FieldBase & {
  type: "color";
  defaultValue: string;
};

export type PhotoField = FieldBase & {
  type: "photo";
  defaultValue: string;
};

export type TemplateField =
  | PhotoField
  | SelectField
  | TextField
  | TextAreaField
  | NumberField
  | DateField
  | ToggleField
  | ColorField;

export type OptionValue = string | number | boolean;

export type OptionValues = Record<string, OptionValue>;

export type TemplateDefinition = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: TemplateCategory;
  isNew?: boolean;
  usesCells: boolean;
  fields: TemplateField[];
  sampleValues?: OptionValues;
};
