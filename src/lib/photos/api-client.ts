import { API_ROUTES } from "@/constants/app/routes";
import { PHOTO_CONTENT_TYPE } from "@/constants/photos/photo";
import { PHOTO_COPY } from "@/constants/photos/copy";
import type { PhotoListResponse, PhotoRecord, PhotoResponse } from "@/types/photos/photo";

export function photoPath(id: string) {
  return `${API_ROUTES.photos}/${id}`;
}

export async function fetchPhotos(signal?: AbortSignal): Promise<PhotoRecord[]> {
  const response = await fetch(API_ROUTES.photos, { signal });
  const payload: PhotoListResponse | null = await response.json().catch(() => null);

  if (!response.ok || !payload?.photos) {
    throw new Error(payload?.error ?? PHOTO_COPY.loadFailed);
  }

  return payload.photos;
}

export async function uploadPhoto(photo: Blob): Promise<PhotoRecord> {
  const response = await fetch(API_ROUTES.photos, {
    method: "POST",
    headers: { "Content-Type": PHOTO_CONTENT_TYPE },
    body: photo,
  });
  const payload: PhotoResponse | null = await response.json().catch(() => null);

  if (!response.ok || !payload?.photo) {
    throw new Error(payload?.error ?? PHOTO_COPY.uploadFailed);
  }

  return payload.photo;
}

export async function removePhoto(id: string) {
  const response = await fetch(photoPath(id), { method: "DELETE" });

  if (!response.ok && response.status !== 404) {
    throw new Error(PHOTO_COPY.deleteFailed);
  }
}
