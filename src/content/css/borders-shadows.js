import { ask } from "@/content/ask";

const lesson = {
  id: "borders-shadows",
  title: "Borders and shadows",
  minutes: 8,
  body: [
    { definition: "A border is a line around an element's box, and a box shadow is a soft or sharp copy of the box drawn behind or inside it." },
    "`border` draws a line around a box: width, style and colour. `border-radius` rounds the corners.",
    "`box-shadow` adds a shadow: sideways, down, blur and colour.",

    { heading: "Syntax" },
    { syntax: "selector {\n  border: width style colour;\n  border-radius: radius;\n  box-shadow: x y blur spread colour;\n}" },
    { table: [
        ["Part", "What it means"],
        ["`width`", "How thick the line is, such as `2px`"],
        ["`style`", "The kind of line. Without it, no border shows"],
        ["`radius`", "How round the corners are"],
        ["`x`, `y`", "How far the shadow moves right and down. Negative values go left and up"],
        ["`blur`", "How soft the shadow edge is. Optional"],
        ["`spread`", "Makes the shadow bigger or smaller. Optional"],
    ] },

    "A border has three parts. You can set them one at a time, or all together with the `border` shorthand. Both rules below draw the same border.",
    { code: ".long {\n  border-width: 2px;\n  border-style: solid;\n  border-color: red;\n}\n\n.short {\n  border: 2px solid red;\n}" },
    { cells: ["2px", "solid", "red"], under: ["width", "style", "colour"], caption: "The three parts of border: 2px solid red." },
    "`border-radius` rounds the corners. A bigger value gives a rounder corner.",
    { code: ".box {\n  border: 2px solid red;\n  border-radius: 7px;\n}" },
    "Move the sliders and watch the box. A negative offset sends the shadow left or up. A negative spread makes the shadow smaller than the box.",
    {
      live: {
        label: "A box with a border, round corners and a shadow",
        parent: "display:flex; justify-content:center; align-items:center; height:160px; padding:16px; background:var(--muted); border-radius:6px",
        items: [
          [
            "box",
            "width:120px; height:70px; background:var(--surface); border:{bw}px solid var(--brand); border-radius:{radius}px; box-shadow:{x}px {y}px {blur}px {spread}px rgba(0,0,0,0.35)",
          ],
        ],
        controls: [
          { key: "bw", label: "border width", min: 0, max: 12, step: 1, value: 3, unit: "px" },
          { key: "radius", label: "border-radius", min: 0, max: 60, step: 2, value: 8, unit: "px" },
          { key: "x", label: "shadow x", min: -20, max: 20, step: 1, value: 4, unit: "px" },
          { key: "y", label: "shadow y", min: -20, max: 20, step: 1, value: 4, unit: "px" },
          { key: "blur", label: "blur", min: 0, max: 40, step: 1, value: 12, unit: "px" },
          { key: "spread", label: "spread", min: -10, max: 20, step: 1, value: 0, unit: "px" },
        ],
        code: ".box {\n  border: {bw}px solid green;\n  border-radius: {radius}px;\n  box-shadow: {x}px {y}px {blur}px {spread}px rgba(0, 0, 0, 0.35);\n}",
      },
    },

    { heading: "When to use borders and shadows" },
    { list: [
        "To separate a card or a field from the background.",
        "To draw a divider line on one side, with `border-bottom`.",
        "To make something look raised, such as a menu above the page.",
        "To make circles and pill shapes with `border-radius`.",
    ] },

    { heading: "Examples" },
    "A line on one side only works as a divider under a heading.",
    { code: "h2 {\n  border-bottom: 3px solid #2f6b4f;\n  padding-bottom: 8px;\n}" },
    "A square with a radius of 50% becomes a circle.",
    { code: ".avatar {\n  width: 64px;\n  height: 64px;\n  border-radius: 50%;\n  background: #2f6b4f;\n}" },
    "Two shadows are separated by a comma: a small sharp one and a wide soft one. The card looks slightly raised.",
    { code: ".card {\n  box-shadow:\n    0 1px 2px rgb(0 0 0 / 0.1),\n    0 8px 24px rgb(0 0 0 / 0.12);\n}" },

    { heading: "Properties and values" },
    { table: [
        ["Property", "What it does", "Example value"],
        ["`border`", "All four sides at once", "`1px solid gray`"],
        ["`border-style`", "The kind of line", "`solid`, `dashed`, `dotted`, `double`, `none`"],
        ["`border-top`, `border-left`", "One side. Also `right` and `bottom`", "`4px solid navy`"],
        ["`border-radius`", "Rounds the corners", "`8px`, `50%`, `999px`"],
        ["`box-shadow`", "Shadow around the box", "`0 4px 12px gray`"],
        ["`inset`", "A word in `box-shadow` that puts the shadow inside", "`inset 0 2px 4px gray`"],
        ["`outline`", "A line outside the border that takes no space", "`2px solid navy`"],
        ["`outline-offset`", "Gap between the outline and the border", "`2px`"],
    ] },

    { heading: "Common mistakes" },
    { list: [
        "Leaving out the style. `border: 2px red;` shows nothing.",
        "Putting commas between the parts of one shadow. Commas separate different shadows.",
        "Using a very dark shadow. A shadow with some transparency looks more natural.",
        "Forgetting that a border adds to the size of the box, unless you use `box-sizing: border-box`. A shadow adds nothing.",
    ] },
    { heading: "Practice" },
    { list: [
        "Draw a 2px solid red border using three separate properties, then again with the shorthand.",
        "Round the corners of a box with `border-radius`, then try a value of `50%`.",
    ] },
    { note: "A radius of `999px` gives a button fully round ends, whatever its height." },
  ],
  code: `<style>
  .card {
    border: 2px solid #2f6b4f;
    border-radius: 12px;
    box-shadow: 0 4px 12px rgb(0 0 0 / 0.15);
    padding: 16px;
    margin-bottom: 12px;
  }
  .dashed { border: 2px dashed gray; padding: 16px; }
</style>

<div class="card">A rounded card</div>
<div class="dashed">A dashed box</div>`,
  quiz: [
    ask("What rounds the corners?", ["`border-radius`", "`border-style`"], 0, "A bigger radius gives a rounder corner."),
    ask("Which value makes a dotted line of dashes?", ["`solid`", "`dashed`"], 1, "`border-style` can be `solid`, `dashed`, `dotted` and more."),
    ask("What does the second value in `box-shadow: 0 4px 8px gray` do?", ["Makes the shadow blurry", "Moves the shadow down", "Moves the shadow right"], 1, "The order is sideways, down, blur and colour."),
    ask("Which line takes no space in the layout?", ["`border`", "`padding`", "`outline`"], 2, "An outline is drawn outside the box without moving anything."),
  ],
};

export default lesson;
