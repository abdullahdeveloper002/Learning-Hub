// What every lesson must be, whatever its course. Used by content.test.js for
// all lessons, and by courses.test.js for what only some courses need (code
// that really prints what the lesson says, Tailwind classes that really exist).
import assert from "node:assert/strict";
import fs from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { DIAGRAM_KINDS, SCENE_NAMES, layoutCommits, layoutGraph, layoutSequence, layoutTree } from "@/modules/learn/lib/diagram";
import { FORMAT } from "@/modules/learn/lib/runner";

export const KINDS = ["heading", "definition", "syntax", "code", "list", "note", "table", "qa", ...DIAGRAM_KINDS];

// One lesson's shape: a title, text, code to try (when its course has an editor) and a quiz with valid answers.
export function checkLesson(at, lesson, tryIt) {
  assert.ok(lesson.title && lesson.minutes > 0 && lesson.body.length && (lesson.code || !tryIt) && lesson.quiz.length, at);
  for (const { question, options, answer, why } of lesson.quiz) {
    assert.ok(question && why && options.length > 1, `${at}: ${question}`);
    assert.ok(Number.isInteger(answer) && answer >= 0 && answer < options.length, `${at}: ${question}`);
  }
}

// Every block is a kind the lesson page can show.
export function checkBlocks(at, lesson) {
  for (const block of lesson.body) {
    if (typeof block === "string") continue;
    assert.equal(KINDS.filter((kind) => kind in block).length, 1, `${at}: ${JSON.stringify(block).slice(0, 80)}`);
    if (block.list) assert.ok(block.list.length, at);
    if (block.table) assert.ok(block.table.every((row) => row.length === block.table[0].length), `${at}: ragged table`);
    if (block.qa) {
      assert.ok(block.qa.length, at);
      for (const pair of block.qa) assert.ok(pair.length === 2 && pair.every((text) => typeof text === "string" && text.trim()), `${at}: a question needs [question, answer]`);
    }
  }
}

// Every picture has the numbers it needs to be drawn.
export function checkPictures(at, lesson) {
  const finite = (value, at) => assert.ok(Number.isFinite(value), `${at}: bad picture`);
  for (const block of lesson.body) {
      if (block.flow) assert.ok(block.flow.length > 1, at);
      if (block.cells) assert.ok(block.cells.length, at);
      if (block.layers) assert.ok(block.layers.length > 1, at);
      if (block.bars) for (const [label, value] of block.bars) assert.ok(label && value >= 0, at);
      if (block.tree) {
        const { nodes, width, height } = layoutTree(block.tree);
        [width, height, ...nodes.flatMap((n) => [n.x, n.y])].forEach((v) => finite(v, at));
      }
      if (block.graph) {
        const { edges, width, height } = layoutGraph(block.graph);
        [width, height, ...edges.flatMap((e) => [e.x1, e.y1, e.x2, e.y2])].forEach((v) => finite(v, at));
      }
      if (block.commits) {
        const { lanes, nodes, edges, mark = [], ghost = [], labels = {} } = block.commits;
        const layout = layoutCommits(block.commits);
        [layout.width, layout.height, ...layout.nodes.flatMap((n) => [n.x, n.y])].forEach((v) => finite(v, at));
        for (const [from, to] of edges) {
          assert.ok(nodes[from] && nodes[to], `${at}: edge ${from}-${to} has no commit`);
          assert.ok(nodes[to][0] > nodes[from][0], `${at}: edge ${from}-${to} must go to the right`);
        }
        for (const key of [...mark, ...ghost, ...Object.keys(labels)]) assert.ok(nodes[key], `${at}: ${key} is not a commit`);
        for (const [, lane] of Object.values(nodes)) assert.ok(Number.isInteger(lane) && lane >= 0 && lane < lanes.length, `${at}: bad lane`);
      }
      if (block.sequence) {
        const { actors, steps } = block.sequence;
        assert.ok(actors.length > 1 && steps.length, at);
        for (const [from, to, text] of steps) assert.ok(actors.includes(from) && actors.includes(to) && text, `${at}: bad sequence step`);
        const layout = layoutSequence(block.sequence);
        [layout.width, layout.height].forEach((v) => finite(v, at));
      }
      if (block.compare) {
        assert.ok(block.compare.length >= 2 && block.compare.every((card) => card.title && card.lines?.length), `${at}: bad compare`);
      }
      if (block.live) {
        const { controls, parent, code, items } = block.live;
        assert.ok(controls?.length && parent && code, `${at}: a live example needs controls, parent and code`);
        const keys = new Set();
        for (const control of controls) {
          assert.ok(control.key && control.label && !keys.has(control.key), `${at}: bad control`);
          keys.add(control.key);
          if (control.options) assert.ok(control.options.length > 1 && (control.value === undefined || control.options.includes(control.value)), `${at}: bad options for ${control.key}`);
          else assert.ok(control.max > control.min && control.value >= control.min && control.value <= control.max, `${at}: bad range for ${control.key}`);
        }
        const text = [parent, block.live.child ?? "", code, ...(items ?? []).flat()].join(" ");
        for (const [, key] of text.matchAll(/{(\w+)}/g)) assert.ok(keys.has(key), `${at}: {${key}} is not a control`);
      }
      if (block.scene) assert.ok(SCENE_NAMES.includes(block.scene), `${at}: unknown 3D scene ${block.scene}`);
      if (block.cells && (block.labels || block.braces)) {
        const n = block.cells.length;
        for (const key of Object.keys(block.labels ?? {})) assert.ok(key >= 0 && key < n, `${at}: label outside the cells`);
        for (const [from, to] of block.braces ?? []) assert.ok(from >= 0 && to >= from && to < n, `${at}: bad brace`);
      }
      if (block.chart) {
        const { x, series } = block.chart;
        assert.ok(x.length > 1 && series.length >= 1 && series.length <= 5, at);
        for (const [, values] of series) assert.ok(values.length === x.length && values.every((v) => v >= 0), at);
        assert.ok(Math.max(...series.flatMap(([, values]) => values)) > 0, at);
      }
  }
}

