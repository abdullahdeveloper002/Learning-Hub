import { ask } from "@/content/ask";

const lesson = {
  id: "sizing",
  title: "Width, height and overflow",
  minutes: 7,
  body: [
    { definition: "Sizing sets how wide and tall a box is, and overflow decides what happens to content that does not fit." },
    "`width` and `height` set a box's size. `max-width` and `min-height` set limits that adapt better.",
    {
      compare: [
        { title: "width: 600px", tone: "bad", lines: ["Always exactly 600px wide.", "On a 400px phone it sticks out.", "The page scrolls sideways."] },
        { title: "max-width: 600px", tone: "good", lines: ["Up to 600px wide on a big screen.", "On a 400px phone it shrinks to fit.", "No sideways scrolling."] },
      ],
      caption: "A limit adapts to the screen. A fixed size does not.",
    },
    "When content does not fit, `overflow` decides what happens: `visible`, `hidden` or `auto` (adds a scrollbar).",

    "Try it. The box wants to be a share of the width, but `min-width` and `max-width` keep it inside limits. If the two limits disagree, `min-width` wins.",
    {
      live: {
        label: "A box with a width and two limits",
        parent: "background:var(--surface); border-radius:6px; padding:6px",
        items: [["box", "width:{w}%; min-width:{minw}px; max-width:{maxw}px; height:48px"]],
        controls: [
          { key: "w", label: "width", min: 10, max: 100, step: 5, value: 80, unit: "%" },
          { key: "minw", label: "min-width", min: 0, max: 300, step: 10, value: 120, unit: "px" },
          { key: "maxw", label: "max-width", min: 100, max: 600, step: 10, value: 320, unit: "px" },
        ],
        code: ".box {\n  width: {w}%;\n  min-width: {minw}px;\n  max-width: {maxw}px;\n}",
      },
    },

    { heading: "Syntax" },
    { syntax: "selector {\n  width: size;\n  max-width: size;\n  min-height: size;\n  overflow: value;\n}" },
    { table: [
        ["Part", "What it means"],
        ["`width`", "The wanted width"],
        ["`max-width`", "The box may be narrower than this, never wider"],
        ["`min-height`", "The box may be taller than this, never shorter"],
        ["`overflow`", "What to do with content that is too big"],
    ] },

    { heading: "When to use each" },
    { list: [
        "`max-width` for page columns and pictures, so they still fit small screens.",
        "`min-height` for sections that should look tall but can grow with more text.",
        "`height` only when the size really must be fixed.",
        "`overflow: auto` for long tables, code blocks or chat lists that should scroll.",
    ] },

    { heading: "Examples" },
    "The column is never wider than 600px, and it shrinks on a phone. `margin` keeps it in the middle.",
    { code: ".page {\n  max-width: 600px;\n  margin: 0 auto;\n}" },
    "These two lines stop a big picture from sticking out of its parent, and keep its shape.",
    { code: "img {\n  max-width: 100%;\n  height: auto;\n}" },
    "A long line stays on one line, and its end is replaced by three dots. All three declarations are needed.",
    { code: ".title {\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}" },

    "`min-height` is used when the content is shorter than that height. When there is more content, the box grows. `min-width`, `max-width` and `max-height` are limits in the same way.",
    { code: ".card {\n  min-height: 200px;\n}" },
    { heading: "Properties and values" },
    { table: [
        ["Property", "Common values", "What it does"],
        ["`width`, `height`", "`auto`, `300px`, `50%`", "Sets the size. The default is `auto`"],
        ["`max-width`, `max-height`", "`none`, `600px`, `100%`", "Upper limit"],
        ["`min-width`, `min-height`", "`auto`, `200px`, `100dvh`", "Lower limit. The default is `auto`"],
        ["`aspect-ratio`", "`16 / 9`, `1`", "Keeps a shape, such as a video frame"],
        ["`overflow`", "`visible`", "Content spills out. This is the default"],
        ["`overflow`", "`hidden`", "Extra content is cut off"],
        ["`overflow`", "`auto`", "Scrollbar only when needed"],
        ["`overflow`", "`scroll`", "Always a scroll box, even if all content fits"],
        ["`overflow-x`, `overflow-y`", "`auto`, `hidden`", "Controls one direction only"],
    ] },

    { heading: "Common mistakes" },
    { list: [
        "Giving a text box a fixed `height`. With more text or bigger fonts, the text spills out.",
        "Using a large fixed `width`, which makes phones scroll sideways.",
        "Using `overflow: hidden` to hide a layout problem. It can also hide content people need.",
        "Setting `width` on an inline element such as `span`. It has no effect.",
    ] },
    { note: "`box-sizing: border-box` makes width include padding and border." },
  ],
  code: `<style>
  * { box-sizing: border-box; }
  .box { width: 100%; max-width: 260px; height: 70px; border: 2px solid #2f6b4f; padding: 8px; overflow: auto; }
</style>

<div class="box">This box has a fixed height. Add more text here and it will scroll instead of growing. More and more words until it overflows.</div>`,
  quiz: [
    ask("Which `overflow` value adds a scrollbar when needed?", ["`auto`", "`visible`"], 0, "`visible` lets content spill out."),
    ask("Why use `max-width`?", ["The box can still shrink", "It makes it taller"], 0, "It caps the size without forcing it."),
    ask("What is the default value of `overflow`?", ["`hidden`", "`visible`", "`auto`"], 1, "By default, extra content spills out of the box."),
    ask("A box has `width: 100%` and `max-width: 300px` in a wide parent. How wide is it?", ["As wide as the parent", "`100px`", "`300px`"], 2, "The maximum limits the width."),
  ],
};

export default lesson;
