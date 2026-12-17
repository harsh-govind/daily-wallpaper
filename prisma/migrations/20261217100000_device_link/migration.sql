-- AlterTable
ALTER TABLE "User" ADD COLUMN     "activeWallpaperId" TEXT,
ADD COLUMN     "deviceKey" UUID NOT NULL DEFAULT gen_random_uuid();

-- CreateIndex
CREATE UNIQUE INDEX "User_deviceKey_key" ON "User"("deviceKey");

-- CreateIndex
CREATE UNIQUE INDEX "User_activeWallpaperId_key" ON "User"("activeWallpaperId");

-- AddForeignKey
ALTER TABLE "User" ADD CONSTRAINT "User_activeWallpaperId_fkey" FOREIGN KEY ("activeWallpaperId") REFERENCES "SavedWallpaper"("id") ON DELETE SET NULL ON UPDATE CASCADE;
