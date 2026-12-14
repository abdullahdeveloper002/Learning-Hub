import { ask } from "@/content/ask";

const lesson = {
  id: "float",
  title: "Float",
  minutes: 7,
  body: [
    { definition: "The `float` property moves an element to the left or right side of its container, so that the text after it flows around it." },
    "Think of a picture in a newspaper, with the words running beside it and then under it. That is the job of `float`. Older websites also used it to build columns, but today Flexbox and Grid do that much better.",
    {
      compare: [
        { title: "Normal flow", lines: ["The picture takes a whole row.", "The text starts underneath it."] },
        { title: "float: left", tone: "good", lines: ["The picture moves to the left side.", "The text flows along its right side, then under it."] },
      ],
      caption: "A floated element leaves the normal flow, and the text wraps around it.",
    },

    { heading: "Syntax" },
    { syntax: "selector {\n  float: side;\n  margin: length;\n}\n\nlater-selector {\n  clear: side;\n}" },
    { table: [
        ["Part", "What it means"],
        ["`float`", "Which side the element moves to: `left` or `right`"],
        ["`margin`", "Space between the floated element and the text"],
        ["`clear`", "Makes a later element start below the floated one"],
        ["`side`", "For `clear` this can also be `both`"],
    ] },

    { heading: "When to use float" },
    { list: [
        "To wrap article text around a picture.",
        "To place a short quote or side note inside a long text.",
        "To make a large first letter that the lines flow around.",
        "To understand and repair older pages that use floats.",
    ] },
    "For rows, columns and page layout, use Flexbox or Grid instead.",

    { heading: "Examples" },
    "The picture sits on the left, and the text flows along its right side. The margin keeps the words from touching it.",
    { code: "article img {\n  float: left;\n  margin: 0 16px 8px 0;\n}" },
    "A heading with `clear: both` will not sit beside a float. It starts underneath.",
    { code: "h2 {\n  clear: both;\n}" },
    "A parent does not grow to hold a floated child. `display: flow-root` makes it wrap around the float.",
    { code: ".post {\n  display: flow-root;\n  border: 1px solid gray;\n}" },
    {
      compare: [
        { title: "Parent without flow-root", tone: "bad", lines: ["The parent ignores the floated picture.", "Its border wraps only the text.", "A tall picture sticks out below."] },
        { title: "display: flow-root", tone: "good", lines: ["The parent grows to hold the picture.", "The border wraps picture and text."] },
      ],
      caption: "`flow-root` makes a parent contain its floated children.",
    },

    "Move the box to the left or to the right, and make it bigger or smaller. The text wraps around it. With `none`, the box is a normal block again.",
    {
      live: {
        label: "A box floated beside a paragraph",
        parent: "color:var(--foreground); padding:8px; background:var(--surface); border-radius:6px; padding:6px",
        items: [
          ["box", "float:{float}; width:{size}px; height:{size}px; margin:0 10px 6px 10px"],
          [
            "Text flows around a floated box, like words around a picture in a magazine. Change the side or the size of the box and watch the lines move. When float is none, the box is a normal block and the text starts below it.",
            "display:block; border:none; background:transparent; color:inherit; font-family:inherit; font-size:inherit; min-height:0; padding:0; place-items:normal; text-align:inherit",
          ],
        ],
        controls: [
          { key: "float", label: "float", options: ["left", "right", "none"] },
          { key: "size", label: "box size", min: 40, max: 120, step: 10, value: 70, unit: "px" },
        ],
        code: ".box {\n  float: {float};\n  width: {size}px;\n  height: {size}px;\n}",
      },
    },

    { heading: "Properties and values" },
    { table: [
        ["Written", "Result"],
        ["`float: left`", "Moves left. Text flows on its right"],
        ["`float: right`", "Moves right. Text flows on its left"],
        ["`float: inline-start`", "The side where a line of text starts"],
        ["`float: none`", "No float (the default)"],
        ["`clear: left`", "Starts below earlier left floats"],
        ["`clear: right`", "Starts below earlier right floats"],
        ["`clear: both`", "Starts below floats on both sides"],
        ["`display: flow-root`", "The box holds its floated children inside"],
    ] },

    { heading: "Common mistakes" },
    { list: [
        "Putting the floated element after the text in the HTML. Only what comes after it can flow around it.",
        "Seeing the parent's border or background end too early. Add `display: flow-root` to the parent.",
        "Forgetting `clear`, so a footer or the next section moves up beside the float.",
        "Floating a Flexbox or Grid item. `float` has no effect there.",
        "Keeping a wide float on a small screen, which leaves a very thin column of text.",
    ] },
    { heading: "Practice" },
    { list: [
        "Build a layout of your choice with `float`, for example a picture beside text, or a sidebar beside content.",
        "Add a footer and use `clear: both` so that it stays below the floated boxes.",
        "Keep this layout. In the Flexbox lesson you will build it again.",
    ] },
    { note: "On narrow screens, turn the float off inside a media query with `float: none`, so the picture gets its own line." },
  ],
  code: `<style>
  .photo {
    float: left;
    width: 90px;
    height: 90px;
    margin: 0 12px 4px 0;
    border-radius: 8px;
    background: #2f6b4f;
  }
  .card { display: flow-root; border: 2px solid #ccd5cf; padding: 12px; }
</style>

<div class="card">
  <div class="photo"></div>
  This text flows around the green square, which stands for a picture.
  Remove the flow-root line and watch the border.
</div>`,
  quiz: [
    ask("What is `float` best used for today?", ["Building the whole page layout", "Wrapping text around a picture", "Centring a box"], 1, "Use Flexbox or Grid for layout."),
    ask("Which makes an element start below floats on both sides?", ["`float: none`", "`display: block`", "`clear: both`"], 2, "`clear` pushes the element under earlier floats."),
    ask("A parent's border does not go around its floated child. What helps?", ["`display: flow-root` on the parent", "`float: none` on the parent", "A higher `z-index`"], 0, "`flow-root` makes the parent contain its floats."),
    ask("Which element can flow around a float?", ["Only content before it in the HTML", "Content after it in the HTML", "Any element on the page"], 1, "A float affects what follows it."),
  ],
};

export default lesson;
