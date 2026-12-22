"use client";

import { CalendarIcon } from "lucide-react";
import { useState } from "react";

import { FormField } from "@/components/templates/fields/form-field";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CALENDAR_END_YEAR, CALENDAR_START_YEAR } from "@/constants/templates/fields";
import { STUDIO_COPY } from "@/constants/templates/studio";
import { dateKeyToLocalDate, formatHumanDate, isDateKey, localDateToDateKey } from "@/lib/utils/date";
import type { DateControlProps } from "@/types/components/templates";

export function DateControl({ field, value, onChange, error }: DateControlProps) {
  const [open, setOpen] = useState(false);
  const selected = isDateKey(value) ? dateKeyToLocalDate(value) : undefined;

  return (
    <FormField label={field.required ? `${field.label}${STUDIO_COPY.requiredMark}` : field.label} htmlFor={field.key} hint={field.hint} error={error}>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            id={field.key}
            variant="outline"
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? `${field.key}-error` : undefined}
            className="w-full justify-between px-3 font-normal data-[empty=true]:text-muted-foreground"
            data-empty={!selected}
          >
            {selected ? formatHumanDate(value) : STUDIO_COPY.datePlaceholder}
            <CalendarIcon className="text-muted-foreground" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto overflow-hidden p-0" align="start">
          <Calendar
            mode="single"
            selected={selected}
            defaultMonth={selected}
            captionLayout="dropdown"
            startMonth={new Date(CALENDAR_START_YEAR, 0)}
            endMonth={new Date(CALENDAR_END_YEAR, 11)}
            onSelect={(date) => {
              if (date) {
                onChange(localDateToDateKey(date));
                setOpen(false);
              }
            }}
          />
        </PopoverContent>
      </Popover>
    </FormField>
  );
}
