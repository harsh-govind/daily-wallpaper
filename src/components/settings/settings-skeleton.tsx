import { PageShell } from "@/components/layout/page-shell";
import { Skeleton } from "@/components/ui/skeleton";
import { SETTINGS_SKELETON_SECTIONS } from "@/constants/profile/profile";

export function SettingsSkeleton() {
  return (
    <PageShell busy>
      <div className="mx-auto flex max-w-3xl flex-col gap-5">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="mb-3 h-5 w-80 max-w-full" />
        {SETTINGS_SKELETON_SECTIONS.map((height, index) => (
          <Skeleton key={index} className="rounded-2xl" style={{ height }} />
        ))}
      </div>
    </PageShell>
  );
}
