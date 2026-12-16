import { Skeleton } from "@/components/ui/skeleton";
import { PAGE_CONTAINER_CLASS } from "@/constants/app/shell";
import { LIBRARY_SKELETON_CARDS } from "@/constants/wallpapers/saved";
import { cn } from "@/lib/utils";

export function LibrarySkeleton() {
  return (
    <main className={cn(PAGE_CONTAINER_CLASS, "min-h-screen bg-background pt-5 pb-24")} aria-busy="true">
      <div className="flex h-10 items-center justify-between border-b-2 border-foreground pb-3.5">
        <Skeleton className="h-5 w-40" />
        <Skeleton className="h-7 w-48" />
      </div>
      <div className="grid grid-cols-1 gap-8 pt-10 pb-16 md:grid-cols-12 md:gap-5 md:pt-14 md:pb-20">
        <Skeleton className="h-[clamp(140px,20vw,260px)] md:col-span-4" />
        <div className="flex flex-col gap-4 md:col-span-5 md:col-start-8 md:self-end">
          <Skeleton className="h-12 w-4/5" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-11 w-56" />
        </div>
      </div>
      <div className="grid grid-cols-1 gap-x-5 gap-y-14 border-t-2 border-foreground pt-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: LIBRARY_SKELETON_CARDS }, (_, index) => (
          <div key={index} className="flex flex-col gap-3.5">
            <Skeleton className="aspect-[9/19.5] w-full" />
            <div className="flex flex-col gap-3 border-t border-foreground pt-2">
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="h-3 w-1/2" />
              <Skeleton className="h-7" />
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
