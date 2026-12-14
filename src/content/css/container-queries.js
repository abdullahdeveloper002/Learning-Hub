import { ask } from "@/content/ask";

const lesson = {
  id: "container-queries",
  title: "Container queries",
  minutes: 8,
  body: [
    { definition: "A container query, written with `@container`, changes the style of an element by the width of its parent box, not by the width of the whole window." },
    "A media query asks, 'how wide is the window?' But a card can sit in a wide main column on one page and in a narrow sidebar on another, on the same window. A container query lets the card look at the room it was given, and choose its own layout.",
    {
      compare: [
        { title: "Media query", lines: ["Looks at the window.", "Every card changes at the same moment.", "A card in a sidebar does not know it is small."] },
        { title: "Container query", tone: "good", lines: ["Looks at the parent box.", "Each card changes by its own space.", "The same card works in any place."] },
      ],
      caption: "A container query makes a component that adapts to where it is put.",
    },

    { heading: "Syntax" },
    { syntax: ".parent {\n  container-type: inline-size;\n  container-name: name;\n}\n\n@container name (min-width: 400px) {\n  .child { property: value; }\n}" },
    { table: [
        ["Part", "What it means"],
        ["`container-type`", "Turns the parent into a container. `inline-size` watches its width"],
        ["`container-name`", "A name for it. Optional, but helpful with many containers"],
        ["`@container`", "Opens a rule that depends on the container's size"],
        ["`(min-width: 400px)`", "The condition, just like in a media query"],
    ] },
    "A container query styles the children of the container, never the container itself. So you always need a wrapper around the card.",
    {
      flow: [["Wrapper", "container-type: inline-size"], ["Card", "inside the wrapper"], ["Wrapper is 400px or wider", "card becomes a row"]],
      via: ["holds", "when"],
      caption: "The wrapper reports its width. The card inside reacts.",
    },

    { heading: "When to use container queries" },
    { list: [
        "For cards, widgets and menus used in many places.",
        "For a sidebar that can be wide or narrow.",
        "For a component library, where the parts must not know the page.",
        "Use media queries for the page layout, and container queries for the parts.",
    ] },

    { heading: "Examples" },
    "Make the wrapper a container. Then the card has two layouts: stacked by default, and in a row when there is room.",
    { code: ".card-wrap {\n  container-type: inline-size;\n}\n\n.card {\n  display: grid;\n  gap: 12px;\n}\n\n@container (min-width: 400px) {\n  .card {\n    grid-template-columns: 120px 1fr;\n  }\n}" },
    "Give the container a name when there are several, so the query asks the right one.",
    { code: ".sidebar { container: side / inline-size; }\n\n@container side (max-width: 200px) {\n  .menu a span { display: none; }\n}" },
    "Container units are a share of the container, like `vw` is a share of the window. `cqw` is one percent of its width.",
    { code: ".card h2 {\n  font-size: clamp(1rem, 5cqw, 2rem);\n}" },

    { heading: "Ways to use it" },
    { table: [
        ["Written", "Result"],
        ["`container-type: inline-size`", "Watch the width of the box"],
        ["`container: card / inline-size`", "Shorthand for a name and a type"],
        ["`@container (min-width: 30rem)`", "When the nearest container is at least that wide"],
        ["`@container card (max-width: 300px)`", "When the container named `card` is narrow"],
        ["`cqw`", "1% of the container's width"],
        ["`cqi`", "1% of the container's inline size"],
    ] },

    { heading: "Common mistakes" },
    { list: [
        "Forgetting `container-type`. Without it, `@container` never matches.",
        "Trying to style the container itself inside its own query. Style a child.",
        "Giving the container no width of its own. With `inline-size`, it does not grow to fit its children, so let it fill a column or give it a width.",
        "Using container queries for the page layout. Media queries are still a good fit there.",
    ] },
    { note: "Resize the two boxes below with the drag handle in the bottom right corner. Each card reacts to its own box." },
  ],
  code: `<style>
  body { font-family: system-ui, sans-serif; }
  .wrap { container-type: inline-size; resize: horizontal; overflow: auto; width: 460px; max-width: 100%; border: 1px dashed gray; padding: 8px; margin-bottom: 14px; }
  .card { display: grid; gap: 8px; padding: 12px; background: #eef6f1; border-radius: 8px; }
  .card div { background: #2f6b4f; color: white; border-radius: 6px; padding: 24px 8px; text-align: center; }

  @container (min-width: 380px) {
    .card { grid-template-columns: 110px 1fr; align-items: center; }
  }
</style>

<div class="wrap">
  <div class="card"><div>Image</div><p>Drag the corner of the dashed box. This card is in a row when its box is wide.</p></div>
</div>
<div class="wrap" style="width: 260px">
  <div class="card"><div>Image</div><p>Same card, narrow box, so it stays stacked.</p></div>
</div>`,
  quiz: [
    ask("What does a container query look at?", ["The window width", "The width of a parent container", "The screen size"], 1, "That is the main difference from a media query."),
    ask("What must you add before `@container` can work?", ["`container-type` on the parent", "`display: none`", "A `z-index`"], 0, "The parent must be marked as a container."),
    ask("Which element does a container query style?", ["The container itself", "The children inside it", "The whole page"], 1, "So a card needs a wrapper around it."),
    ask("What is `cqw`?", ["1% of the container's width", "1% of the window's width", "A colour"], 0, "It is like `vw`, but for the container."),
  ],
};

export default lesson;
