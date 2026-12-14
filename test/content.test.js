import assert from "node:assert/strict";
import test from "node:test";
import css from "@/content/css/index";
import dsa from "@/content/dsa/index";
import git from "@/content/git/index";
import html from "@/content/html/index";
import javascript from "@/content/javascript/index";
import python from "@/content/python/index";
import react from "@/content/react/index";
import { DIAGRAM_KINDS, SCENE_NAMES, layoutCommits, layoutGraph, layoutSequence, layoutSteps, layoutTree } from "@/modules/learn/lib/diagram";

const KINDS = ["heading", "definition", "syntax", "code", "list", "note", "table", ...DIAGRAM_KINDS];

const lessons = [html, css, javascript, react, python, dsa, git].flatMap((course) =>
  course.sections.flatMap((section) =>
    section.lessons.map((lesson) => ({ at: `${course.id}/${lesson.id}`, lesson, tryIt: course.playground !== false })),
  ),
);

test("every lesson has a unique id, code to try (when its course has an editor) and a quiz with valid answers", () => {
  const seen = new Set();
  for (const { at, lesson, tryIt } of lessons) {
    assert.ok(!seen.has(at), `${at} is listed twice`);
    seen.add(at);
    assert.ok(lesson.title && lesson.minutes > 0 && lesson.body.length && (lesson.code || !tryIt) && lesson.quiz.length, at);
    for (const { question, options, answer, why } of lesson.quiz) {
      assert.ok(question && why && options.length > 1, `${at}: ${question}`);
      assert.ok(Number.isInteger(answer) && answer >= 0 && answer < options.length, `${at}: ${question}`);
    }
  }
});

test("every block is a kind the lesson page can show", () => {
  for (const { at, lesson } of lessons) {
    for (const block of lesson.body) {
      if (typeof block === "string") continue;
      assert.equal(KINDS.filter((kind) => kind in block).length, 1, `${at}: ${JSON.stringify(block).slice(0, 80)}`);
      if (block.list) assert.ok(block.list.length, at);
      if (block.table) assert.ok(block.table.every((row) => row.length === block.table[0].length), `${at}: ragged table`);
    }
  }
});

test("every picture has the numbers it needs to be drawn", () => {
  const finite = (value, at) => assert.ok(Number.isFinite(value), `${at}: bad picture`);
  for (const { at, lesson } of lessons) {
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
      if (block.steps) {
        const { frames, lanes } = block.steps;
        assert.ok(frames?.length >= 2, `${at}: steps need at least 2 frames`);
        for (const frame of frames) {
          const lists = frame.lanes ?? [frame.cells];
          assert.ok(lists.every(Array.isArray) && lists.length === (lanes?.length ?? 1), `${at}: a frame must have one list for each lane`);
          assert.ok(frame.note, `${at}: every step needs a note`);
          const all = new Set(lists.flat().map(String));
          for (const value of [...(frame.mark ?? []), ...(frame.done ?? [])]) assert.ok(all.has(String(value)), `${at}: marked value ${value} is not in the frame`);
          for (const place of Object.values(frame.labels ?? {})) assert.ok(Number.isInteger(place) && place >= 0, `${at}: bad label place`);
        }
        const laid = layoutSteps(block.steps);
        assert.equal(laid.frames.length, frames.length, at);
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
        for (const [, key] of text.matchAll(/{(w+)}/g)) assert.ok(keys.has(key), `${at}: {${key}} is not a control`);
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
});
