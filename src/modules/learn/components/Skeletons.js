// Grey placeholders in the shape of each page, shown while it loads.
import { Skeleton } from "@/shared/components/ui/layout";
import { TEXT } from "@/modules/learn/lib/inset";

const BOX = "rounded-lg border border-border bg-surface";

const LINES = ["w-1/3", "w-1/2", "w-3/4", "w-2/3", "w-1/2", "w-1/4"];

function CodeLines() {
  return (
    <div className="flex flex-col gap-3 p-4">
      {LINES.map((width, i) => (
        <Skeleton key={i} className={`h-3.5 ${width}`} />
      ))}
    </div>
  );
}

// The code editor in a lesson: its toolbar, the code, and the result under it.
export function EditorSkeleton() {
  return (
    <div className={`overflow-hidden ${BOX}`}>
      <div className="flex h-14 items-center justify-between gap-3 border-b border-border px-4">
        <Skeleton className="h-5 w-28" />
        <Skeleton className="h-(--h-sm) w-20" />
      </div>
      <CodeLines />
      <div className="h-40 border-t border-border" />
    </div>
  );
}

// The playground: the editor filling the window, with the result beside the code.
export function PlaygroundSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading" className="flex h-[calc(100dvh-3.5rem)] min-h-[20rem] flex-col bg-surface">
      <div className="flex h-14 shrink-0 items-center justify-between gap-3 border-b border-border px-4">
        <Skeleton className="h-(--h-md) w-40 lg:w-96" />
        <Skeleton className="h-(--h-sm) w-20" />
      </div>
      <div className="h-10 shrink-0 border-b border-border bg-muted/50" />
      <div className="grid flex-1 lg:grid-cols-2">
        <CodeLines />
        <div className="hidden border-s border-border lg:block" />
      </div>
    </div>
  );
}

// One topic: title, text, then the editor.
export function LessonSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading the lesson" className="mx-auto flex w-full max-w-5xl flex-col gap-8">
      <div className={`flex flex-col gap-3 border-b border-border pb-5 ${TEXT}`}>
        <Skeleton className="h-4 w-48 max-w-full" />
        <Skeleton className="h-8 w-72 max-w-full" />
      </div>
      <div className={`flex flex-col gap-3 ${TEXT}`}>
        {["w-full", "w-11/12", "w-4/5", "w-full", "w-2/3"].map((width, i) => (
          <Skeleton key={i} className={`h-4 ${width}`} />
        ))}
        <Skeleton className="mt-3 h-20 rounded-lg" />
      </div>
      <EditorSkeleton />
    </div>
  );
}

