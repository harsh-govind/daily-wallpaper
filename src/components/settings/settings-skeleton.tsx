import { Skeleton } from "@/components/ui/skeleton";
import { PAGE_CONTAINER_CLASS } from "@/constants/app/shell";
import { SETTINGS_SKELETON_SECTIONS } from "@/constants/profile/profile";
import { cn } from "@/lib/utils";

export function SettingsSkeleton() {
  return (
    <main className={cn(PAGE_CONTAINER_CLASS, "min-h-screen bg-background pt-5 pb-24")} aria-busy="true">
      <div className="flex h-10 items-center justify-between border-b-2 border-foreground pb-3.5">
        <Skeleton className="h-5 w-40" />
        <Skeleton className="h-7 w-48" />
      </div>
      <div className="flex flex-col gap-4 pt-10 pb-16 md:pt-14">
        <Skeleton className="h-4 w-64" />
        <Skeleton className="h-14 w-96 max-w-full" />
      </div>
      <div className="flex flex-col gap-10">
        {SETTINGS_SKELETON_SECTIONS.map((height, index) => (
          <div key={index} className="border-t-2 border-foreground pt-4">
            <Skeleton style={{ height }} />
          </div>
        ))}
      </div>
    </main>
  );
}
