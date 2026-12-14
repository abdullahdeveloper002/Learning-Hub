import { ask } from "@/content/ask";

const lesson = {
  id: "units",
  title: "Units",
  minutes: 9,
  body: [
    { definition: "A CSS unit says what a number measures, such as pixels, font sizes or parts of the screen." },
    "CSS sizes need a unit. Some are fixed, others depend on something else. The number `0` is the usual exception: a zero length needs no unit.",

    { heading: "Syntax" },
    { syntax: "property: numberunit;\n\nproperty: calc(value - value);" },
    { table: [
        ["Part", "What it means"],
        ["`number`", "How many, such as `16` or `1.5`"],
        ["`unit`", "What is counted, such as `px` or `rem`. No space before it"],
        ["`calc()`", "Does a sum, and can mix different units"],
    ] },

    { heading: "Why not only pixels?" },
    "A CSS pixel does not change with the size of the box around it or with the reader's font setting. A layout built only in `px` can be too wide on a phone and too small for someone who needs big text. Relative units depend on something else, so they adapt.",
    "The common relative units are `em`, `rem`, `%`, `vw` and `vh`. For text, `rem` follows the root element, while `em` follows the parent:",
    { bars: [["font-size: 2rem", 32], ["font-size: 2em", 40]], unit: "px", caption: "The text size when html uses 16px and the parent uses 20px." },
    "Pick a unit and a number. This box has `font-size: 20px`, so `1em` is 20px, but `1rem` is still the root size of 16px. `%` follows the width of the box around it, and `vw` follows the width of the window.",
    {
      live: {
        label: "A box whose width uses the unit you choose",
        parent: "font-size:16px; background:var(--surface); border-radius:6px; padding:6px",
        items: [["box", "width:{n}{unit}; height:40px; font-size:20px"]],
        controls: [
          { key: "n", label: "number", min: 1, max: 40, step: 1, value: 10, unit: "" },
          { key: "unit", label: "unit", options: ["px", "%", "rem", "em", "vw"], value: "rem" },
        ],
        code: ".box {\n  width: {n}{unit};\n  font-size: 20px;\n}",
      },
    },

    { heading: "Which unit to use" },
    { list: [
        "`rem` for text size and most spacing.",
        "`em` for spacing that should grow with the text of that element, such as button padding.",
        "`%` for widths that follow the parent.",
        "`vw`, `vh` and `dvh` for sizes that follow the window.",
        "`px` for thin details, such as borders and shadows.",
    ] },

    { heading: "Examples" },
    "The padding is in `em`, so the big button gets more padding than a normal one, without extra rules.",
    { code: "button {\n  padding: 0.5em 1em;\n}\n\n.big {\n  font-size: 1.5rem;\n}" },
    "This box is as wide as its parent, minus 40 pixels. Keep a space on both sides of `+` and `-` inside `calc()`.",
    { code: ".box {\n  width: calc(100% - 40px);\n}" },
    "This section is at least as tall as the visible window, so a short page still fills the screen.",
    { code: ".hero {\n  min-height: 100dvh;\n}" },

    { heading: "Unit reference" },
    { table: [
        ["Unit", "Depends on"],
        ["`px`", "Nothing, a fixed CSS pixel"],
        ["`rem`", "The font size of the `html` element"],
        ["`em`", "The element's font size. In `font-size` itself, the parent's"],
        ["`%`", "Usually the parent's size"],
        ["`vw` / `vh`", "1% of the window's width / height"],
        ["`dvh`", "Like `vh`, but follows phone toolbars as they show and hide"],
        ["`vmin` / `vmax`", "The smaller / larger of `vw` and `vh`"],
        ["`ch`", "The width of the `0` character in the current font"],
        ["`fr`", "A share of free space, in Grid only"],
        ["`s` / `ms`", "Time: seconds and milliseconds"],
        ["`deg`", "Angles, used for turning things"],
    ] },

    { heading: "Common mistakes" },
    { list: [
        "Writing `width: 200` with no unit. The browser ignores it.",
        "Writing `calc(100%-40px)`. Without spaces the sum is not valid.",
        "Using `height: 50%` when the parent has no set height. It then does nothing.",
        "Using `width: 100vw`. With a visible scrollbar it can be wider than the page and cause sideways scrolling.",
        "Nesting elements that use `em` for text. The sizes multiply at each level.",
    ] },
    { heading: "Practice" },
    { list: [
        "Build a navigation bar that adapts to the screen: use `rem` for text and spacing, and `%` or `vw` for widths.",
        "Set the text of a parent to `20px`, then compare `font-size: 2em` and `font-size: 2rem` on its child.",
        "Make a section that is `100vh` high and a box that is `50vw` wide, then resize the window.",
    ] },
    { note: "Use `rem` for text, so it grows when someone makes their font bigger." },
  ],
  code: `<style>
  div { background: #e8f1ec; margin-bottom: 8px; }
</style>

<div style="width: 200px">200px wide</div>
<div style="width: 50%">50% of the page</div>
<div style="font-size: 1.5rem">1.5rem text</div>
<div style="width: 30vw">30vw wide</div>`,
  quiz: [
    ask("What does `1rem` equal?", ["The base font size", "1 percent of the window"], 0, "Usually `16px` unless changed."),
    ask("50% width is half of...", ["the screen", "the parent"], 1, "Percentages look at the parent element."),
    ask("If an element has `font-size: 20px`, what is `2em` of padding?", ["2px", "32px", "40px"], 2, "`em` uses the element's own font size: 2 times 20px."),
    ask("Which unit is a share of the window's width?", ["`vw`", "`rem`", "`em`"], 0, "`50vw` is half of the window's width."),
  ],
};

export default lesson;
