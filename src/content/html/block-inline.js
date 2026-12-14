import { ask } from "@/content/ask";

const lesson = {
  id: "block-inline",
  title: "Block and inline",
  minutes: 6,
  body: [
    { definition: "A block element starts on a new line and normally takes the full width. An inline element stays inside the line and takes only the space its content needs." },
    "This is how browsers show elements by default. Paragraphs and headings are blocks. Links and `<strong>` are inline.",
    "`<div>` and `<span>` have no meaning of their own. `<div>` is a block that groups big pieces of a page. `<span>` is inline and marks a few words inside a line.",

    { heading: "Syntax" },
    { syntax: "<div>a block of content</div>\n<p>text with <span>some words</span> inside</p>" },
    {
      table: [
        ["Part", "What it means"],
        ["`<div>`", "A general block box"],
        ["`<span>`", "A general inline wrapper"],
        ["The content", "A `<div>` can hold blocks and text. A `<span>` should hold text and other inline elements"],
      ],
    },

    { layers: ["div: takes the full width", "p: a block inside it", "span: a few words"], caption: "A big box, a paragraph inside it and a few words inside that." },

    { heading: "When to use div and span" },
    {
      list: [
        "Use `<div>` to group elements so you can style or move them together.",
        "Use `<span>` to style or find a few words without breaking the line.",
        "First check whether an element with a meaning fits better, such as `<nav>` or `<em>`.",
      ],
    },

    { heading: "Examples" },
    "Two `<div>` elements stack on top of each other, but two `<span>` elements sit side by side.",
    {
      code: `<div>First box</div>
<div>Second box</div>

<span>First word</span>
<span>Second word</span>`,
    },
    "A `<span>` can colour one word inside a sentence.",
    { code: `<p>The light is <span style="color: green">green</span>.</p>` },
    "The CSS `display` property can change how an element behaves. `inline-block` stays in the line but accepts a width.",
    {
      code: `<span style="display: inline-block; width: 8rem; background: #e8f1ec">
  Wide label
</span>`,
    },

    "The three boxes below all have a width and a height of `70px` by `36px`. Change `display` and watch which ones obey. An inline box ignores `width` and `height`.",
    {
      live: {
        label: "Three boxes with the display value you choose",
        parent: "line-height:2; background:var(--surface); border-radius:6px; padding:6px",
        child: "display:{disp}; width:70px; height:36px; margin:2px",
        items: ["A", "B", "C"],
        controls: [{ key: "disp", label: "display", options: ["block", "inline-block", "inline"] }],
        code: "div {\n  display: {disp};\n  width: 70px;\n  height: 36px;\n}",
      },
    },

    { heading: "Block and inline elements" },
    {
      table: [
        ["Block", "Inline"],
        ["`<div>`", "`<span>`"],
        ["`<p>`", "`<a>`"],
        ["`<h1>`", "`<strong>`"],
        ["`<ul>`, `<ol>`, `<li>`", "`<em>`, `<code>`"],
        ["`<header>`, `<main>`, `<footer>`", "`<img>`, `<input>`, `<button>`"],
        ["`<table>`, `<form>`", "`<label>`, `<br>`"],
      ],
    },
    "`<img>`, `<input>` and `<button>` stay in the line, but unlike most inline elements they accept a width and a height.",

    { heading: "Common mistakes" },
    {
      list: [
        "Setting `width` or `height` on a `<span>`. It has no effect while the element is inline.",
        "Putting a `<div>` or a list inside a `<p>`. The browser ends the paragraph before it.",
        "Building a whole page from `<div>` elements when semantic elements fit.",
      ],
    },
    { note: "Block and inline describe the layout. CSS can change the layout, but it does not change what an element means." },
  ],
  code: `<div style="background:#e8f1ec; padding:8px">I am a div and fill the line.</div>
<p>A <span style="background:#ffe9a8">span</span> sits inside the text.</p>`,
  quiz: [
    ask("Which element is inline?", ["`<div>`", "`<span>`"], 1, "`span` stays in the line of text."),
    ask("A block element...", ["starts on a new line", "never has content"], 0, "Blocks stack on top of each other."),
    ask("What happens if you set a width on an inline `<span>`?", ["It gets that width", "Nothing changes", "It moves to a new line"], 1, "Width does not apply to ordinary inline elements."),
    ask("Which CSS value keeps an element in the line but lets you set its width?", ["`block`", "`inline`", "`inline-block`"], 2, "`inline-block` mixes both behaviours."),
  ],
};

export default lesson;
