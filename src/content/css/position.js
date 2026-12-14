import { ask } from "@/content/ask";

const lesson = {
  id: "position",
  title: "Position",
  minutes: 11,
  body: [
    { definition: "The `position` property decides how an element is placed on the page, and what the `top`, `right`, `bottom` and `left` values are measured from." },
    "By default, boxes follow the normal flow: one after another. `position` lets you move a box from its usual place. With `absolute` and `fixed`, the box leaves the flow, and the others close the gap.",
    { layers: ["page", "card: position relative", "badge: position absolute"], caption: "The badge is measured from the card, its nearest positioned ancestor." },

    { heading: "Syntax" },
    { syntax: "selector {\n  position: value;\n  top: length;\n  right: length;\n  bottom: length;\n  left: length;\n  z-index: number;\n}" },
    { table: [
        ["Part", "What it means"],
        ["`position`", "The way the box is placed"],
        ["`top`, `right`, `bottom`, `left`", "Distance from that edge. Use only the ones you need"],
        ["`inset`", "A shorthand for all four distances"],
        ["`z-index`", "Which box is on top. A higher number is nearer to you"],
    ] },

    { heading: "When to use position" },
    { list: [
        "To pin a badge or close button in the corner of a card.",
        "To keep a header or a chat button on screen while the page scrolls.",
        "To make a table heading or side menu stick during scrolling.",
        "To lay one thing on top of another.",
    ] },
    "For normal page layout, such as rows and columns, use Flexbox or Grid instead.",

    { heading: "Examples" },
    "`relative` moves the box 8px down from its normal place. Its old space stays empty, so nothing else moves.",
    { code: ".nudge {\n  position: relative;\n  top: 8px;\n}" },
    "A sticky header scrolls with the page until it reaches the top, then stays there.",
    { code: "header {\n  position: sticky;\n  top: 0;\n  background: white;\n  z-index: 10;\n}" },
    "An overlay covers the whole window, because it is `fixed` and all four distances are 0.",
    { code: ".overlay {\n  position: fixed;\n  inset: 0;\n  background: rgb(0 0 0 / 0.5);\n}" },

    { heading: "Values of position" },
    { table: [
        ["Value", "Placed", "Keeps its space"],
        ["`static`", "Normally (the default). Offsets do nothing", "Yes"],
        ["`relative`", "Moved from its normal spot", "Yes"],
        ["`absolute`", "Against the nearest positioned ancestor", "No"],
        ["`fixed`", "Against the window", "No"],
        ["`sticky`", "In the flow, then stuck while scrolling", "Yes"],
    ] },
    "A positioned element is one whose `position` is not `static`. If an `absolute` box has no positioned ancestor, it is placed against the start of the page and scrolls with it.",

    "Box B can be moved with `top` and `left`. With `relative`, it moves from its own place and still keeps its space. With `absolute`, it leaves the flow, so C moves up next to A, and the numbers count from the corner of the parent. With `static`, `top` and `left` do nothing.",
    {
      live: {
        label: "Three boxes, one of them positioned",
        parent: "position:relative; display:flex; align-items:flex-start; gap:8px; height:140px; border:1px dashed var(--border-strong); background:var(--surface); border-radius:6px; padding:6px",
        items: [
          ["A", ""],
          [
            "B",
            "position:{pos}; top:{top}px; left:{left}px; background:var(--chart-2); color:#fff; border-color:var(--chart-2)",
          ],
          ["C", ""],
        ],
        controls: [
          { key: "pos", label: "position", options: ["relative", "absolute", "static"] },
          { key: "top", label: "top", min: 0, max: 80, step: 5, value: 20, unit: "px" },
          { key: "left", label: "left", min: 0, max: 160, step: 5, value: 20, unit: "px" },
        ],
        code: ".b {\n  position: {pos};\n  top: {top}px;\n  left: {left}px;\n}",
      },
    },

    { heading: "Stacking with z-index" },
    "A screen has a width (the x axis) and a height (the y axis). When boxes overlap, there is also a third direction, the z axis, which points out of the screen towards you. `z-index` sets the order along it: the higher number is on top.",
    "Change the numbers below. If two boxes have the same `z-index`, the one that comes later in the HTML is on top.",
    { scene: "stacking" },
    "`z-index` works on positioned elements, and on Flexbox and Grid items. On other `static` elements it does nothing.",
    { code: ".back, .front {\n  position: absolute;\n  width: 100px;\n  height: 100px;\n}\n.back {\n  background: gold;\n  z-index: 1;\n}\n.front {\n  top: 30px;\n  left: 30px;\n  background: teal;\n  z-index: 2;\n}" },
    { flow: ["z-index 1: back", "z-index 2: middle", "z-index 3: front"], caption: "A higher z-index is closer to you." },
    { heading: "Common mistakes" },
    { list: [
        "Forgetting `position: relative` on the parent of an `absolute` box, so the box jumps to a corner of the page.",
        "Using `sticky` without `top` or another distance. It then never sticks.",
        "Putting a sticky element inside a parent with `overflow: hidden`, which stops it working as expected.",
        "Setting `z-index` on a `static` element outside Flexbox or Grid. It has no effect.",
        "Putting a `fixed` box inside an element that has a `transform`. It is then placed against that element, not the window.",
    ] },
    { heading: "Practice" },
    { list: [
        "Make a navigation bar that stays at the top while you scroll, with `position: sticky`.",
        "Overlap two boxes and swap which one is on top with `z-index`.",
        "Put a badge in the top right corner of a card with `relative` and `absolute`.",
    ] },
    { note: "A very big `z-index` does not always win. An element is stacked only within its stacking context, which a positioned parent with a `z-index` creates." },
  ],
  code: `<style>
  .parent { position: relative; height: 120px; background: #f1f4f2; }
  .badge { position: absolute; top: 8px; right: 8px; background: #2f6b4f; color: white; padding: 4px 8px; }
</style>

<div class="parent">
  A card
  <span class="badge">New</span>
</div>`,
  quiz: [
    ask("An absolute box is placed inside...", ["the nearest positioned parent", "always the window"], 0, "Give the parent `position: relative`."),
    ask("Which stays put while scrolling?", ["`fixed`", "`static`"], 0, "`fixed` is measured from the window."),
    ask("What does `position: relative` do on its own?", ["Keeps the box where it is, ready to be an anchor", "Removes the box from the page", "Fixes the box to the window"], 0, "Without offsets the box does not move, but `absolute` children can use it."),
    ask("What does a sticky element need to stick?", ["A `z-index`", "A distance such as `top: 0`", "A fixed width"], 1, "The distance says where it should stop."),
  ],
};

export default lesson;
