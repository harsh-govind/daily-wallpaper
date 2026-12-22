import { PageShell } from "@/components/layout/page-shell";
import { Skeleton } from "@/components/ui/skeleton";
import { LIBRARY_SKELETON_CARDS } from "@/constants/wallpapers/saved";

export function LibrarySkeleton() {
  return (
    <PageShell busy>
      <Skeleton className="h-10 w-64" />
      <Skeleton className="mt-3 h-6 w-full max-w-xl" />
      <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
        <Skeleton className="h-52 rounded-2xl" />
        <Skeleton className="h-52 rounded-2xl" />
      </div>
      <div className="mt-14 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-5">
        {Array.from({ length: LIBRARY_SKELETON_CARDS }, (_, index) => (
          <div key={index} className="flex flex-col gap-3">
            <Skeleton className="aspect-[402/874] w-full rounded-[12%/5.5%]" />
            <Skeleton className="h-5 w-2/3" />
            <Skeleton className="h-10" />
          </div>
        ))}
      </div>
    </PageShell>
  );
}
