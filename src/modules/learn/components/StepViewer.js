"use client";

import { LayoutGroup, MotionConfig, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useMemo, useState } from "react";
import Rich from "@/modules/learn/components/Rich";
import Scroller from "@/modules/learn/components/Scroller";
import { layoutSteps } from "@/modules/learn/lib/diagram";

// A picture that moves, one step at a time. The boxes slide to their new places, so
// you can see what happened (a swap, a push, a pop) instead of comparing two pictures.
// The data is described in lib/diagram.js (layoutSteps).

const SPRING = { type: "spring", stiffness: 420, damping: 34 };
const SPEED = 1500; // milliseconds on each step while playing

const LOOK = {
  plain: "border-border-strong bg-surface text-foreground",
  mark: "border-brand bg-brand text-brand-contrast",
  done: "border-brand/40 bg-brand-soft text-brand-fg",
};

function Box({ item, frame, fresh }) {
  const look = frame.mark.has(item.value) ? LOOK.mark : frame.done.has(item.value) ? LOOK.done : LOOK.plain;
  return (
    <motion.div
      layoutId={item.key}
      transition={SPRING}
      initial={fresh ? { opacity: 0, scale: 0.6 } : false}
      animate={{ opacity: 1, scale: 1 }}
      className={`flex h-11 items-center justify-center rounded-md border px-2 font-mono text-sm whitespace-nowrap w-full min-w-0 ${look} transition-colors duration-300`}
    >
      {item.value}
    </motion.div>
  );
}

// An array or a queue: a fixed row of places, so a name (i, j, left) can sit above one.
function Row({ frame, fresh, slots, indexes, longest }) {
  const names = Object.entries(frame.labels);
  const items = frame.lanes[0];
  return (
    <Scroller>
      <ol className="mx-auto flex gap-1" style={{ maxWidth: `${slots * Math.max(3.5, longest * 0.62 + 1.5)}rem`, minWidth: `${slots * 2.25}rem` }}>
        {Array.from({ length: slots }, (_, i) => (
          <li key={i} className="flex min-w-fit flex-1 flex-col items-center gap-1">
            <span className="flex h-6 items-end">
              {names
                .filter(([, at]) => at === i)
                .map(([name]) => (
                  <motion.span
                    key={name}
                    layoutId={`name-${name}`}
                    transition={SPRING}
                    className="rounded-full border border-brand bg-surface px-2 py-px text-[0.6875rem] font-semibold leading-4 text-brand-fg"
                  >
                    {name}
                  </motion.span>
                ))}
            </span>
            {items[i] ? <Box key={items[i].key} item={items[i]} frame={frame} fresh={fresh.has(items[i].key)} /> : <span className="h-11" />}
            {indexes && <span className="text-xs text-fg-subtle">{i}</span>}
          </li>
        ))}
      </ol>
    </Scroller>
  );
}

// A pile (a stack grows up from the floor) or a line of waiting items (a queue).
function Pile({ items, frame, fresh, stack, height }) {
  return (
    <ul
      className={`flex gap-1 ${stack ? "flex-col-reverse border-b-2 border-border-strong px-2 pb-1" : "flex-wrap content-start"}`}
      style={{ minHeight: `${height}rem` }}
    >
      {items.map((item) => (
        <li key={item.key} className={stack ? "w-full" : "min-w-12 shrink-0"}>
          <Box item={item} frame={frame} fresh={fresh.has(item.key)} />
        </li>
      ))}
    </ul>
  );
}

function Control({ label, onClick, disabled, children }) {
  return (
    <button
      type="button"
      aria-label={label}
      data-tip={label}
      disabled={disabled}
      onClick={onClick}
      className="grid size-9 place-items-center rounded-md border border-border-strong bg-surface text-foreground transition-colors enabled:hover:bg-muted enabled:active:scale-95 disabled:opacity-40"
    >
      {children}
    </button>
  );
}

export default function StepViewer({ steps }) {
  const t = useTranslations("visual");
  const { lanes, frames } = useMemo(() => layoutSteps(steps), [steps]);
  // `from` is the step we came from: boxes that were not in it come in with a little grow.
  const [{ at, from }, setNav] = useState({ at: 0, from: 0 });
  const [playing, setPlaying] = useState(false);
  const last = frames.length - 1;
  const frame = frames[at];
  const fresh = useMemo(() => {
    const before = new Set(frames[from].lanes.flat().map((item) => item.key));
    return new Set(frame.lanes.flat().map((item) => item.key).filter((key) => !before.has(key)));
  }, [frames, frame, from]);

  const running = playing && at < last; // it stops by itself on the last step
  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setNav({ at: at + 1, from: at }), SPEED);
    return () => clearTimeout(timer);
  }, [running, at]);

  const slots = Math.max(...frames.map((f) => f.lanes[0].length));
  const longest = Math.max(...frames.flatMap((f) => f.lanes.flat().map((item) => item.value.length)));
  const tallest = Math.max(...frames.flatMap((f) => f.lanes.map((lane) => lane.length)));
  const single = lanes.length === 1;
  const goTo = (n) => {
    setPlaying(false);
    setNav({ at: Math.max(0, Math.min(n, last)), from: at });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex flex-col gap-3">
        <LayoutGroup>
          {single && !lanes[0].stack ? (
            <Row frame={frame} fresh={fresh} slots={slots} indexes={steps.indexes !== false} longest={longest} />
          ) : (
            <div className={`mx-auto grid w-full gap-3 ${single ? "max-w-48" : "sm:grid-cols-[repeat(auto-fit,minmax(10rem,1fr))]"}`}>
              {lanes.map((lane, i) => (
                <section key={i} className="min-w-0 rounded-lg border border-border bg-muted/40 p-2">
                  {lane.name && <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-fg-subtle">{lane.name}</h3>}
                  <Pile items={frame.lanes[i]} frame={frame} fresh={fresh} stack={lane.stack} height={Math.min(tallest, 6) * 3} />
                </section>
              ))}
            </div>
          )}
        </LayoutGroup>

        <p aria-live="polite" className="min-h-12 text-balance text-center text-sm leading-6 text-fg-muted">
          <Rich text={frame.note} plain />
        </p>

        <div className="flex items-center gap-2">
          <Control label={t("back")} onClick={() => goTo(at - 1)} disabled={at === 0}>
            <ChevronLeft aria-hidden className="size-4" />
          </Control>
          <Control
            label={running ? t("pause") : at >= last ? t("replay") : t("play")}
            onClick={() => {
              if (running) return setPlaying(false);
              if (at >= last) setNav({ at: 0, from: at });
              setPlaying(true);
            }}
          >
            {running ? <Pause aria-hidden className="size-4" /> : at >= last ? <RotateCcw aria-hidden className="size-4" /> : <Play aria-hidden className="size-4" />}
          </Control>
          <Control label={t("next")} onClick={() => goTo(at + 1)} disabled={at >= last}>
            <ChevronRight aria-hidden className="size-4" />
          </Control>
          <input
            type="range"
            min={0}
            max={last}
            value={at}
            onChange={(event) => goTo(Number(event.target.value))}
            aria-label={t("step", { n: at + 1, total: frames.length })}
            className="mx-2 h-1.5 min-w-0 flex-1 cursor-pointer accent-brand"
          />
          <span className="shrink-0 text-xs tabular-nums text-fg-subtle">
            {at + 1}/{frames.length}
          </span>
        </div>
      </div>
    </MotionConfig>
  );
}
