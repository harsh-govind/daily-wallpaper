import { Skeleton } from "@/components/ui/skeleton";
import { STUDIO_SKELETON_TILES } from "@/constants/templates/studio";

export function StudioSkeleton() {
  return (
    <main
      className="bg-background md:grid md:h-screen md:grid-cols-[minmax(0,1fr)_minmax(340px,420px)] md:overflow-hidden"
      aria-busy="true"
    >
      <div className="flex flex-col gap-8 px-[clamp(18px,3.5vw,40px)] pt-5">
        <div className="flex flex-col gap-6">
          <div className="border-b-2 border-foreground pb-3">
            <Skeleton className="h-5 w-28" />
          </div>
          <div className="flex items-end gap-4">
            <Skeleton className="h-20 w-28" />
            <Skeleton className="h-10 w-72 max-w-full" />
          </div>
        </div>
        <div className="grid gap-x-8 gap-y-6 md:grid-cols-2">
          {STUDIO_SKELETON_TILES.map((height, index) => (
            <div key={index} className="border-t border-foreground pt-3">
              <Skeleton style={{ height }} />
            </div>
          ))}
        </div>
      </div>
      <aside className="flex flex-col items-center gap-5 border-t-2 border-foreground px-8 pt-5 md:border-t-0 md:border-l md:border-l-border">
        <div className="w-full border-b border-foreground pb-3">
          <Skeleton className="h-4 w-20" />
        </div>
        <Skeleton className="aspect-[9/19.5] w-full max-w-[280px] rounded-[40px]" />
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-11 w-full" />
      </aside>
    </main>
  );
}
