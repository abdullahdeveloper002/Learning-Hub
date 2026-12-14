import { ask } from "@/content/ask";

const lesson = {
  id: "grid",
  title: "Grid",
  minutes: 12,
  body: [
    { definition: "CSS Grid is a layout method that places the children of a container into rows and columns." },
    "Grid lays items out in rows and columns at the same time. `grid-template-columns` describes the columns.",
    "`repeat(3, 1fr)` makes three equal columns. The `fr` unit means one share of the free space.",
    "Only the direct children of a grid container become grid items. Elements deeper inside are not placed by the grid.",

    { heading: "Syntax" },
    { syntax: ".container {\n  display: grid;\n  grid-template-columns: sizes;\n  grid-template-rows: sizes;\n  gap: length;\n}\n\n.item {\n  grid-column: start / end;\n  grid-row: start / end;\n}" },
    { table: [
        ["Part", "What it means"],
        ["`display: grid`", "Turns the element into a grid container"],
        ["`sizes`", "One size for each column or row, with spaces between"],
        ["`gap`", "Space between rows and columns"],
        ["`start / end`", "The grid lines where the item begins and ends. Line 1 is the first"],
    ] },
    "A grid with three columns has four column lines. `grid-column: 1 / 3` covers the first two columns, and `span 2` means two columns wide.",

    { heading: "Columns, rows and gaps" },
    "`grid-template-columns` gives the width of each column, and `grid-template-rows` the height of each row. Here there are three columns, and `auto` takes the width that is left.",
    { code: ".container {\n  display: grid;\n  grid-template-columns: 80px 120px auto;\n  grid-template-rows: 70px 150px;\n}" },
    "`row-gap` sets the space between rows and `column-gap` the space between columns. `gap` sets both: with two values the first is for rows and the second for columns.",
    { code: ".container {\n  display: grid;\n  gap: 40px 100px; /* rows 40px, columns 100px */\n}" },
    "Older code uses `grid-row-gap`, `grid-column-gap` and `grid-gap`. They still work, but write the shorter names today.",
    "`justify-content` and `align-content` move the whole grid inside its container, across and down. You see the effect when the columns or rows are smaller than the container.",
    { code: ".container {\n  display: grid;\n  height: 400px;\n  grid-template-columns: 80px 80px;\n  justify-content: center;\n  align-content: center;\n}" },
    { bars: [["First column: 1fr", 100], ["Second column: 2fr", 200], ["Third column: 1fr", 100]], unit: "px", caption: "grid-template-columns: 1fr 2fr 1fr in a 400px container with no gap." },
    "A grid places items one after another, row by row. Change the number of columns and the same items flow into new rows.",
    {
      steps: {
        lanes: ["Row 1", "Row 2", "Row 3"],
        frames: [
          { lanes: [["1", "2", "3"], ["4", "5", "6"], []], note: "grid-template-columns: repeat(3, 1fr). Three columns, so six items fill two rows." },
          { lanes: [["1", "2"], ["3", "4"], ["5", "6"]], mark: ["3", "4", "5", "6"], note: "Change it to repeat(2, 1fr). Two columns, so the same items flow into three rows." },
          { lanes: [["1", "2", "3", "4", "5", "6"], [], []], mark: ["1", "2", "3", "4", "5", "6"], note: "Change it to repeat(6, 1fr). Six columns, so all items fit in one row." },
          { lanes: [["1", "2", "3"], ["4", "5", "6"], []], note: "Back to three columns. The items did not change. Only the grid did." },
        ],
      },
    },

    "Change the number of columns and the gap, and the six boxes move to new places. `justify-items` decides how each box sits inside its own cell.",
    {
      live: {
        label: "Six boxes in a grid",
        parent: "display:grid; grid-template-columns:repeat({cols}, 1fr); gap:{gap}px; justify-items:{justify}; background:var(--surface); border-radius:6px; padding:6px",
        items: ["1", "2", "3", "4", "5", "6"],
        controls: [
          { key: "cols", label: "columns", min: 1, max: 5, step: 1, value: 3, unit: "" },
          { key: "gap", label: "gap", min: 0, max: 30, step: 2, value: 8, unit: "px" },
          { key: "justify", label: "justify-items", options: ["stretch", "start", "center", "end"] },
        ],
        code: ".grid {\n  display: grid;\n  grid-template-columns: repeat({cols}, 1fr);\n  gap: {gap}px;\n  justify-items: {justify};\n}",
      },
    },

    { heading: "When to use Grid" },
    { list: [
        "Galleries and lists of cards in equal columns.",
        "A whole page layout with a header, sidebar, content and footer.",
        "Forms where labels and fields must line up.",
        "When you need control of rows and columns together. For one line of items, Flexbox is often simpler.",
    ] },

    { heading: "Examples" },
    "A fixed 200px sidebar next to a content column that takes the rest.",
    { code: ".layout {\n  display: grid;\n  grid-template-columns: 200px 1fr;\n  gap: 16px;\n}" },
    "This fits as many columns of at least 150px as the width allows, with no media query. On a narrow screen there are fewer columns.",
    { code: ".gallery {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));\n  gap: 12px;\n}" },
    "Named areas draw the layout as text. The header stretches over both columns.",
    { code: ".page {\n  display: grid;\n  grid-template-columns: 200px 1fr;\n  grid-template-areas:\n    \"header header\"\n    \"nav    main\";\n}\nheader { grid-area: header; }\nnav    { grid-area: nav; }\nmain   { grid-area: main; }" },

    "An item can cover several columns with `grid-column`, and several rows with `grid-row`. Give a start line and an end line, or a start line and `span` with a count.",
    { code: ".item { grid-column: 1 / 5; }       /* from line 1 to line 5: four columns */\n.item { grid-column: 1 / span 3; }  /* start at line 1, cover 3 columns */\n.item { grid-row: 1 / span 2; }     /* cover 2 rows */" },
    { cells: ["A", "A", "A", "B"], mark: [0, 1, 2], under: ["col 1", "col 2", "col 3", "col 4"], caption: "Item A has grid-column: 1 / span 3 in a grid of four columns." },
    { heading: "Properties and values" },
    { table: [
        ["Property", "Example value", "What it does"],
        ["`grid-template-columns`", "`1fr 2fr`", "Defines the columns"],
        ["`grid-template-rows`", "`auto 1fr auto`", "Defines the rows"],
        ["`grid-template-areas`", "Text names in quotes", "Names parts of the grid"],
        ["`grid-auto-rows`", "`100px`", "Size of rows added automatically"],
        ["`gap`", "`16px`", "Space between tracks"],
        ["`justify-items`", "`center`", "Places items across their cells"],
        ["`align-items`", "`center`", "Places items up and down in their cells"],
        ["`grid-column`", "`1 / -1`", "Columns an item covers. `-1` is the last line"],
        ["`grid-row`", "`span 2`", "Rows an item covers"],
    ] },
    "In track sizes, `minmax(min, max)` sets a range, `auto` fits the content, and `repeat()` avoids writing the same size many times.",

    { heading: "Common mistakes" },
    { list: [
        "Putting `grid-column` on the container. It belongs on an item.",
        "Counting columns instead of lines. The end line of a third column is 4.",
        "Expecting `1fr` columns to stay equal when one holds very wide content. Use `minmax(0, 1fr)`.",
        "Forgetting the quotes around each row in `grid-template-areas`.",
    ] },
    { heading: "Practice" },
    { list: [
        "Use Grid to make a header that spans the whole width, with the content below it.",
        "Build the layouts from the Flexbox practice again with Grid.",
        "In a four-column grid, make one item cover three columns and another cover two rows.",
    ] },
    { note: "In the playground, the first item uses `span 2`, so the first row holds only items 1 and 2." },
  ],
  code: `<style>
  .grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
    font-family: system-ui, sans-serif;
  }
  .grid div {
    background: darkorange;
    color: white;
    padding: 24px;
    text-align: center;
    border-radius: 8px;
  }
  .wide { grid-column: span 2; }
</style>

<div class="grid">
  <div class="wide">1 (two columns)</div>
  <div>2</div>
  <div>3</div>
  <div>4</div>
  <div>5</div>
</div>`,
  quiz: [
    ask("What does `1fr` mean?", ["One pixel", "One share of free space", "One font size"], 1, "`fr` is short for fraction."),
    ask("When is Grid the better choice?", ["Rows and columns together", "A single line of text", "Changing colours"], 0, "Flexbox handles one direction; Grid handles two."),
    ask("What does `grid-template-columns: 1fr 2fr` make?", ["Three equal columns", "Two columns, the second twice as wide as the first", "One column and two rows"], 1, "The free space is split into three shares: one and two."),
    ask("How many column lines does a three-column grid have?", ["3", "2", "4"], 2, "There is a line before, between and after the columns."),
  ],
};

export default lesson;
