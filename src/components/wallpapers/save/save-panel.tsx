"use client";

import { Check, Save } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
  const label = saving ? "Saving…" : !isDirty ? "Saved" : isSaved ? "Save changes" : "Save";

  return (
    <form
      className="flex w-full max-w-[320px] flex-col gap-2"
      onSubmit={(event) => {
        event.preventDefault();
        onSave();
      }}
    >
      <Label htmlFor="wallpaper-name" className="text-xs text-muted-foreground">
        Name
      </Label>
      <div className="flex gap-2">
        <Input
          id="wallpaper-name"
          value={name}
          maxLength={SAVED_NAME_MAX_LENGTH}
          autoComplete="off"
          onChange={(event) => onNameChange(event.target.value)}
          className="h-10"
        />
        <Button
          type="submit"
          size="lg"
          variant={isDirty ? "default" : "outline"}
          className="h-10"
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
