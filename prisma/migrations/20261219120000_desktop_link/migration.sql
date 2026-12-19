-- AlterTable
ALTER TABLE "User" ADD COLUMN     "activeDesktopWallpaperId" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "User_activeDesktopWallpaperId_key" ON "User"("activeDesktopWallpaperId");

-- AddForeignKey
ALTER TABLE "User" ADD CONSTRAINT "User_activeDesktopWallpaperId_fkey" FOREIGN KEY ("activeDesktopWallpaperId") REFERENCES "SavedWallpaper"("id") ON DELETE SET NULL ON UPDATE CASCADE;
