import { ask } from "@/content/ask";

const lesson = {
  id: "modern-sizing",
  title: "Sizing with functions",
  minutes: 8,
  body: [
    { definition: "CSS math functions, such as `calc()`, `min()`, `max()` and `clamp()`, work out a size from other sizes, so one rule can fit many screens." },
    "Instead of writing one size for phones and another for desktops, you can ask CSS to pick a size for you. The browser does the sum again every time the window changes. Logical properties then make your spacing work in languages that read right to left.",
    {
      chart: { x: ["320px", "480px", "640px", "800px", "1000px", "1200px"], series: [["clamp()", [16,16, 16, 20, 25, 30]]], xLabel: "Window width", yLabel: "Font size in px" },
      caption: "The size follows the window, but it never goes under 16px or over 32px.",
    },

    { heading: "Syntax" },
    { syntax: "property: calc(a + b);\nproperty: min(a, b);\nproperty: max(a, b);\nproperty: clamp(smallest, preferred, largest);" },
    { table: [
        ["Function", "What it does"],
        ["`calc()`", "Does a sum. You can mix units, such as `100% - 40px`"],
        ["`min(a, b)`", "Takes the smaller value"],
        ["`max(a, b)`", "Takes the larger value"],
        ["`clamp(a, b, c)`", "Uses `b`, but never less than `a` or more than `c`"],
    ] },

    { heading: "When to use them" },
    { list: [
        "`calc()` when you need to mix units, such as full width minus a fixed gap.",
        "`min()` to say 'as wide as the window, but no wider than 600px'.",
        "`max()` to say 'at least 44px tall'.",
        "`clamp()` for text and spacing that grow with the screen, inside safe limits.",
    ] },

    "`clamp()` keeps a value between a smallest and a largest size. Here the middle value stands for a size that would change with the window, such as `4vw`. Slide it and see that the text never goes outside the two limits.",
    {
      live: {
        label: "Text whose size is kept between a smallest and a largest value",
        parent: "padding:12px; background:var(--surface); border-radius:6px; padding:6px",
        items: [
          [
            "Hello",
            "font-size:clamp({min}px, {pref}px, {max}px); font-weight:600; border:none; background:transparent; color:var(--foreground); font-family:inherit; min-height:0; padding:0",
          ],
        ],
        controls: [
          { key: "min", label: "smallest", min: 12, max: 32, step: 2, value: 16, unit: "px" },
          { key: "pref", label: "preferred", min: 8, max: 60, step: 2, value: 40, unit: "px" },
          { key: "max", label: "largest", min: 20, max: 64, step: 2, value: 32, unit: "px" },
        ],
        code: "h1 {\n  font-size: clamp({min}px, {pref}px, {max}px);\n}",
      },
    },

    { heading: "Examples" },
    "`calc()` can mix units. Remember to put spaces around `+` and `-`.",
    { code: ".sidebar {\n  width: calc(100% - 280px);\n  height: calc(100vh - 64px);\n}" },
    "`min()` makes a box that shrinks on small screens, and stops growing at 600px. It replaces `width` and `max-width` together.",
    { code: ".container {\n  width: min(100% - 32px, 600px);\n  margin-inline: auto;\n}" },
    "`max()` sets a floor. This button is never smaller than a finger.",
    { code: "button {\n  min-height: max(44px, 3rem);\n}" },
    "`clamp()` is best for fluid text. The middle number moves with the window, and the outer two keep it safe.",
    { code: "h1 {\n  font-size: clamp(1.75rem, 1rem + 3vw, 3rem);\n}\n\nsection {\n  padding-block: clamp(1rem, 4vw, 4rem);\n}" },

    { heading: "Logical properties" },
    "In English, text goes from left to right, and top to bottom. Arabic and Hebrew go from right to left. Logical properties use the direction of the text, not the screen, so a layout flips by itself.",
    {
      compare: [
        { title: "Physical (screen sides)", lines: ["`margin-left`", "`padding-right`", "`width`", "`height`", "Always the left or right of the screen."] },
        { title: "Logical (text direction)", tone: "good", lines: ["`margin-inline-start`", "`padding-inline-end`", "`inline-size`", "`block-size`", "Follow the way the text runs."] },
      ],
      caption: "In a right-to-left language, margin-inline-start is on the right. margin-left would stay on the left.",
    },
    { table: [
        ["Physical", "Logical"],
        ["`margin-left`", "`margin-inline-start`"],
        ["`margin-right`", "`margin-inline-end`"],
        ["`margin-top`, `margin-bottom`", "`margin-block`"],
        ["`padding: 0 16px`", "`padding-inline: 16px`"],
        ["`width`", "`inline-size`"],
        ["`height`", "`block-size`"],
        ["`left: 0`", "`inset-inline-start: 0`"],
        ["`text-align: left`", "`text-align: start`"],
    ] },
    "`margin-inline: auto` centres a box, and `inset: 0` means top, right, bottom and left are all `0`.",

    { heading: "Common mistakes" },
    { list: [
        "Writing `calc(100%-40px)`. The spaces around `-` are needed.",
        "Using only `vw` for text. The text then cannot be zoomed. Add a `rem` part, as in `1rem + 3vw`.",
        "Putting the largest value first in `clamp()`. The order is smallest, preferred, largest.",
        "Using a unit-less number in `calc()` for a length, such as `calc(10 + 5px)`.",
    ] },
    { note: "Zoom the page in your browser. Text that uses `rem` inside `clamp()` grows. Text that uses only `vw` does not." },
  ],
  code: `<style>
  body { font-family: system-ui, sans-serif; margin: 0; padding: 16px; }
  .container {
    width: min(100% - 32px, 480px);
    margin-inline: auto;
    padding-block: clamp(8px, 3vw, 32px);
    background: #eef6f1;
    border-radius: 10px;
  }
  h1 { font-size: clamp(1.25rem, 0.8rem + 3vw, 2.5rem); margin: 0; padding-inline: 16px; }
  p { padding-inline: 16px; margin-inline-start: 0; }
</style>

<div class="container">
  <h1>Fluid heading</h1>
  <p>Drag the width of the preview. The box and the heading change size, within limits.</p>
</div>`,
  quiz: [
    ask("What does `clamp(1rem, 3vw, 2rem)` do?", ["Uses `3vw`, but never under `1rem` or over `2rem`", "Always uses `2rem`", "Adds the three values"], 0, "The first is the floor, the last is the ceiling."),
    ask("Which one replaces `width` and `max-width` together?", ["`min(100%, 600px)`", "`max(100%, 600px)`", "`calc(100% / 600px)`"], 0, "`min()` takes the smaller one, so the box never passes 600px."),
    ask("Why write `calc(100% - 40px)` with spaces?", ["Spaces around `-` are required", "It is faster", "It is only for looks"], 0, "Without the spaces, the browser reads it as an error."),
    ask("What is `margin-inline-start` in a right-to-left language?", ["The right margin", "The left margin", "The top margin"], 0, "Logical properties follow the way the text runs."),
  ],
};

export default lesson;
