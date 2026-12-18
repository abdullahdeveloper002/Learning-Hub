// Server only: see modules/learn/data/courses.js.
import "server-only";
import css from "@/content/css";
import dsa from "@/content/dsa";
import git from "@/content/git";
import html from "@/content/html";
import javascript from "@/content/javascript";
import nodejs from "@/content/nodejs";
import python from "@/content/python";
import react from "@/content/react";
import sql from "@/content/sql";
import tailwind from "@/content/tailwind";
import typescript from "@/content/typescript";

// Every course, in the order they are offered. To add one: make a folder like
// the others and list it here (and give it an icon in CourseIcon.js).
//
// Lesson text, in each lesson file: a string is a paragraph (words in `backticks`
// show as code); { heading }, { definition: "..." }, { syntax: "..." } (the general
// shape), { code, output } (an example; `output` is optional), { list: [...] },
// { note: "..." } and { table: [head, ...rows] } do what they say. Quiz text takes `backticks` too.
// { qa: [["Question?", "Short answer."]] } is a list of questions whose answers open on a click
// (the "Interview questions" page at the end of each course).
//
// Pictures (modules/learn/components/Diagram.js), each with an optional `caption`:
//   { flow: ["HTML", "CSS"] }            boxes joined by arrows
//   { cells: [5, 8], mark: [0], under }  a row of boxes (array, stack, queue)
//   { layers: ["margin", "border"] }     boxes inside boxes, outside one first
//   { bars: [["Linear", 100]], unit }    bars to compare numbers
//   { tree: ["ul", "li", "li"], mark }   [value, ...children]; null = empty place
//   { graph: { nodes: { A: [0, 0] }, edges: [["A", "B", 4]], directed, mark } }
//   { commits: { lanes: ["main", "feature"], nodes: { A: [0, 0], B: [1, 1] }, edges: [["A", "B"]],
//                 mark, ghost, labels: { B: "HEAD" } } }   a Git history: a lane per branch
//   { flow: [...], via: ["git add"], mark: [2] }   flow can name what is on each arrow
//   { cells: [...], labels: { 2: "top" }, braces: [[1, 3, "window"]], vertical }   cells can name a box,
//                                          bracket a range (a window), or stand in a column (a stack)
//   { flow: [["Title", "small note"], ...] }   a step can have a note under it
//   { sequence: { actors: ["Browser", "Server"], steps: [["Browser", "Server", "GET /users"],
//                  ["Server", "Browser", "200 + JSON", "reply"]] } }   who talks to whom, in order
//   { compare: [{ title: "Wrong", tone: "bad", lines: ["..."] }, { title: "Right", tone: "good", lines: ["..."] }] }
//   { chart: { x, series: [["O(n)", values]], xLabel, yLabel } }  up to 5 lines
//
// Pictures you can move (they load their own code, only on lessons that use them):
//   { scene: "box-model" | "transform-3d" | "stacking" | "cube" }   a 3D picture to turn, with sliders
//        (names are listed in lib/diagram.js SCENE_NAMES; the scenes are in components/scenes.js)
//   { live: { parent: "display: flex; justify-content: {justify}; gap: {gap}px",
//             child: "optional style for each box", items: ["1", "2", ["3", "height: 60px"]],
//             controls: [{ key: "justify", label: "justify-content", options: ["flex-start", "center"] },
//                        { key: "gap", label: "gap", min: 0, max: 40, step: 2, value: 8, unit: "px" }],
//             code: ".parent { display: flex; justify-content: {justify}; }" } }  (code can have several lines)
//        a real piece of page with menus and sliders; {key} is replaced by the control's value.
//        Good for CSS (flexbox, grid, borders, shadows, units, position, transitions of values).
//   Graphs ({ graph }) are movable by themselves: you can drag the circles.
//
// A block of code can name its language: { code, language: "text" } is plain and
// { code, language: "ignore" } is a .gitignore file. The Git course has no code
// editor (`playground: false` on the course) and its lessons need no `code`.
//
// A lesson reads: definition, short explanation, syntax with its parts, usage,
// examples, reference table, common mistakes, tip.
// The home page shows the first eight; the rest are behind its "All courses" link.
const courses = [html, css, javascript, react, python, sql, dsa, git, typescript, nodejs, tailwind];

export default courses;
