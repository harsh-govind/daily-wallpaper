"use client";

import { Check, Save } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SAVE_PANEL_COPY } from "@/constants/wallpapers/save";
import { SAVED_NAME_MAX_LENGTH } from "@/constants/wallpapers/saved";
import type { SavePanelProps } from "@/types/components/wallpapers";

export function SavePanel({
  name,
  onNameChange,
  onSave,
  status,
  error,
  isDirty,
  isSaved,
  disabled,
}: SavePanelProps) {
  const saving = status === "saving";
  const label = saving
    ? SAVE_PANEL_COPY.saving
    : !isDirty
      ? SAVE_PANEL_COPY.saved
      : isSaved
        ? SAVE_PANEL_COPY.saveChanges
        : SAVE_PANEL_COPY.save;

  return (
    <form
      className="flex w-full flex-col gap-2"
      onSubmit={(event) => {
        event.preventDefault();
        onSave();
      }}
    >
      <Label htmlFor="wallpaper-name" className="text-xs font-semibold tracking-[0.12em] text-muted-foreground uppercase">
        {SAVE_PANEL_COPY.nameLabel}
      </Label>
      <div className="flex">
        <Input
          id="wallpaper-name"
          value={name}
          maxLength={SAVED_NAME_MAX_LENGTH}
          autoComplete="off"
          onChange={(event) => onNameChange(event.target.value)}
          className="h-11 border-r-0"
        />
        <Button
          type="submit"
          size="lg"
          variant={isDirty ? "default" : "outline"}
          className="h-11"
          disabled={disabled || saving || !isDirty || !name.trim()}
        >
          {isDirty ? <Save /> : <Check />}
          {label}
        </Button>
      </div>
      {error ? <p className="text-xs text-destructive">{error}</p> : null}
    </form>
  );
}
