import { Skeleton } from "@/shared/components/ui/layout";

// The numbers at the top of the Overview page: ONE bordered strip, split into
// cells by hairlines, side by side. Put <StatCard>s inside so screen readers pair each label with its value.
export function StatGrid({ children }) {
  return (
    <dl className="grid grid-cols-3 divide-x divide-border overflow-hidden rounded-lg border border-border bg-surface">
      {children}
    </dl>
  );
}

// A cell, top to bottom: label, big number, a thin bar, then a hint. Cells in a
// row stretch to the same height, so the bars line up. Phones leave out the hint,
// so the courses are on the first screen too.
const CELL = "flex min-w-0 flex-col gap-2.5 p-3 md:gap-3 md:p-5";
const LABEL = "flex-1 hyphens-auto break-words text-[0.6875rem] font-medium text-fg-muted sm:text-xs md:text-sm";
const VALUE = "text-2xl font-semibold leading-none tracking-tight text-foreground tabular-nums md:text-3xl";
const HINT = "min-w-0 text-xs text-fg-subtle max-md:hidden";

// One cell. `bar` is a <ProgressBar />.
export default function StatCard({ label, value, bar, hint }) {
  return (
    <div className={CELL}>
      <dt className={LABEL}>{label}</dt>
      <dd className={VALUE}>{value}</dd>
      <dd>{bar}</dd>
      <dd className={HINT}>{hint}</dd>
    </div>
  );
}

// Same size as a StatCard, shown while its number loads.
export function StatCardSkeleton({ label }) {
  return (
    <div className={CELL}>
      <dt className={LABEL}>{label}</dt>
      <dd className={VALUE}>
        <span className="sr-only">Loading…</span>
        <Skeleton className="h-[1.875rem] w-12" />
      </dd>
      <dd>
        <Skeleton className="h-1.5 w-full rounded-full" />
      </dd>
      <dd className={HINT}>
        <Skeleton className="h-4 w-28 max-w-full" />
      </dd>
    </div>
  );
}
