import LandingHeader from "@/modules/landing/components/LandingHeader";
import { LandingFooter } from "@/modules/landing/components/LandingSections";

// The frame of the public pages beside the home page: About, FAQ, Contact and
// the privacy policy. They are part of the same site, so they wear the same
// header and footer and the same type, and share one layout: a title block, then
// rows with a heading on the left and what it is about on the right.
// The words are in English only, like the lessons.

export const TEXT_LINK = "font-medium text-brand-fg transition-colors hover:text-foreground";

// `eyebrow`: the small label above the title. `note`: a quiet line under the
// intro (the date of a policy). `actions`: buttons under it.
export default function InfoPage({ eyebrow, title, intro, note, actions, children }) {
  return (
    <div className="flex flex-1 flex-col">
      <LandingHeader home={false} />

      <main dir="ltr" className="mx-auto w-full max-w-6xl flex-1 px-5 sm:px-8">
        <header className="pb-12 pt-14 motion-safe:animate-rise-in sm:pb-16 sm:pt-20">
          <p className="inline-flex rounded-md border border-border bg-surface px-2.5 py-1 text-xs font-medium text-fg-muted">{eyebrow}</p>
          <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-[1.1] tracking-tight text-balance text-foreground sm:text-5xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-lg text-pretty text-fg-muted">{intro}</p>
          {note && <p className="mt-4 text-sm text-fg-subtle">{note}</p>}
          {actions && <div className="mt-8 flex flex-col gap-3 sm:flex-row">{actions}</div>}
        </header>

        {children}
      </main>

      <LandingFooter />
    </div>
  );
}

// One row of a page: its heading on the left, its content on the right (stacked
// on a phone). A thin line above each row is all that separates them.
// `aside`: a quiet line under the heading.
export function InfoRow({ title, aside, children }) {
  return (
    <section className="grid gap-x-12 gap-y-4 border-t border-border py-10 sm:py-12 lg:grid-cols-[17rem_minmax(0,1fr)]">
      <div>
        <h2 className="text-xl font-semibold tracking-tight text-foreground">{title}</h2>
        {aside && <p className="mt-1.5 text-sm text-fg-subtle">{aside}</p>}
      </div>
      <div className="flex max-w-2xl flex-col gap-4 text-[0.9375rem] leading-7 text-pretty text-fg-muted">{children}</div>
    </section>
  );
}

// Four (or fewer) short facts in a row of cells. The gaps between the cells show
// the darker box behind: hairlines. `compact`: the facts are short (a number and
// a word), so a phone shows them two by two instead of one under the other.
export function InfoFacts({ label, compact = false, children }) {
  return (
    <ul
      aria-label={label}
      className={`mb-12 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:mb-16 sm:grid-cols-2 lg:grid-cols-4 ${compact ? "grid-cols-2" : ""}`}
    >
      {children}
    </ul>
  );
}

// The closing box of a page: one sentence and what to do next.
export function InfoBand({ title, text, children }) {
  return (
    <section className="mb-16 mt-4 flex flex-col gap-6 rounded-xl border border-border bg-surface p-7 sm:mb-24 sm:flex-row sm:items-center sm:justify-between sm:p-10">
      <div className="max-w-xl">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground">{title}</h2>
        <p className="mt-2 text-pretty text-fg-muted">{text}</p>
      </div>
      <div className="flex shrink-0 flex-col gap-3 sm:flex-row">{children}</div>
    </section>
  );
}
