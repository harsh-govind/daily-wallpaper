import { FETCH_LOG_RETAINED } from "@/constants/wallpapers/saved";
import { prisma } from "@/lib/db/prisma";
import type { FetchLogInput } from "@/types/wallpapers/saved";

export async function recordFetch(input: FetchLogInput) {
  const fetchedAt = new Date();

  await prisma.$transaction([
    prisma.wallpaperFetch.create({ data: { ...input, fetchedAt } }),
    prisma.savedWallpaper.update({
      where: { id: input.wallpaperId },
      data: {
        fetchCount: { increment: 1 },
        lastFetchedAt: fetchedAt,
        lastStatus: input.status,
        lastError: input.error,
      },
    }),
  ]);

  const cutoff = await prisma.wallpaperFetch.findFirst({
    where: { wallpaperId: input.wallpaperId },
    orderBy: { fetchedAt: "desc" },
    skip: FETCH_LOG_RETAINED,
    select: { fetchedAt: true },
  });

  if (cutoff) {
    await prisma.wallpaperFetch.deleteMany({
      where: { wallpaperId: input.wallpaperId, fetchedAt: { lte: cutoff.fetchedAt } },
    });
  }
}
