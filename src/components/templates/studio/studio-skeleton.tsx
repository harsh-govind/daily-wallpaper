import { Skeleton } from "@/components/ui/skeleton";
import { STUDIO_FRAME_CLASS, STUDIO_SKELETON_FIELDS } from "@/constants/templates/studio";

export function StudioSkeleton() {
  return (
    <div className={STUDIO_FRAME_CLASS}>
      <div className="flex h-14 shrink-0 items-center gap-4 border-b border-border px-4">
        <Skeleton className="h-5 w-24" />
        <Skeleton className="h-5 w-32" />
      </div>
      <main aria-busy="true" className="lg:grid lg:min-h-0 lg:flex-1 lg:grid-cols-[minmax(0,1fr)_420px] lg:grid-rows-[minmax(0,1fr)]">
        <div className="flex h-(--stage-height) items-center justify-center border-b border-border bg-muted p-6 lg:h-auto lg:border-b-0 lg:py-20">
          <Skeleton className="aspect-[402/874] h-full rounded-[13%/6%]" />
        </div>
        <div className="flex flex-col lg:border-l lg:border-border">
          <div className="flex h-12 items-center gap-4 border-b border-border px-6">
            {[0, 1, 2].map((index) => (
              <Skeleton key={index} className="h-4 flex-1" />
            ))}
          </div>
          <div className="flex flex-1 flex-col gap-6 px-6 py-6">
            {STUDIO_SKELETON_FIELDS.map((height, index) => (
              <Skeleton key={index} style={{ height }} />
            ))}
          </div>
          <div className="border-t border-border px-6 py-4">
            <Skeleton className="h-12" />
          </div>
        </div>
      </main>
    </div>
  );
}
