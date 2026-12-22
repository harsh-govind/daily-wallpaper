"use client";

import { useEffect, useState } from "react";

import { PHOTO_COPY } from "@/constants/photos/copy";
import { fetchPhotos, removePhoto, uploadPhoto } from "@/lib/photos/api-client";
import { prepareUpload } from "@/lib/photos/prepare";
import type { PhotoRecord } from "@/types/photos/photo";

export function usePhotos(enabled: boolean) {
  const [photos, setPhotos] = useState<PhotoRecord[] | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    const controller = new AbortController();
    fetchPhotos(controller.signal).then(
      (loaded) => setPhotos(loaded),
      () => {
        if (!controller.signal.aborted) {
          setError(PHOTO_COPY.loadFailed);
        }
      },
    );

    return () => controller.abort();
  }, [enabled]);

  async function add(file: File) {
    setUploading(true);
    setError(null);

    try {
      const photo = await uploadPhoto(await prepareUpload(file));
      setPhotos((current) => [photo, ...(current ?? [])]);
      return photo;
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : PHOTO_COPY.uploadFailed);
      return null;
    } finally {
      setUploading(false);
    }
  }

  async function remove(id: string) {
    setError(null);

    try {
      await removePhoto(id);
      setPhotos((current) => (current ?? []).filter((photo) => photo.id !== id));
      return true;
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : PHOTO_COPY.deleteFailed);
      return false;
    }
  }

  return { photos, uploading, error, add, remove };
}
