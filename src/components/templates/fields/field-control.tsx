import { ColorControl } from "@/components/templates/fields/color-control";
import { DateControl } from "@/components/templates/fields/date-control";
import { DropdownControl } from "@/components/templates/fields/dropdown-control";
import { NumberControl } from "@/components/templates/fields/number-control";
import { PaletteControl } from "@/components/templates/fields/palette-control";
import { PhotoControl } from "@/components/templates/fields/photo-control";
import { SegmentedControl } from "@/components/templates/fields/segmented-control";
import { TextAreaControl } from "@/components/templates/fields/textarea-control";
import { TextControl } from "@/components/templates/fields/text-control";
import { ToggleControl } from "@/components/templates/fields/toggle-control";
import type { FieldControlProps } from "@/types/components/templates";

export function FieldControl({ field, value, onChange, error }: FieldControlProps) {
  switch (field.type) {
    case "select": {
      const props = { field, value: String(value), onChange };
      if (field.display === "palette") return <PaletteControl {...props} />;
      if (field.display === "segmented") return <SegmentedControl {...props} />;
      return <DropdownControl {...props} />;
    }
    case "text":
      return <TextControl field={field} value={String(value)} onChange={onChange} error={error} />;
    case "textarea":
      return <TextAreaControl field={field} value={String(value)} onChange={onChange} />;
    case "number":
      return <NumberControl field={field} value={Number(value)} onChange={onChange} />;
    case "date":
      return <DateControl field={field} value={String(value)} onChange={onChange} error={error} />;
    case "toggle":
      return <ToggleControl field={field} value={value === true} onChange={onChange} />;
    case "photo":
      return <PhotoControl field={field} value={String(value)} onChange={onChange} />;
    case "color":
      return <ColorControl field={field} value={String(value)} onChange={onChange} />;
  }
}
