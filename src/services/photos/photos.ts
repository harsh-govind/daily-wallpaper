import { randomUUID } from "node:crypto";

import { PHOTO_CLEANUP, PHOTO_LIMITS } from "@/constants/photos/photo";
import { UUID_PATTERN } from "@/constants/wallpapers/saved";
import { prisma } from "@/lib/db/prisma";
import { createPhotoKey, decrypt, encrypt, parseMasterKey } from "@/lib/photos/crypto";
import { PhotoError } from "@/lib/photos/errors";
import { preparePhoto, runPhotoWork } from "@/services/photos/image";
import { deletePhotoObjects, getPhotoObject, putPhotoObject } from "@/services/photos/storage";
import type { PhotoRecord, PhotoVariant } from "@/types/photos/photo";

const RECORD_FIELDS = { id: true, width: true, height: true, createdAt: true } as const;

function masterKey() {
  const key = parseMasterKey(process.env.PHOTO_ENCRYPTION_KEY);

  if (!key) {
    throw new PhotoError("unavailable", 503);
  }

  return key;
}

const keyContext = (photoId: string, userId: string) => `key:${photoId}:${userId}`;

const objectContext = (photoId: string, variant: PhotoVariant) => `photo:${photoId}:${variant}`;

function toRecord(photo: Omit<PhotoRecord, "createdAt"> & { createdAt: Date }): PhotoRecord {
  return { id: photo.id, width: photo.width, height: photo.height, createdAt: photo.createdAt.toISOString() };
}

export async function listPhotos(userId: string) {
  const photos = await prisma.photo.findMany({ where: { userId }, orderBy: { createdAt: "desc" }, select: RECORD_FIELDS });
  return photos.map(toRecord);
}

async function requireRoom(userId: string) {
  if ((await prisma.photo.count({ where: { userId } })) >= PHOTO_LIMITS.perUser) {
    throw new PhotoError("tooMany", 409);
  }
}

export async function createPhoto(userId: string, upload: Buffer): Promise<PhotoRecord> {
  const master = masterKey();
  await requireRoom(userId);

  const prepared = await runPhotoWork(() => preparePhoto(upload));
  const id = randomUUID();
  const key = createPhotoKey();

  await prisma.photoCleanup.create({
    data: { photoId: id, dueAt: new Date(Date.now() + PHOTO_CLEANUP.uploadGraceMs) },
  });
  await Promise.all([
    putPhotoObject(id, "full", encrypt(prepared.full, key, objectContext(id, "full"))),
    putPhotoObject(id, "preview", encrypt(prepared.preview, key, objectContext(id, "preview"))),
  ]);

  const photo = await prisma.$transaction(async (transaction) => {
    await transaction.$queryRaw`SELECT "id" FROM "User" WHERE "id" = ${userId} FOR UPDATE`;

    if ((await transaction.photo.count({ where: { userId } })) >= PHOTO_LIMITS.perUser) {
      return null;
    }

    const created = await transaction.photo.create({
      data: {
        id,
        userId,
        wrappedKey: new Uint8Array(encrypt(key, master, keyContext(id, userId))),
        width: prepared.width,
        height: prepared.height,
        bytes: prepared.full.length + prepared.preview.length,
      },
      select: RECORD_FIELDS,
    });
    await transaction.photoCleanup.delete({ where: { photoId: id } });

    return created;
  });

  if (!photo) {
    await prisma.photoCleanup.update({ where: { photoId: id }, data: { dueAt: new Date() } });
    throw new PhotoError("tooMany", 409);
  }

  return toRecord(photo);
}

export async function readPhoto(photoId: string, userId: string, variant: PhotoVariant): Promise<Buffer | null> {
  if (!UUID_PATTERN.test(photoId)) {
    return null;
  }

  const photo = await prisma.photo.findFirst({ where: { id: photoId, userId }, select: { id: true, wrappedKey: true } });

  if (!photo) {
    return null;
  }

  const master = masterKey();
  const sealed = await getPhotoObject(photo.id, variant);

  try {
    const key = decrypt(photo.wrappedKey, master, keyContext(photo.id, userId));
    return decrypt(sealed, key, objectContext(photo.id, variant));
  } catch {
    console.error("A stored photo failed its integrity check.");
    throw new PhotoError("unavailable", 503);
  }
}

export async function deletePhoto(photoId: string, userId: string) {
  if (!UUID_PATTERN.test(photoId)) {
    return false;
  }

  return prisma.$transaction(async (transaction) => {
    const { count } = await transaction.photo.deleteMany({ where: { id: photoId, userId } });

    if (count > 0) {
      await transaction.photoCleanup.create({ data: { photoId, dueAt: new Date() } });
    }

    return count > 0;
  });
}

export async function cleanUpPhotos() {
  const due = await prisma.photoCleanup.findMany({
    where: { dueAt: { lte: new Date() } },
    orderBy: { dueAt: "asc" },
    take: PHOTO_CLEANUP.batch,
  });

  for (const { photoId } of due) {
    const removed = await deletePhotoObjects(photoId).then(
      () => true,
      () => false,
    );

    if (removed) {
      await prisma.photoCleanup.deleteMany({ where: { photoId } });
    }
  }
}
