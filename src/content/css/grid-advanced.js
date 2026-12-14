import { ask } from "@/content/ask";

const lesson = {
  id: "grid-advanced",
  title: "Advanced Grid",
  minutes: 9,
  body: [
    { definition: "Advanced Grid is a set of extra tools on top of the basics: columns that fit themselves, named lines, filling gaps, and subgrid, where a child shares the lines of its parent." },
    "You already know rows, columns and `grid-template-areas`. These tools solve the harder jobs, such as a gallery with no media queries, or cards whose titles and buttons line up with their neighbours.",
    {
      compare: [
        { title: "auto-fill", lines: ["Makes as many columns as fit.", "Empty columns stay, even with no items.", "Three items in a wide box leave a blank on the right."] },
        { title: "auto-fit", tone: "good", lines: ["Makes as many columns as fit.", "Empty columns shrink to nothing.", "Three items stretch to fill the whole row."] },
      ],
      caption: "The only difference: what happens to the columns that have no item.",
    },

    { heading: "Syntax" },
    { syntax: ".grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(min, 1fr));\n  grid-template-columns: [name-start] size [name-end];\n  grid-auto-flow: dense;\n  grid-template-rows: subgrid;\n}" },
    { table: [
        ["Part", "What it means"],
        ["`repeat(auto-fit, ...)`", "As many columns as fit"],
        ["`minmax(150px, 1fr)`", "Never narrower than 150px, and shares the spare room"],
        ["`[name]`", "A name for a grid line, written between sizes"],
        ["`grid-auto-flow: dense`", "Fills holes with later, smaller items"],
        ["`subgrid`", "Use the rows or columns of the parent grid"],
    ] },

    { heading: "A grid with no media queries" },
    "This one line makes a gallery. Each column is at least 150px. When the box is too narrow for another one, the columns wrap, and the items grow to fill the row.",
    { code: ".gallery {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));\n  gap: 12px;\n}" },
    "Use `min(150px, 100%)` in `minmax()` so that a column can never be wider than a very small box.",
    { code: ".gallery {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(min(150px, 100%), 1fr));\n  gap: 12px;\n}" },

    "Here are three boxes in a wide box. With `auto-fit`, the empty columns shrink to nothing and the boxes grow to fill the row. With `auto-fill`, the empty columns stay, so the boxes keep their size.",
    {
      live: {
        label: "Three boxes in a grid made with auto-fit or auto-fill",
        parent: "display:grid; grid-template-columns:repeat({mode}, minmax({min}px, 1fr)); gap:8px; background:var(--surface); border-radius:6px; padding:6px",
        items: ["1", "2", "3"],
        controls: [
          { key: "mode", label: "repeat(...)", options: ["auto-fit", "auto-fill"] },
          { key: "min", label: "smallest width", min: 60, max: 200, step: 10, value: 100, unit: "px" },
        ],
        code: ".grid {\n  display: grid;\n  grid-template-columns: repeat({mode}, minmax({min}px, 1fr));\n  gap: 8px;\n}",
      },
    },

    { heading: "Named lines" },
    "Lines can have names, just as areas do. Then an item says where it starts and ends in words, and the layout is easy to read.",
    { code: ".page {\n  display: grid;\n  grid-template-columns:\n    [full-start] 1fr\n    [content-start] minmax(0, 40rem) [content-end]\n    1fr [full-end];\n}\n\n.page > * { grid-column: content; }\n.page > .wide { grid-column: full; }" },
    {
      cells: ["side", "content", "side"],
      under: ["1fr", "minmax(0, 40rem)", "1fr"],
      braces: [[0, 2, "full"]],
      caption: "The three columns above. Text sits in `content`, and a wide picture can use `full`.",
    },

    { heading: "Filling holes with dense" },
    "When some items are wide, the grid can leave empty gaps. `dense` lets later items move back to fill them. It changes the order on screen, so use it only when the order does not matter, such as a photo wall.",
    { code: ".wall {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  grid-auto-flow: dense;\n}\n.wall .wide { grid-column: span 2; }" },

    { heading: "Subgrid" },
    "Normally, a grid item that is also a grid has its own rows. So the title of one card and the title of its neighbour may be different heights, and the buttons do not line up. With `subgrid`, the card uses the rows of its parent, so everything lines up.",
    {
      flow: [["Parent grid", "makes the rows"], ["Card", "grid-template-rows: subgrid"], ["Title, text, button", "line up across cards"]],
      via: ["gives rows to", "puts its parts in"],
      caption: "With subgrid, the cards share one set of rows, so all the titles are on one line, and all the buttons too.",
    },
    { code: ".cards {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  grid-template-rows: auto auto auto;\n  gap: 12px;\n}\n\n.card {\n  display: grid;\n  grid-row: span 3;\n  grid-template-rows: subgrid;\n}" },

    { heading: "Common mistakes" },
    { list: [
        "Using `auto-fit` and `1fr` with a very high minimum. On a phone, the column is wider than the screen. Use `min(150px, 100%)`.",
        "Using `dense` on content people read in order. The order on screen no longer matches the order in the HTML.",
        "Forgetting `grid-row: span 3` on a subgrid card. The card then does not take the parent's rows.",
        "Writing `grid-column: content` when only one line is named. Name both `content-start` and `content-end`, and then `content` works.",
    ] },
    { note: "Keyboard users move through the HTML order, not the order on screen. After using `dense` or moving items, test it with the Tab key." },
  ],
  code: `<style>
  body { font-family: system-ui, sans-serif; }
  .gallery {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(110px, 100%), 1fr));
    gap: 8px;
  }
  .gallery div { background: #2f6b4f; color: white; padding: 24px 8px; border-radius: 8px; text-align: center; }

  .cards { display: grid; grid-template-columns: repeat(2, 1fr); grid-template-rows: repeat(3, auto); gap: 8px 12px; margin-top: 16px; }
  .card { display: grid; grid-row: span 3; grid-template-rows: subgrid; padding: 10px; border: 1px solid #cccccc; border-radius: 8px; }
  .card h3 { margin: 0; }
  .card p { margin: 6px 0; }
  .card button { align-self: end; }
</style>

<div class="gallery"><div>1</div><div>2</div><div>3</div><div>4</div></div>

<div class="cards">
  <div class="card"><h3>Short</h3><p>Small text.</p><button>Buy</button></div>
  <div class="card"><h3>A much longer title that wraps</h3><p>More text goes here, to make this card taller than the first one.</p><button>Buy</button></div>
</div>`,
  quiz: [
    ask("What is the difference between `auto-fit` and `auto-fill`?", ["`auto-fit` shrinks empty columns, so items stretch", "`auto-fit` is for rows only", "There is no difference"], 0, "`auto-fill` keeps the empty columns."),
    ask("What does `minmax(150px, 1fr)` mean?", ["At least 150px, and shares the spare room", "Exactly 150px", "At most 150px"], 0, "It is a size with a floor and a flexible top."),
    ask("What does `subgrid` do?", ["A child grid uses the rows or columns of its parent", "It makes a smaller grid", "It hides a grid"], 0, "That is how titles and buttons line up across cards."),
    ask("What is the risk of `grid-auto-flow: dense`?", ["The order on screen may not match the HTML order", "It makes the page slow", "It removes the gaps between items"], 0, "Keyboard and screen reader users follow the HTML order."),
  ],
};

export default lesson;
