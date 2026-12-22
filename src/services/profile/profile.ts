import { prisma } from "@/lib/db/prisma";
import type { ProfileUpdate, UserPreferences, UserProfile } from "@/types/profile/profile";

export async function getUserPreferences(userId: string): Promise<UserPreferences | null> {
  return prisma.user.findUnique({ where: { id: userId }, select: { defaultModel: true, timeZone: true } });
}

export async function getUserProfile(userId: string): Promise<UserProfile | null> {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      name: true,
      email: true,
      image: true,
      defaultModel: true,
      timeZone: true,
      createdAt: true,
      _count: { select: { wallpapers: true } },
    },
  });

  if (!user) {
    return null;
  }

  const fetches = await prisma.savedWallpaper.aggregate({ where: { userId }, _sum: { fetchCount: true } });

  return {
    name: user.name,
    email: user.email,
    image: user.image,
    defaultModel: user.defaultModel,
    timeZone: user.timeZone,
    createdAt: user.createdAt.toISOString(),
    wallpaperCount: user._count.wallpapers,
    fetchCount: fetches._sum.fetchCount ?? 0,
  };
}

export async function updateUserProfile(userId: string, { applyTimeZoneToAll, ...data }: ProfileUpdate) {
  await prisma.$transaction([
    prisma.user.update({ where: { id: userId }, data }),
    ...(applyTimeZoneToAll && data.timeZone
      ? [prisma.savedWallpaper.updateMany({ where: { userId }, data: { timeZone: data.timeZone, updatedAt: new Date() } })]
      : []),
  ]);

  return getUserProfile(userId);
}

export async function exportUserData(userId: string) {
  return prisma.user.findUnique({
    where: { id: userId },
    select: {
      name: true,
      email: true,
      image: true,
      defaultModel: true,
      timeZone: true,
      createdAt: true,
      photos: { orderBy: { createdAt: "asc" }, select: { id: true, width: true, height: true, createdAt: true } },
      wallpapers: {
        orderBy: { createdAt: "asc" },
        select: {
          name: true,
          publicId: true,
          templateSlug: true,
          options: true,
          timeZone: true,
          fetchCount: true,
          lastFetchedAt: true,
          createdAt: true,
          updatedAt: true,
          fetches: { orderBy: { fetchedAt: "desc" }, select: { fetchedAt: true, status: true, durationMs: true, userAgent: true, error: true } },
        },
      },
    },
  });
}

export async function deleteUser(userId: string) {
  await prisma.$transaction(async (transaction) => {
    await transaction.$queryRaw`SELECT "id" FROM "User" WHERE "id" = ${userId} FOR UPDATE`;
    const photos = await transaction.photo.findMany({ where: { userId }, select: { id: true } });
    const dueAt = new Date();
    await transaction.photoCleanup.createMany({ data: photos.map(({ id }) => ({ photoId: id, dueAt })) });
    await transaction.user.delete({ where: { id: userId } });
  });
}
