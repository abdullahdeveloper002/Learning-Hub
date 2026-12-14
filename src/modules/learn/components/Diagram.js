import { ArrowDown, ArrowRight, Check, X } from "lucide-react";
import { Fragment, useId } from "react";
import LineChart from "@/modules/learn/components/LineChart";
import Rich from "@/modules/learn/components/Rich";
import Scroller from "@/modules/learn/components/Scroller";
import { LANE_COLOURS, layoutCommits, layoutGraph, layoutSequence, layoutTree } from "@/modules/learn/lib/diagram";

// The pictures inside a lesson (the block kinds are described in content/index.js).

const MARKED = "border-brand bg-brand-soft text-brand-fg";
const PLAIN = "border-border-strong bg-surface text-foreground";

// Boxes joined by arrows: left to right, or top to bottom on a phone. `via` names
// what moves you along each arrow (a command), and `mark` highlights boxes.
function Flow({ steps, via = [], mark = [] }) {
  return (
    <ol className="flex flex-col items-center justify-center gap-2 sm:flex-row sm:flex-wrap">
      {steps.map((step, i) => (
        <li key={i} className="flex flex-col items-center gap-2 sm:flex-row">
          {i > 0 && (
            <span className="flex items-center gap-2 sm:flex-col sm:gap-1">
              <ArrowDown aria-hidden className="size-4 text-fg-subtle sm:hidden" />
              <ArrowRight aria-hidden className="hidden size-4 text-fg-subtle sm:block" />
              {via[i - 1] && (
                <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-fg-muted sm:order-first">
                  {via[i - 1]}
                </code>
              )}
            </span>
          )}
          <span className={`rounded-lg border px-3 py-1.5 text-center text-sm leading-6 ${mark.includes(i) ? MARKED : PLAIN}`}>
            {Array.isArray(step) ? step[0] : step}
            {Array.isArray(step) && <span className="block text-xs leading-5 text-fg-subtle">{step[1]}</span>}
          </span>
        </li>
      ))}
    </ol>
  );
}

// A row of boxes with a small label under each: an array, a stack, a queue.
//   under   text under each box (the index by default)
//   labels  { 2: "top" } a name above a box, with a little stem (a pointer: left, right, front, i ...)
//   braces  [[from, to, "window"]] a bracket under boxes from..to
//   vertical  stack the boxes top to bottom, with the labels on the right
function Cells({ cells, mark = [], under = cells.map((_, i) => i), labels = {}, braces = [], vertical = false }) {
  if (vertical) {
    return (
      <ol className="mx-auto flex w-max flex-col gap-1">
        {cells.map((cell, i) => (
          <li key={i} className="flex items-center gap-3">
            <span
              className={`flex h-10 min-w-28 items-center justify-center rounded-md border px-3 font-mono text-sm ${mark.includes(i) ? MARKED : PLAIN}`}
            >
              {cell}
            </span>
            <span className="flex min-w-16 items-center gap-2 text-xs text-fg-subtle">
              {labels[i] && <Pill text={labels[i]} side />}
              {under[i]}
            </span>
          </li>
        ))}
      </ol>
    );
  }
  const hasLabels = Object.keys(labels).length > 0;
  const rowOf = (n) => ({ gridRow: n });
  return (
    <Scroller>
      <ol
        className="mx-auto grid w-max gap-x-1 gap-y-1 [--cell:2.25rem] sm:[--cell:2.75rem]"
        style={{ gridTemplateColumns: `repeat(${cells.length}, minmax(var(--cell), auto))` }}
      >
        {cells.map((cell, i) => (
          <Fragment key={i}>
            {hasLabels && (
              <li aria-hidden={!labels[i]} className="flex flex-col items-center" style={{ gridColumn: i + 1, ...rowOf(1) }}>
                {labels[i] && <Pill text={labels[i]} />}
              </li>
            )}
            <li
              className={`flex h-11 items-center justify-center rounded-md border px-1.5 font-mono text-sm sm:px-2 ${mark.includes(i) ? MARKED : PLAIN}`}
              style={{ gridColumn: i + 1, ...rowOf(2) }}
            >
              {cell}
            </li>
            <li className="text-center text-xs text-fg-subtle" style={{ gridColumn: i + 1, ...rowOf(3) }}>
              {under[i]}
            </li>
          </Fragment>
        ))}
        {braces.map(([from, to, text], n) => (
          <li key={n} className="mt-1 flex flex-col items-center" style={{ gridColumn: `${from + 1} / ${to + 2}`, ...rowOf(4 + n) }}>
            <span aria-hidden className="h-2 w-full rounded-b-md border-x border-b border-brand/60" />
            <span className="mt-1 text-xs font-medium text-brand-fg">{text}</span>
          </li>
        ))}
      </ol>
    </Scroller>
  );
}

