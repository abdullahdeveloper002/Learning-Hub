// Where to draw the nodes of a tree or a graph (see components/Diagram.js).
// A node is { x, y, width, label }, with x and y at its middle.

// The block kinds that are drawn as a picture.
export const DIAGRAM_KINDS = ["flow", "cells", "layers", "bars", "tree", "graph", "commits", "sequence", "compare", "chart", "steps", "scene", "live"];

// The 3D scenes a lesson can show: { scene: "box-model" } (drawn in components/Scene3D.js).
export const SCENE_NAMES = ["box-model", "transform-3d", "stacking", "cube"];

const nodeWidth = (label) => Math.max(34, label.length * 8.5 + 18);

const GAP = 12;
const LEVEL = 58;
const EDGE = 18; // from a node's middle to just outside it

// `tree` is a value, or [value, ...children]; a child of null leaves its place
// empty, so a left child and a right child look different.
export function layoutTree(tree) {
  const labels = [];
  (function collect(node) {
    if (node === null) return;
    const [value, ...children] = Array.isArray(node) ? node : [node];
    labels.push(String(value));
    children.forEach(collect);
  })(tree);
  const slot = Math.max(...labels.map(nodeWidth)) + GAP;

  const nodes = [];
  const lines = [];
  let leaves = 0;
  let depth = 0;
  // Places a node over the middle of its children and returns its x.
  (function place(node, level) {
    if (node === null) return { x: slot * leaves++ + slot / 2, empty: true };
    const [value, ...children] = Array.isArray(node) ? node : [node];
    depth = Math.max(depth, level);
    const placed = children.map((child) => place(child, level + 1));
    const x = placed.length ? (placed[0].x + placed.at(-1).x) / 2 : slot * leaves++ + slot / 2;
    const y = level * LEVEL + EDGE;
    for (const child of placed) {
      if (!child.empty) lines.push([x, y + 17, child.x, y + LEVEL - 17]);
    }
    const label = String(value);
    nodes.push({ x, y, width: nodeWidth(label), label });
    return { x };
  })(tree, 0);

  return { nodes, lines, width: slot * leaves, height: depth * LEVEL + EDGE * 2 };
}

const COLUMN = 90;
const ROW = 76;

// `graph.nodes` maps a label to its [column, row]; `graph.edges` lists
// [from, to] or [from, to, weight].
export function layoutGraph({ nodes, edges }) {
  const list = Object.entries(nodes).map(([label, [column, row]]) => ({
    label,
    width: nodeWidth(label),
    x: column * COLUMN,
    y: row * ROW,
  }));
  const left = Math.min(...list.map((n) => n.x - n.width / 2)) - 2;
  const top = Math.min(...list.map((n) => n.y)) - EDGE;
  for (const node of list) {
    node.x -= left;
    node.y -= top;
  }

  const byLabel = Object.fromEntries(list.map((n) => [n.label, n]));
  const lines = edges.map(([from, to, weight]) => {
    const a = byLabel[from];
    const b = byLabel[to];
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    // Cut the line off at the edge of each node, so an arrow head is not hidden.
    const trim = (node) => Math.min((node.width / 2 + 1) / Math.abs(dx), EDGE / Math.abs(dy), 0.45);
    const start = trim(a);
    const end = trim(b);
    return { x1: a.x + dx * start, y1: a.y + dy * start, x2: b.x - dx * end, y2: b.y - dy * end, weight };
  });

  return {
    nodes: list,
    edges: lines,
    width: Math.max(...list.map((n) => n.x + n.width / 2)) + 2,
    height: Math.max(...list.map((n) => n.y)) + EDGE,
  };
}

// ---- Commit graphs (the Git course) ---------------------------------------
//
// { commits: { lanes, nodes, edges, mark, ghost, labels } }
//   lanes   the branches, top to bottom: ["main", "feature/search"]. A lane named ""
//           has no name on the left (a single line of commits).
//   nodes   { A: [column, lane] }; a third value changes the text shown: [0, 1, "A"]
//   edges   [from, to] pairs, always going to the right (older to newer)
//   mark    commits to highlight; ghost: commits that are gone (drawn dashed)
//   labels  { C: "v1.0.0", E: "HEAD" } names shown above a commit (a tag, a branch tip, HEAD)

const RADIUS = 15;
const LANE_HEIGHT = 60;
const MIN_COLUMN = 60;
const PILL_HEIGHT = 20;
const PILL_GAP = 4;
const CHAR = 6.6; // width of a character at the label size
const LANE_CHAR = 7.2;

// One colour per lane: the brand colour, then the chart colours.
export const LANE_COLOURS = ["var(--brand)", "var(--chart-1)", "var(--chart-2)", "var(--chart-3)", "var(--chart-4)"];

const pillWidth = (text) => text.length * CHAR + 16;

