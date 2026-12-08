import { Skeleton } from "@/components/ui/skeleton";
import { LIBRARY_SKELETON_CARDS } from "@/constants/wallpapers/saved";

export function LibrarySkeleton() {
  return (
    <main className="min-h-screen bg-background px-6 pt-5 pb-10" aria-busy="true">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
        <div className="flex h-8 items-center justify-between">
          <Skeleton className="h-7 w-40" />
          <Skeleton className="h-7 w-48" />
        </div>
        <div className="space-y-3">
          <Skeleton className="h-9 w-56" />
          <Skeleton className="h-4 w-96 max-w-full" />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: LIBRARY_SKELETON_CARDS }, (_, index) => (
            <div key={index} className="flex flex-col overflow-hidden rounded-2xl border">
              <Skeleton className="h-56 rounded-none" />
              <div className="flex flex-col gap-3 p-4">
                <Skeleton className="h-4 w-2/3" />
                <Skeleton className="h-3 w-1/2" />
                <div className="grid grid-cols-2 gap-2">
                  <Skeleton className="h-8" />
                  <Skeleton className="h-8" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
