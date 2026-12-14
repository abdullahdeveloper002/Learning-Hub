import { ask } from "@/content/ask";

const lesson = {
  id: "display",
  title: "Display",
  minutes: 9,
  body: [
    { definition: "The `display` property decides how an element's box takes up space and how the elements inside it are laid out." },
    "Every element already has a default. `div`, `p` and headings are `block`. `span`, `a` and `strong` are `inline`. You can change this with `display`.",

    { heading: "Syntax" },
    { syntax: "selector {\n  display: value;\n}" },
    { table: [
        ["Part", "What it means"],
        ["`selector`", "The element you want to change"],
        ["`display`", "The property for how the box behaves"],
        ["`value`", "A word such as `block`, `inline`, `none` or `flex`"],
    ] },

    { heading: "When to change display" },
    { list: [
        "To put list items or links next to each other.",
        "To make a link or label accept a width and vertical padding.",
        "To hide something and show it later.",
        "To start a Flexbox or Grid layout.",
    ] },

    { heading: "Examples" },
    "A `block` link takes the full width, so you can click anywhere on the line.",
    { code: ".menu a {\n  display: block;\n  padding: 8px 12px;\n}" },
    "List items normally sit under each other. As `inline-block` they sit side by side and still accept padding.",
    { code: "li {\n  display: inline-block;\n  padding: 6px 12px;\n}" },
    "This panel is hidden until it also has the class `open`.",
    { code: ".panel { display: none; }\n.panel.open { display: block; }" },

    { heading: "Common values" },
    { table: [
        ["Value", "Behaviour"],
        ["`block`", "Starts on a new line and fills the width"],
        ["`inline`", "Stays in the line of text. `width` and `height` are ignored, except on elements such as images"],
        ["`inline-block`", "Stays in the line, but accepts width and height"],
        ["`none`", "Removed from the page"],
        ["`flex`", "Lays out its children in a row or column"],
        ["`grid`", "Lays out its children in rows and columns"],
        ["`inline-flex`, `inline-grid`", "The same, but the box itself stays in the line"],
        ["`contents`", "The box disappears, and its children act in its place"],
    ] },

    { heading: "Block, inline and inline-block" },
    "A `block` element starts on a new line, takes the full width that is free, and the next element starts below it.",
    "An `inline` element takes only the space its content needs, with no line break before or after. `width` and `height` do nothing on it (pictures are an exception). Left and right `padding` and `margin` work, but top and bottom `margin` do not, and top and bottom `padding` does not push other lines away.",
    "An `inline-block` element sits in the line like an inline one, but accepts `width`, `height`, `margin` and `padding` on every side.",
    { heading: "Ways to hide something" },
    { table: [
        ["Written", "Keeps its space", "Can be clicked"],
        ["`display: none`", "No", "No"],
        ["`visibility: hidden`", "Yes", "No"],
        ["`opacity: 0`", "Yes", "Yes"],
    ] },
    "Screen readers also skip elements hidden with `display: none` or `visibility: hidden`.",

    "`display: none` takes the element out of the layout, so the others close the gap. `visibility: hidden` only makes it invisible, and its place stays empty.",
    { cells: ["A", "", "C"], under: ["", "B", ""], caption: "visibility: hidden on B: the box is not seen, but its space is kept." },
    { cells: ["A", "C"], under: ["", ""], caption: "display: none on B: no space is kept, so C moves next to A." },
    "Now watch the two ways, one after the other.",
    {
      steps: {
        indexes: false,
        frames: [
          { cells: ["A", "B", "C"], note: "Three boxes in a row." },
          { cells: ["A", "B (hidden)", "C"], mark: ["B (hidden)"], note: "visibility: hidden. B cannot be seen, but its space stays. C does not move." },
          { cells: ["A", "B", "C"], note: "Back to normal." },
          { cells: ["A", "C"], mark: ["C"], note: "display: none. B is removed completely and its space is gone. C moves next to A." },
        ],
      },
    },
    { heading: "Common mistakes" },
    { list: [
        "Setting `width` or `height` on an inline element and seeing no change.",
        "Using `opacity: 0` to remove something. It is still there and can still be clicked.",
        "Being surprised by a small gap between `inline-block` elements. It comes from the spaces in your HTML.",
        "Putting `display: flex` on the item you want to move. It affects the children of that element.",
    ] },
    { heading: "Practice" },
    { list: [
        "Build this layout: a black navigation bar across the top, with a red `div` on the left and a green `div` on the right below it. Use `inline-block` with a width such as 45% for each.",
        "Make three `div` boxes. Hide the middle one with `display: none`, then with `visibility: hidden`, and compare.",
        "Give a `span` a width of 200px. Then add `display: inline-block` and see what changes.",
    ] },
    { note: "If you only need space between items in a row, `display: flex` with `gap` is usually easier than `inline-block`." },
  ],
  code: `<style>
  span { background: #e8f1ec; width: 120px; margin: 4px; }
  .ib { display: inline-block; }
</style>

<span>inline ignores width</span>
<span class="ib">inline-block</span>
<p style="display: none">You cannot see me.</p>`,
  quiz: [
    ask("What does `display: none` do?", ["Removes the element from the layout", "Makes it see-through but keeps its space"], 0, "`visibility: hidden` keeps the space; `display: none` does not."),
    ask("Which accepts a width and stays in the line?", ["`inline`", "`inline-block`"], 1, "It mixes both behaviours."),
    ask("Which display value does a `div` have by default?", ["`inline`", "`block`", "`flex`"], 1, "A `div` starts on a new line and fills the width."),
    ask("Which hides an element but keeps its space?", ["`display: none`", "`display: inline`", "`visibility: hidden`"], 2, "The element is invisible, but the gap stays."),
  ],
};

export default lesson;
