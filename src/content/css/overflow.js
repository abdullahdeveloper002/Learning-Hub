import { ask } from "@/content/ask";

const lesson = {
  id: "overflow",
  title: "Overflow",
  minutes: 6,
  body: [
    { definition: "The `overflow` property decides what happens when the content of a box is too big for the box." },
    "A box with no set height grows to fit its content. When you limit its size, the content may not fit. By default it spills out and can cover other things on the page. With `overflow` you can cut it off or let the reader scroll.",
    {
      compare: [
        { title: "visible", lines: ["The default.", "Extra content spills out of the box.", "It can cover what is below."] },
        { title: "hidden", lines: ["Extra content is cut off.", "Nobody can scroll to it.", "Good for rounded corners."] },
        { title: "auto", tone: "good", lines: ["A scrollbar appears only when needed.", "All the content stays reachable."] },
      ],
      caption: "What each value does with content that is too big for a box that has a limited size.",
    },

    { heading: "Syntax" },
    { syntax: "selector {\n  max-height: length;\n  overflow: value;\n  overflow-x: value;\n  overflow-y: value;\n}" },
    { table: [
        ["Part", "What it means"],
        ["`max-height`", "A size limit. Without a limit, a box usually just grows taller"],
        ["`overflow`", "Sets both directions at once"],
        ["`overflow-x`", "Left and right only"],
        ["`overflow-y`", "Up and down only"],
        ["`value`", "`visible`, `hidden`, `clip`, `scroll` or `auto`"],
    ] },

    { heading: "When to use overflow" },
    { list: [
        "To keep a long list or chat in a small area that scrolls.",
        "To let a wide table or code block scroll sideways on a phone.",
        "To trim a picture to the rounded corners of a card.",
        "To cut a long title to one line with three dots at the end.",
    ] },

    { heading: "Examples" },
    "The list can grow up to 200px high. After that, it scrolls.",
    { code: ".messages {\n  max-height: 200px;\n  overflow-y: auto;\n}" },
    "A wide table scrolls inside its own wrapper, so the rest of the page does not move sideways.",
    { code: ".table-wrap {\n  overflow-x: auto;\n}" },
    "These three lines work together. The title stays on one line and ends with `…` when it is too long.",
    { code: ".title {\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}" },

    "The box below is smaller than its text. Choose a value and change the height and the width to see where the extra text goes.",
    {
      live: {
        label: "A small box with too much text",
        parent: "overflow:{ov}; width:{w}px; max-width:100%; height:{h}px; margin-bottom:70px; padding:8px; border:2px solid var(--border-strong); background:var(--surface); color:var(--foreground)",
        items: [
          [
            "A box can hold more than it has room for. When the content is bigger than the box, overflow decides what you see: all of it, only the part that fits, or a scrollbar so you can reach the rest.",
            "display:block; border:none; background:transparent; color:inherit; font-family:inherit; font-size:inherit; min-height:0; padding:0; place-items:normal; text-align:inherit",
          ],
        ],
        controls: [
          { key: "ov", label: "overflow", options: ["visible", "hidden", "scroll", "auto"] },
          { key: "h", label: "height", min: 40, max: 140, step: 10, value: 70, unit: "px" },
          { key: "w", label: "width", min: 120, max: 400, step: 10, value: 240, unit: "px" },
        ],
        code: ".box {\n  width: {w}px;\n  height: {h}px;\n  overflow: {ov};\n}",
      },
    },

    { heading: "Values of overflow" },
    { table: [
        ["Value", "Extra content", "Scrollbar"],
        ["`visible`", "Spills out of the box (the default)", "None"],
        ["`hidden`", "Cut off. A script can still scroll it", "None"],
        ["`clip`", "Cut off. Nothing can scroll it", "None"],
        ["`scroll`", "Cut off, reached by scrolling", "Always, if the system shows scrollbars"],
        ["`auto`", "Cut off, reached by scrolling", "Only when needed"],
    ] },
    "Some browsers do not let the keyboard scroll a box unless it can take focus. Add `tabindex=\"0\"` to a scrolling box in the HTML, so keyboard users can reach it and use the arrow keys. On a touch screen, people scroll it with a finger.",

    { heading: "Common mistakes" },
    { list: [
        "Setting `overflow-y: auto` with no height limit. The box grows, so nothing ever scrolls.",
        "Using `scroll` when you mean `auto`. It can show an empty scrollbar.",
        "Using `overflow: hidden` to tidy a layout, and cutting off a dropdown menu or a focus outline.",
        "Using `text-overflow: ellipsis` alone. It also needs the text to be on one line and the overflow to be hidden.",
        "Having a very long word or web address that sticks out. Add `overflow-wrap: anywhere` so it can break.",
    ] },
    { note: "Avoid many small scrolling areas on one page. They are hard to use on a phone." },
  ],
  code: `<style>
  .box {
    width: 240px;
    height: 80px;
    padding: 8px;
    border: 2px solid #2f6b4f;
    overflow: auto;
  }
  .title { width: 240px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
</style>

<div class="box" tabindex="0">
  This box is only 80px high, but it holds more text than that.
  Scroll to read the rest. Then change auto to hidden or visible
  and press Run to see the difference.
</div>
<p class="title">This long title ends with three dots because it does not fit.</p>`,
  quiz: [
    ask("What is the default value of `overflow`?", ["`hidden`", "`visible`", "`auto`"], 1, "The content spills out unless you say otherwise."),
    ask("Which shows a scrollbar only when it is needed?", ["`scroll`", "`clip`", "`auto`"], 2, "`scroll` may show a scrollbar even when everything fits."),
    ask("What else does `text-overflow: ellipsis` need on a one-line title?", ["`white-space: nowrap` and `overflow: hidden`", "`display: none`", "`overflow: visible`"], 0, "The text must stay on one line and be cut off."),
    ask("How can keyboard users reach a scrolling box in every browser?", ["Give it a bigger `z-index`", "Add `tabindex=\"0\"` to it", "Use `overflow: clip`"], 1, "Then it can take focus, and the arrow keys can scroll it."),
  ],
};

export default lesson;
