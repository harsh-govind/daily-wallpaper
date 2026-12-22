"use client"

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { cn } from "@/lib/utils"
import type { SegmentedProps } from "@/types/components/ui"

function Segmented<T extends string>({ value, onValueChange, options, label, labelledBy, className }: SegmentedProps<T>) {
  return (
    <ToggleGroup
      type="single"
      spacing={0}
      value={value}
      onValueChange={(next) => {
        const match = options.find((option) => option.value === next)

        if (match) {
          onValueChange(match.value)
        }
      }}
      aria-label={label}
      aria-labelledby={labelledBy}
      className={cn("w-full rounded-lg bg-secondary p-1", className)}
    >
      {options.map((option) => (
        <ToggleGroupItem
          key={option.value}
          value={option.value}
          className="h-8 min-w-0 flex-1 shrink rounded-md! px-1.5! text-[13px] font-medium text-muted-foreground hover:bg-transparent data-[state=on]:bg-background data-[state=on]:text-foreground data-[state=on]:shadow-sm dark:data-[state=on]:bg-input pointer-coarse:h-10"
        >
          {option.icon}
          <span className="truncate">{option.label}</span>
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}

export { Segmented }
