"use client";

import { Monitor, Smartphone } from "lucide-react";

import { Segmented } from "@/components/ui/segmented";
import { DEVICE_KIND_OPTIONS } from "@/constants/templates/shared/common-fields";
import { DEVICE_TOGGLE_LABEL } from "@/constants/wallpaper/desktop";
import { cn } from "@/lib/utils";
import type { DeviceToggleProps } from "@/types/components/templates";

const KIND_ICONS = { iphone: <Smartphone />, desktop: <Monitor /> } as const;

const KIND_OPTIONS = DEVICE_KIND_OPTIONS.map((option) => ({ ...option, icon: KIND_ICONS[option.value] }));

export function DeviceToggle({ value, onValueChange, className }: DeviceToggleProps) {
  return (
    <Segmented
      value={value}
      onValueChange={onValueChange}
      options={KIND_OPTIONS}
      label={DEVICE_TOGGLE_LABEL}
      className={cn("max-w-64", className)}
    />
  );
}
