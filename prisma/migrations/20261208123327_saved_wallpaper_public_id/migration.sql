-- AlterTable
ALTER TABLE "SavedWallpaper" ADD COLUMN     "publicId" UUID NOT NULL DEFAULT gen_random_uuid();

-- CreateIndex
CREATE UNIQUE INDEX "SavedWallpaper_publicId_key" ON "SavedWallpaper"("publicId");

