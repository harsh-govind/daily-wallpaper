import {
  CalendarRange,
  CircleDot,
  FileText,
  Image,
  LayoutGrid,
  Palette,
  Smartphone,
  SlidersHorizontal,
  Type,
} from "lucide-react";

import { FIELD_GROUPS } from "@/constants/templates/shared/common-fields";

export const GROUP_ICONS = {
  [FIELD_GROUPS.content]: FileText,
  [FIELD_GROUPS.range]: CalendarRange,
  [FIELD_GROUPS.layout]: LayoutGrid,
  [FIELD_GROUPS.text]: Type,
  [FIELD_GROUPS.colors]: Palette,
  [FIELD_GROUPS.backdrop]: Image,
  [FIELD_GROUPS.dots]: CircleDot,
  [FIELD_GROUPS.device]: Smartphone,
} as const;

export const FALLBACK_GROUP_ICON = SlidersHorizontal;
