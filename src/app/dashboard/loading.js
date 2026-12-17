import { StatCardSkeleton, StatGrid } from "@/modules/dashboard/components/StatCard";
import { Container, Skeleton } from "@/shared/components/ui/layout";

// Shown while the dashboard loads, in the same shape: title, the three
// numbers and the course cards.
export default function DashboardLoading() {
  return (
    <div aria-busy="true" aria-label="Loading">
      <Container className="pt-6">
        <Skeleton className="h-8 w-48" />
      </Container>
      <Container className="flex flex-col gap-6 py-6">
        <StatGrid>
          <StatCardSkeleton label="Lessons completed" />
          <StatCardSkeleton label="Courses started" />
          <StatCardSkeleton label="Day streak" />
        </StatGrid>
        <div className="@container">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <Skeleton className="h-5 w-20" />
            <div className="flex min-w-[min(16rem,100%)] flex-1 justify-end gap-2">
              <Skeleton className="h-9 min-w-0 flex-1 sm:max-w-xs" />
              <Skeleton className="h-9 w-20" />
            </div>
          </div>
          <div className="grid grid-cols-1 gap-3 @xl:grid-cols-2 @4xl:grid-cols-3 @min-[76rem]:grid-cols-4">
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
              <div key={i} className="flex flex-col gap-4 rounded-lg border border-border bg-surface p-5">
                <div className="flex items-center gap-3">
                  <Skeleton className="size-10" />
                  <div className="flex flex-1 flex-col gap-2">
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-3.5 w-40 max-w-full" />
                  </div>
                </div>
                <Skeleton className="h-1.5 w-full" />
                <Skeleton className="h-3.5 w-24" />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}
