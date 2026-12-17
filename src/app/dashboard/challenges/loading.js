import { Skeleton } from "@/shared/components/ui/layout";

// Shown while a challenge loads, in the same shape.
export default function ChallengeLoading() {
  return (
    <div aria-busy="true" aria-label="Loading" className="@container flex min-h-[calc(100dvh-3.5rem)] flex-col">
      <div className="flex flex-1 flex-col @2xl:flex-row @2xl:gap-4 @2xl:p-4">
        <div className="flex flex-col gap-4 border-b border-border bg-surface p-4 @2xl:w-72 @2xl:rounded-lg @2xl:border @4xl:p-5 @6xl:w-[22rem] @7xl:w-[25rem]">
          <Skeleton className="h-5 w-24" />
          <Skeleton className="h-8 w-full" />
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-14 w-full" />
          <Skeleton className="h-36 w-full rounded-lg" />
          <Skeleton className="h-24 w-full rounded-lg" />
        </div>
        <div className="min-h-80 flex-1 overflow-hidden border-border bg-surface @2xl:rounded-lg @2xl:border">
          <div className="h-10 border-b border-border bg-muted/50" />
        </div>
      </div>
    </div>
  );
}