// ---- code that runs: what it prints, as the editor shows it

const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
const format = new Function(`${FORMAT}; return format;`)();
let babel;

// Runs `code` the way the "js" and "ts" editors do and returns what it printed,
// one line per console call. TypeScript has its types taken out first.
export async function runCode(code, { typescript = false } = {}) {
  let script = code;
  if (typescript) {
    babel ??= await import("@babel/standalone");
    script = babel.transform(code, { filename: "main.ts", presets: ["typescript"] }).code;
  }
  const lines = [];
  const print = (...args) => lines.push(args.map(format).join(" "));
  const fake = { log: print, info: print, warn: print, error: print, table: (value) => print(value) };
  try {
    await new AsyncFunction("console", script)(fake);
    await new Promise((done) => setTimeout(done, 40)); // short timers in an example
  } catch (error) {
    print(error);
  }
  return lines.join("\n");
}

// ---- Tailwind: every class in an example is one Tailwind really makes

const require = createRequire(import.meta.url);
const TAILWIND = path.dirname(require.resolve("tailwindcss/package.json"));
// Marker classes: they make no CSS of their own.
const MARKERS = /^(?:group|peer)(?:\/[\w-]+)?$/;

async function designSystem(extra) {
  const { __unstable__loadDesignSystem: load } = await import("tailwindcss");
  return load(`@import "tailwindcss";\n${extra}`, {
    base: TAILWIND,
    loadStylesheet: async (id, base) => {
      const file = id === "tailwindcss" ? path.join(TAILWIND, "index.css") : path.resolve(base, id);
      return { path: file, base: path.dirname(file), content: fs.readFileSync(file, "utf8") };
    },
  });
}

// The classes in `html` that Tailwind does not know (and the page's own CSS does not define).
export async function unknownClasses(html) {
  const styles = [...html.matchAll(/<style([^>]*)>([\s\S]*?)<\/style>/g)];
  const tailwindCss = styles.filter(([, attrs]) => attrs.includes("text/tailwindcss")).map(([, , css]) => css).join("\n");
  const own = new Set(styles.flatMap(([, , css]) => [...css.matchAll(/\.([A-Za-z_][\w-]*)/g)].map((match) => match[1])));
  const classes = [...new Set([...html.matchAll(/\bclass="([^"]*)"/g)].flatMap((match) => match[1].split(/\s+/).filter(Boolean)))];
  const design = await designSystem(tailwindCss);
  const made = design.candidatesToCss(classes);
  return classes.filter((name, index) => !made[index] && !own.has(name) && !MARKERS.test(name));
}
