"use client";

import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { RENAME_COPY } from "@/constants/app/shell";
import { SAVE_MESSAGES, SAVED_NAME_MAX_LENGTH, WALLPAPER_TOASTS } from "@/constants/wallpapers/saved";
import { updateWallpaper } from "@/lib/wallpapers/api-client";
import type { RenameWallpaperDialogProps } from "@/types/components/wallpapers";

export function RenameWallpaperDialog({ wallpaper, open, onOpenChange, onRenamed }: RenameWallpaperDialogProps) {
  const [name, setName] = useState(wallpaper.name);
  const [pending, setPending] = useState(false);
  const trimmed = name.trim();

  function changeOpen(next: boolean) {
    if (next) {
      setName(wallpaper.name);
    }

    onOpenChange(next);
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();

    if (!trimmed || trimmed === wallpaper.name) {
      onOpenChange(false);
      return;
    }

    setPending(true);

    try {
      await updateWallpaper(wallpaper.id, { name: trimmed });
      onOpenChange(false);
      onRenamed();
      toast.success(WALLPAPER_TOASTS.renamed);
    } catch (caught) {
      toast.error(caught instanceof Error ? caught.message : SAVE_MESSAGES.actionFailed);
    } finally {
      setPending(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={changeOpen}>
      <DialogContent className="sm:max-w-sm">
        <form onSubmit={submit} className="grid gap-4">
          <DialogHeader>
            <DialogTitle>{RENAME_COPY.title}</DialogTitle>
            <DialogDescription>{RENAME_COPY.description}</DialogDescription>
          </DialogHeader>
          <Input
            value={name}
            onChange={(event) => setName(event.target.value)}
            maxLength={SAVED_NAME_MAX_LENGTH}
            aria-label={RENAME_COPY.name}
            autoFocus
          />
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              {RENAME_COPY.cancel}
            </Button>
            <Button type="submit" disabled={!trimmed || pending}>
              {RENAME_COPY.save}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