// A name tag: above a box with a stem pointing down, or beside it pointing left.
function Pill({ text, side = false }) {
  return (
    <span className={`flex items-center ${side ? "flex-row" : "flex-col"}`}>
      {side && <span aria-hidden className="h-px w-2 bg-brand" />}
      <span className="rounded-full border border-brand bg-surface px-2 py-px text-[0.6875rem] font-semibold leading-4 text-brand-fg">{text}</span>
      {!side && <span aria-hidden className="h-1.5 w-px bg-brand" />}
    </span>
  );
}

// Two or more cards side by side: wrong and right, before and after.
//   { compare: [{ title, tone: "bad" | "good", lines: ["text with `code`"], code: true }, ...] }
const TONES = {
  bad: { box: "border-danger/30", head: "text-danger", icon: X },
  good: { box: "border-brand/30 bg-brand-soft/40", head: "text-brand-fg", icon: Check },
  plain: { box: "border-border-strong", head: "text-foreground", icon: null },
};
function Compare({ compare }) {
  return (
    <div className={`grid gap-3 sm:grid-cols-2 ${compare.length > 2 ? "lg:grid-cols-3" : ""}`}>
      {compare.map(({ title, tone = "plain", lines, code }, i) => {
        const { box, head, icon: Icon } = TONES[tone];
        return (
          <section key={i} className={`min-w-0 rounded-lg border bg-surface p-3 ${box}`}>
            <h3 className={`flex items-center gap-1.5 text-sm font-semibold ${head}`}>
              {Icon && <Icon aria-hidden className="size-4" />}
              {title}
            </h3>
            <ul className={`mt-2 flex flex-col gap-1 text-sm leading-6 text-fg-muted [&_code]:font-mono [&_code]:text-[0.8125rem] [&_code]:text-foreground ${code ? "font-mono text-[0.8125rem] text-foreground" : ""}`}>
              {lines.map((line, n) => (
                <li key={n} className="break-words">
                  {code ? line : <Rich text={line} plain />}
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

// Boxes inside boxes, the outside one first: the box model, page structure.
function Layers({ layers: [name, ...inside] }) {
  return (
    <div className={`rounded-lg border p-2 text-center text-sm ${inside.length ? "border-border-strong" : MARKED}`}>
      <p className={inside.length ? "pb-1.5 text-xs text-fg-muted" : "py-3 font-medium"}>{name}</p>
      {inside.length > 0 && <Layers layers={inside} />}
    </div>
  );
}

// One bar per item, all against the same scale, with the number at the tip.
function Bars({ bars, unit = "" }) {
  const max = Math.max(...bars.map(([, value]) => value));
  return (
    <ul className="grid grid-cols-[minmax(0,max-content)_1fr] items-center gap-x-3 gap-y-2 text-sm leading-5">
      {bars.map(([label, value]) => (
        <li key={label} className="contents">
          <span className="max-w-40 text-fg-muted">{label}</span>
          <span className="flex min-w-0 items-center gap-2">
            <span
              aria-hidden
              className="h-4 min-w-0.5 rounded-r bg-brand"
              style={{ width: `${(value / max) * 70}%` }}
            />
            <span className="shrink-0 text-foreground">
              {value.toLocaleString("en-US")} {unit}
            </span>
          </span>
        </li>
      ))}
    </ul>
  );
}

// A caption read aloud, without the backticks around code.
const spoken = (caption) => caption?.replaceAll("`", "");

// An SVG that shrinks to fit, and scrolls sideways before it gets too small to read.
function Drawing({ width, height, label, children }) {
  return (
    <Scroller>
      <svg
        role="img"
        aria-label={label}
        viewBox={`0 0 ${width} ${height}`}
        className="mx-auto block h-auto w-full font-mono"
        style={{ maxWidth: width, minWidth: width * 0.68 }}
      >
        {children}
      </svg>
    </Scroller>
  );
}

const shape = (marked) => (marked ? "fill-brand-soft stroke-brand" : "fill-surface stroke-border-strong");
const ink = (marked) => (marked ? "fill-brand-fg" : "fill-foreground");

function Node({ x, y, width, label, marked, round }) {
  return (
    <>
      <rect x={x - width / 2} y={y - 17} width={width} height={34} rx={round ? 17 : 8} className={shape(marked)} />
      <text x={x} y={y} dy="0.35em" textAnchor="middle" fontSize={14} className={ink(marked)}>
        {label}
      </text>
    </>
  );
}

// The same tree as an indented list, like a file browser: it fits a phone.
function TreeList({ node, mark }) {
  const [value, ...children] = Array.isArray(node) ? node : [node];
  const kids = children.filter((child) => child !== null);
  return (
    <li>
      <span className={`inline-block rounded-md border px-2 py-0.5 font-mono text-sm ${mark.includes(String(value)) ? MARKED : PLAIN}`}>{String(value)}</span>
      {kids.length > 0 && (
        <ul className="mt-1.5 ml-3 flex flex-col gap-1.5 border-l border-border-strong pl-3">
          {kids.map((child, i) => (
            <TreeList key={i} node={child} mark={mark} />
          ))}
        </ul>
      )}
    </li>
  );
}

function hasGaps(node) {
  if (node === null) return true;
  return Array.isArray(node) && node.slice(1).some(hasGaps);
}

function Tree({ tree, mark = [], caption }) {
  const { nodes, lines, width, height } = layoutTree(tree);
  // A wide tree (folders with long names) becomes a list on a phone. A tree with
  // empty slots (a binary tree) stays a drawing, because the shape matters.
  const asList = width > 440 && !hasGaps(tree);
  const drawing = (
    <Drawing width={width} height={height} label={spoken(caption) ?? "Tree diagram"}>
      {lines.map(([x1, y1, x2, y2], i) => (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} className="stroke-fg-faint" />
      ))}
      {nodes.map((node, i) => (
        <Node key={i} {...node} marked={mark.includes(node.label)} />
      ))}
    </Drawing>
  );
  if (!asList) return drawing;
  return (
    <>
      <div className="hidden sm:block">{drawing}</div>
      <ul role="img" aria-label={spoken(caption) ?? "Tree diagram"} className="flex flex-col sm:hidden">
        <TreeList node={tree} mark={mark} />
      </ul>
    </>
  );
}

function Graph({ graph, caption }) {
  const arrow = useId();
  const { nodes, edges, width, height } = layoutGraph(graph);
  return (
    <Drawing width={width} height={height} label={spoken(caption) ?? "Graph diagram"}>
      <marker id={arrow} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" orient="auto">
        <path d="M0 0 8 4 0 8Z" className="fill-fg-subtle" />
      </marker>
      {edges.map(({ x1, y1, x2, y2 }, i) => (
        <line
          key={i}
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          className="stroke-fg-subtle"
          markerEnd={graph.directed ? `url(#${arrow})` : undefined}
        />
      ))}
      {edges.map(
        ({ x1, y1, x2, y2, weight }, i) =>
          weight !== undefined && (
            <g key={i}>
              <circle cx={(x1 + x2) / 2} cy={(y1 + y2) / 2} r={10} className="fill-surface" />
              <text x={(x1 + x2) / 2} y={(y1 + y2) / 2} dy="0.35em" textAnchor="middle" fontSize={12} className="fill-fg-muted">
                {weight}
              </text>
            </g>
          ),
      )}
      {nodes.map((node) => (
        <Node key={node.label} {...node} marked={graph.mark?.includes(node.label)} round />
      ))}
    </Drawing>
  );
}

// The history of a Git project: a lane for each branch, a dot for each commit, curved
// lines where a branch splits off or joins back, and names (HEAD, a tag) above commits.
function CommitGraph({ commits, caption }) {
  const { width, height, nodes, edges, labels, bands } = layoutCommits(commits);
  const colour = (lane) => LANE_COLOURS[lane % LANE_COLOURS.length];
  return (
    <Drawing width={width} height={height} label={spoken(caption) ?? "Commit history"}>
      {bands.length > 1 &&
        bands.map((band) => (
          <rect key={band.lane} x={0} y={band.top} width={width} height={band.height} rx={10} className="fill-muted/50" />
        ))}
      {bands.map(
        (band) =>
          band.name && (
            <g key={band.lane}>
              <circle cx={14} cy={band.y} r={4} style={{ fill: colour(band.lane) }} />
              <text x={26} y={band.y} dy="0.35em" fontSize={12} className="fill-fg-muted">
                {band.name}
              </text>
            </g>
          ),
      )}
      {edges.map((edge, i) => (
        <path
          key={i}
          d={edge.d}
          fill="none"
          strokeWidth={2}
          strokeLinecap="round"
          strokeDasharray={edge.ghost ? "4 5" : undefined}
          opacity={edge.ghost ? 0.55 : 1}
          style={{ stroke: colour(edge.lane) }}
        />
      ))}
      {labels.map((label, i) => (
        <line key={i} x1={label.x} x2={label.x} y1={label.y + 20} y2={label.y + 25} strokeWidth={1.5} style={{ stroke: colour(label.lane) }} />
      ))}
      {nodes.map((node) => (
        <g key={node.key} opacity={node.ghost ? 0.6 : 1}>
          <circle cx={node.x} cy={node.y} r={15} strokeWidth={2} strokeDasharray={node.ghost ? "3 3" : undefined} className="fill-surface" style={{ stroke: colour(node.lane) }} />
          {node.marked && <circle cx={node.x} cy={node.y} r={15} fillOpacity={0.22} style={{ fill: colour(node.lane) }} />}
          <text x={node.x} y={node.y} dy="0.35em" textAnchor="middle" fontSize={13} className={node.ghost ? "fill-fg-subtle" : "fill-foreground"}>
            {node.label}
          </text>
        </g>
      ))}
      {labels.map((label, i) => (
        <g key={i}>
          <rect
            x={label.x - label.w / 2}
            y={label.y}
            width={label.w}
            height={20}
            rx={10}
            strokeWidth={1.5}
            className={label.head ? "fill-brand" : "fill-surface"}
            style={{ stroke: label.head ? "var(--brand)" : colour(label.lane) }}
          />
          <text x={label.x} y={label.y + 10} dy="0.35em" textAnchor="middle" fontSize={11} fontWeight={600} className={label.head ? "fill-brand-contrast" : "fill-foreground"}>
            {label.text}
          </text>
        </g>
      ))}
    </Drawing>
  );
}

// Who talks to whom over time: a column for each actor, an arrow for each message.
function Sequence({ sequence, caption }) {
  const arrow = useId();
  const { width, height, actors, steps, lifelineTop } = layoutSequence(sequence);
  const colour = (i) => LANE_COLOURS[i % LANE_COLOURS.length];
  return (
    <Drawing width={width} height={height} label={spoken(caption) ?? "Sequence diagram"}>
      {actors.map((actor) => (
        <marker key={actor.name} id={`${arrow}-${actor.colour}`} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 8 4 0 8Z" style={{ fill: colour(actor.colour) }} />
        </marker>
      ))}
      {actors.map((actor) => (
        <line key={actor.name} x1={actor.x} x2={actor.x} y1={lifelineTop} y2={height} strokeDasharray="3 5" className="stroke-border-strong" />
      ))}
      {steps.map((step) => {
        const style = { stroke: colour(step.colour) };
        const end = `url(#${arrow}-${step.colour})`;
        return (
          <g key={step.n}>
            {step.self ? (
              <path d={`M${step.x1} ${step.y - 8}h26v16h-26`} fill="none" strokeWidth={2} strokeLinecap="round" markerEnd={end} style={style} />
            ) : (
              <line x1={step.x1} x2={step.x2} y1={step.y} y2={step.y} strokeWidth={2} strokeLinecap="round" strokeDasharray={step.reply ? "5 4" : undefined} markerEnd={end} style={style} />
            )}
            <text
              x={step.self ? step.x1 + 34 : (step.x1 + step.x2) / 2}
              y={step.self ? step.y : step.y - 8}
              dy={step.self ? "0.35em" : undefined}
              textAnchor={step.self ? "start" : "middle"}
              fontSize={12}
              className="fill-foreground"
            >
              {step.text}
            </text>
          </g>
        );
      })}
      {actors.map((actor) => (
        <g key={actor.name}>
          <rect x={actor.x - actor.w / 2} y={0} width={actor.w} height={26} rx={13} strokeWidth={1.5} className="fill-surface" style={{ stroke: colour(actor.colour) }} />
          <text x={actor.x} y={13} dy="0.35em" textAnchor="middle" fontSize={12} fontWeight={600} className="fill-foreground">
            {actor.name}
          </text>
        </g>
      ))}
    </Drawing>
  );
}

function Picture({ block }) {
  if (block.flow) return <Flow steps={block.flow} via={block.via} mark={block.mark} />;
  if (block.cells) return <Cells {...block} />;
  if (block.layers) return <Layers layers={block.layers} />;
  if (block.bars) return <Bars {...block} />;
  if (block.tree) return <Tree {...block} />;
  if (block.graph) return <Graph {...block} />;
  if (block.commits) return <CommitGraph {...block} />;
  if (block.sequence) return <Sequence {...block} />;
  if (block.compare) return <Compare compare={block.compare} />;
  return <LineChart {...block.chart} />;
}

export default function Diagram({ block }) {
  return (
    <figure className="min-w-0 rounded-lg border border-border bg-surface p-4 sm:px-6">
      <Picture block={block} />
      {block.caption && (
        <figcaption className="mt-3 text-center text-sm leading-6 text-fg-subtle">
          <Rich text={block.caption} />
        </figcaption>
      )}
    </figure>
  );
}