export function layoutCommits({ lanes, nodes, edges, mark = [], ghost = [], labels = {} }) {
  const refs = (key) => [].concat(labels[key] ?? []);
  const widest = Math.max(0, ...Object.values(labels).flat().map(pillWidth));
  const column = Math.max(MIN_COLUMN, widest + 8);
  const gutter = lanes.some(Boolean) ? Math.max(...lanes.map((name) => name.length)) * LANE_CHAR + 36 : 0;
  const pad = Math.max(RADIUS, widest / 2) + 8;
  const stack = Math.max(0, ...Object.keys(nodes).map((key) => refs(key).length));
  const top = (stack ? stack * (PILL_HEIGHT + PILL_GAP) + 6 : 0) + 8;

  const place = Object.fromEntries(
    Object.entries(nodes).map(([key, [col, lane, text]]) => [
      key,
      {
        key,
        label: text ?? key,
        lane,
        x: gutter + pad + col * column,
        y: top + RADIUS + lane * LANE_HEIGHT,
        marked: mark.includes(key),
        ghost: ghost.includes(key),
      },
    ]),
  );
  const list = Object.values(place);

  const lines = edges.map(([from, to]) => {
    const a = place[from];
    const b = place[to];
    const middle = (a.x + b.x) / 2;
    return {
      d: a.y === b.y ? `M${a.x} ${a.y}L${b.x} ${b.y}` : `M${a.x} ${a.y}C${middle} ${a.y} ${middle} ${b.y} ${b.x} ${b.y}`,
      // A line between two branches takes the colour of the side branch.
      lane: Math.max(a.lane, b.lane),
      ghost: a.ghost || b.ghost,
    };
  });

  const pills = list.flatMap((node) =>
    refs(node.key).map((text, i) => {
      const w = pillWidth(text);
      const bottom = node.y - RADIUS - 5 - i * (PILL_HEIGHT + PILL_GAP);
      return { x: node.x, y: bottom - PILL_HEIGHT, w, text, lane: node.lane, head: text === "HEAD", stem: bottom };
    }),
  );

  const width = Math.max(...list.map((n) => n.x)) + pad;
  const height = top + RADIUS * 2 + (lanes.length - 1) * LANE_HEIGHT + 10;
  const bands = lanes.map((name, lane) => ({ name, lane, y: top + RADIUS + lane * LANE_HEIGHT, top: top + lane * LANE_HEIGHT - 8, height: RADIUS * 2 + 16 }));

  return { width, height, nodes: list, edges: lines, labels: pills, bands, gutter, byKey: place };
}

// ---- Sequence diagrams -----------------------------------------------------
//
// { sequence: { actors: ["Browser", "Server"], steps: [["Browser", "Server", "GET /users"],
//                                                       ["Server", "Browser", "200 + JSON", "reply"]] } }
// Who talks to whom, top to bottom in time order. A step from an actor to itself is
// something it does alone. A 4th value "reply" draws a dashed arrow (an answer).

const ACTOR_HEIGHT = 30;
const STEP_HEIGHT = 46;

export function layoutSequence({ actors, steps }) {
  const wide = Math.max(...steps.map(([, , text]) => text.length)) * CHAR + 36;
  const gap = Math.max(150, wide);
  const widest = Math.max(...actors.map((name) => pillWidth(name) + 12));
  const edge = Math.max(widest / 2, 20) + 6;
  const x = Object.fromEntries(actors.map((name, i) => [name, edge + i * gap]));
  const top = ACTOR_HEIGHT + 16;
  const rows = steps.map(([from, to, text, kind], i) => ({
    n: i + 1,
    x1: x[from],
    x2: x[to],
    y: top + STEP_HEIGHT * i + STEP_HEIGHT / 2 + 4,
    text,
    self: from === to,
    reply: kind === "reply",
    colour: actors.indexOf(from),
  }));
  const selfWidth = Math.max(0, ...rows.filter((r) => r.self).map((r) => r.text.length * CHAR + 44));
  return {
    width: Math.max(edge + (actors.length - 1) * gap + edge, edge + (actors.length - 1) * gap + selfWidth + 8),
    height: top + STEP_HEIGHT * steps.length + 8,
    actors: actors.map((name, i) => ({ name, x: x[name], w: pillWidth(name) + 12, colour: i })),
    steps: rows,
    lifelineTop: ACTOR_HEIGHT,
  };
}

// ---- Step-by-step animations (components/StepViewer.js) --------------------
//
// { steps: { lanes, stack, frames } }
//   lanes   names of the rows when there is more than one: ["Call stack", "Task queue"]
//   stack   true (every lane) or [0] (those lanes): items pile up from the bottom
//   frames  one picture per step. A frame is
//             { cells: [...] }            one lane, or
//             { lanes: [[...], [...]] }   one list for each lane
//           plus  note: "what happens in this step"
//                 mark: ["7"]     items to highlight (by value)
//                 done: ["1"]     items that are finished (soft colour)
//                 labels: { i: 0, j: 3 }   a name above a cell (one lane only)
// An item keeps its identity between frames (the same value is the same box), so
// it slides to its new place. Use different values for items that must move.
export function layoutSteps({ lanes, stack = false, frames }) {
  const names = lanes ?? [""];
  const isStack = (i) => stack === true || (Array.isArray(stack) && stack.includes(i));
  return {
    lanes: names.map((name, i) => ({ name, stack: isStack(i) })),
    frames: frames.map((frame) => {
      const lists = frame.lanes ?? [frame.cells];
      const seen = new Map();
      return {
        lanes: lists.map((list) =>
          list.map((value) => {
            const text = String(value);
            const n = seen.get(text) ?? 0;
            seen.set(text, n + 1);
            return { key: `${text}#${n}`, value: text };
          }),
        ),
        mark: new Set((frame.mark ?? []).map(String)),
        done: new Set((frame.done ?? []).map(String)),
        labels: frame.labels ?? {},
        note: frame.note ?? "",
      };
    }),
  };
}

// Where a line between two graph nodes starts and ends (it stops at the edge of each node).
export function edgeBetween(a, b) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const trim = (node) => Math.min((node.width / 2 + 1) / Math.abs(dx || 1e-9), EDGE / Math.abs(dy || 1e-9), 0.45);
  const start = trim(a);
  const end = trim(b);
  return { x1: a.x + dx * start, y1: a.y + dy * start, x2: b.x - dx * end, y2: b.y - dy * end };
}
