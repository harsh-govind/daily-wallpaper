import { Skeleton } from "@/components/ui/skeleton";
import { SETTINGS_SKELETON_SECTIONS } from "@/constants/profile/profile";

export function SettingsSkeleton() {
  return (
    <main className="min-h-screen bg-background px-6 pt-5 pb-16" aria-busy="true">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-8">
        <div className="flex h-8 items-center justify-between">
          <Skeleton className="h-7 w-40" />
          <Skeleton className="h-7 w-48" />
        </div>
        <div className="space-y-3">
          <Skeleton className="h-9 w-40" />
          <Skeleton className="h-4 w-72" />
        </div>
        {SETTINGS_SKELETON_SECTIONS.map((height, index) => (
          <Skeleton key={index} className="rounded-2xl" style={{ height }} />
        ))}
      </div>
    </main>
  );
}
