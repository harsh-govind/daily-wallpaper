"use client";

import { Check, ImagePlus, Loader2, Trash2 } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import { toast } from "sonner";

import { GoogleLoginButton } from "@/components/auth/google-login-button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { PHOTO_COPY } from "@/constants/photos/copy";
import { PHOTO_LIMITS } from "@/constants/photos/photo";
import { useAuth } from "@/hooks/auth/use-auth";
import { usePhotos } from "@/hooks/photos/use-photos";
import { photoPath } from "@/lib/photos/api-client";
import { cn } from "@/lib/utils";
import type { PhotoControlProps } from "@/types/components/templates";

export function PhotoControl({ field, value, onChange }: PhotoControlProps) {
  const { isAuthenticated } = useAuth();
  const { photos, uploading, error, add, remove } = usePhotos(isAuthenticated);
  const [removing, setRemoving] = useState<string | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const full = (photos?.length ?? 0) >= PHOTO_LIMITS.perUser;

  if (!isAuthenticated) {
    return (
      <div className="flex flex-col gap-2">
        <GoogleLoginButton label={PHOTO_COPY.signIn} variant="outline" returnHere />
        <p className="text-[13px] leading-relaxed text-pretty text-muted-foreground">{PHOTO_COPY.signInHint}</p>
      </div>
    );
  }

  async function upload(file: File | undefined) {
    const photo = file ? await add(file) : null;

    if (photo) {
      onChange(photo.id);
    }
  }

  async function confirmRemoval() {
    const id = removing;
    setRemoving(null);

    if (id && (await remove(id))) {
      toast.success(PHOTO_COPY.removed);

      if (id === value) {
        onChange("");
      }
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <input
        ref={input}
        id={field.key}
        type="file"
        accept="image/*"
        className="sr-only"
        tabIndex={-1}
        aria-label={PHOTO_COPY.add}
        onChange={(event) => {
          void upload(event.target.files?.[0]);
          event.target.value = "";
        }}
      />
      {photos?.length ? (
        <ul aria-label={PHOTO_COPY.choose} className="grid grid-cols-3 gap-3">
          {photos.map((photo, index) => {
            const selected = photo.id === value;

            return (
              <li key={photo.id} className="relative">
                <button
                  type="button"
                  aria-pressed={selected}
                  aria-label={PHOTO_COPY.option(index + 1)}
                  onClick={() => onChange(photo.id)}
                  className={cn(
                    "relative block aspect-square w-full overflow-hidden rounded-xl bg-muted outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                    selected && "ring-2 ring-primary ring-offset-2 ring-offset-background",
                  )}
                >
                  <Image src={photoPath(photo.id)} alt="" fill unoptimized sizes="120px" className="object-cover" />
                  {selected ? (
                    <span className="absolute bottom-1.5 left-1.5 grid size-6 place-items-center rounded-full bg-primary text-primary-foreground">
                      <Check aria-hidden="true" className="size-4" strokeWidth={2.5} />
                    </span>
                  ) : null}
                </button>
                <button
                  type="button"
                  aria-label={PHOTO_COPY.remove(index + 1)}
                  onClick={() => setRemoving(photo.id)}
                  className="absolute top-1.5 right-1.5 grid size-8 place-items-center rounded-full bg-black/60 text-white outline-none hover:bg-black/80 focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Trash2 aria-hidden="true" className="size-4" />
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
      <Button variant="outline" onClick={() => input.current?.click()} disabled={uploading || full}>
        {uploading ? <Loader2 className="animate-spin" /> : <ImagePlus />}
        {uploading ? PHOTO_COPY.adding : PHOTO_COPY.add}
      </Button>
      {error ? (
        <p role="alert" className="text-sm font-medium text-destructive">
          {error}
        </p>
      ) : null}
      {full ? <p className="text-[13px] text-muted-foreground">{PHOTO_COPY.full}</p> : null}
      {photos && !photos.some((photo) => photo.id === value) ? (
        <p className="text-[13px] text-muted-foreground">{PHOTO_COPY.empty}</p>
      ) : null}
      <p className="text-[13px] leading-relaxed text-pretty text-muted-foreground">{PHOTO_COPY.privacy}</p>

      <AlertDialog open={removing !== null} onOpenChange={(open) => (open ? undefined : setRemoving(null))}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{PHOTO_COPY.removeTitle}</AlertDialogTitle>
            <AlertDialogDescription>{PHOTO_COPY.removeDescription}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{PHOTO_COPY.cancel}</AlertDialogCancel>
            <AlertDialogAction variant="destructive" onClick={confirmRemoval}>
              {PHOTO_COPY.removeConfirm}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
