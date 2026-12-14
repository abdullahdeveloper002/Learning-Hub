import { ask } from "@/content/ask";

const lesson = {
  id: "opacity",
  title: "Opacity",
  minutes: 6,
  body: [
    { definition: "The `opacity` property sets how see-through a whole element is, from `0` (invisible) to `1` (solid)." },
    "`opacity` fades everything in the element together: the background, the text, the border and all its children. If you only want a see-through background, put the transparency in the colour instead.",
    {
      compare: [
        { title: "opacity: 0.5 on the box", lines: ["The background fades.", "The text fades too.", "Every child fades with it."] },
        { title: "rgb(0 0 0 / 0.5) as the background", tone: "good", lines: ["Only the background is see-through.", "The text stays fully solid.", "Children are not changed."] },
      ],
      caption: "Use `opacity` to fade a whole element. Use an alpha colour to fade only its background.",
    },

    "Move the slider. Both boxes use the same number, but `opacity` fades the text with the box, while the alpha colour fades only the background.",
    {
      live: {
        label: "A faded box and a box with a see-through background",
        parent: "display:flex; gap:12px; justify-content:center; padding:16px; border-radius:6px; background:repeating-linear-gradient(45deg, var(--muted) 0 10px, var(--border) 10px 20px)",
        items: [
          [
            "opacity",
            "width:120px; height:64px; opacity:{o}; background:#2f6b4f; color:#fff; border-color:#2f6b4f",
          ],
          [
            "alpha colour",
            "width:120px; height:64px; background:rgb(47 107 79 / {o}); color:#fff; border-color:#2f6b4f",
          ],
        ],
        controls: [{ key: "o", label: "number", min: 0, max: 1, step: 0.05, value: 0.5, unit: "" }],
        code: ".fade  { opacity: {o}; }\n.alpha { background: rgb(47 107 79 / {o}); }",
      },
    },

    { heading: "Syntax" },
    { syntax: "selector {\n  opacity: number;\n}\n\nselector {\n  background-color: rgb(red green blue / alpha);\n}" },
    { table: [
        ["Part", "What it means"],
        ["`number`", "From `0` to `1`. You can also write `0%` to `100%`"],
        ["`red green blue`", "The three parts of a colour, each from 0 to 255"],
        ["`alpha`", "How solid that one colour is, from `0` to `1`"],
    ] },

    { heading: "When to use opacity" },
    { list: [
        "To fade something in or out with a transition.",
        "To make a disabled control look switched off.",
        "To give a picture a small change when the mouse is over it.",
        "To darken the page behind a pop-up box (use a see-through colour for this).",
    ] },

    { heading: "Examples" },
    "The picture is a little faded, and becomes solid on hover or when its link gets keyboard focus.",
    { code: ".gallery img {\n  opacity: 0.8;\n  transition: opacity 0.2s;\n}\n.gallery a:hover img,\n.gallery a:focus-visible img {\n  opacity: 1;\n}" },
    "Only the black background is see-through. White text on it stays fully solid.",
    { code: ".caption {\n  background: rgb(0 0 0 / 0.7);\n  color: white;\n}" },
    "A disabled button looks faded. The `disabled` attribute in the HTML is what really switches it off.",
    { code: "button:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}" },

    { heading: "Ways to make something see-through" },
    { table: [
        ["Written", "What fades"],
        ["`opacity: 0.5`", "The element and everything inside it"],
        ["`rgb(0 0 0 / 0.5)`", "Only the place where that colour is used"],
        ["`#00000080`", "The same idea. The last two characters are the alpha"],
        ["`transparent`", "A colour that cannot be seen at all"],
    ] },
    "An element with `opacity: 0` is invisible but still there. It keeps its space, can be clicked or tapped, can get keyboard focus, and is still read by screen readers. To really hide it, use `visibility: hidden` or `display: none`.",

    { heading: "Common mistakes" },
    { list: [
        "Using `opacity` for a see-through background, and fading the text as well.",
        "Setting `opacity: 1` on a child to undo the parent. The child cannot be more solid than its parent.",
        "Hiding a menu with only `opacity: 0`. People can still click it or reach it with the Tab key.",
        "Making text so faded that it is hard to read.",
        "Being surprised that `z-index` order changes. An `opacity` below 1 creates a new stacking context.",
    ] },
    { note: "`opacity` is one of the smoothest properties to animate, so it is a good choice for fading." },
  ],
  code: `<style>
  .row { display: flex; gap: 12px; padding: 12px; background: #2f6b4f; }
  .row div { flex: 1; padding: 12px; font-weight: 600; }
  .faded { background: white; opacity: 0.4; }
  .glass { background: rgb(255 255 255 / 0.4); }
  button { margin-top: 12px; opacity: 0.5; }
  button:hover, button:focus-visible { opacity: 1; }
</style>

<div class="row">
  <div class="faded">opacity: the text fades</div>
  <div class="glass">alpha: the text stays</div>
</div>
<button type="button">Point at me or Tab to me</button>`,
  quiz: [
    ask("What does `opacity: 0.5` fade?", ["Only the background", "The whole element and its children", "Only the text"], 1, "It applies to everything inside the element."),
    ask("How do you make only the background see-through?", ["Use a colour with alpha, such as `rgb(0 0 0 / 0.5)`", "Set `opacity: 1` on the text", "Use `visibility: hidden`"], 0, "Alpha affects just that colour."),
    ask("What is still true for an element with `opacity: 0`?", ["It takes no space", "Screen readers skip it", "It can still be clicked"], 2, "It is invisible, but it is still on the page."),
    ask("A parent has `opacity: 0.5` and its child has `opacity: 1`. How does the child look?", ["Fully solid", "Invisible", "Half see-through"], 2, "The parent's opacity applies to the child too."),
  ],
};

export default lesson;
