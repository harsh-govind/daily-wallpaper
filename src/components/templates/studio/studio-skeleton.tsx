import { Skeleton } from "@/components/ui/skeleton";
import { STUDIO_SKELETON_TILES } from "@/constants/templates/studio";

export function StudioSkeleton() {
  return (
    <main
      className="bg-background md:grid md:h-screen md:grid-cols-[minmax(0,1fr)_minmax(320px,380px)] md:overflow-hidden"
      aria-busy="true"
    >
      <div className="flex flex-col gap-6 px-6 pt-8 md:px-8">
        <div className="space-y-3">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-9 w-64" />
          <Skeleton className="h-4 w-96 max-w-full" />
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {STUDIO_SKELETON_TILES.map((height, index) => (
            <Skeleton key={index} className="rounded-2xl" style={{ height }} />
          ))}
        </div>
      </div>
      <aside className="flex flex-col items-center gap-4 border-t bg-muted/30 px-6 py-6 md:border-t-0 md:border-l">
        <Skeleton className="aspect-[9/19.5] w-full max-w-[280px] rounded-[40px]" />
        <Skeleton className="h-10 w-full max-w-[320px]" />
        <Skeleton className="h-10 w-full max-w-[320px]" />
      </aside>
    </main>
  );
}
