import { ask } from "@/content/ask";

const lesson = {
  id: "lists-and-tables",
  title: "Styling lists and tables",
  minutes: 10,
  body: [
    { definition: "CSS can change the markers of a list, and the borders, spacing and colours of a table." },
    "Lists and tables already have a basic style from the browser. Lists have bullets or numbers and a space on the left. Tables have no lines and little room inside the cells. A few rules make both much easier to read.",
    {
      compare: [
        { title: "Browser default", lines: ["Bullets or numbers.", "About 40px of space on the left.", "Space above and below the list."] },
        { title: "list-style: none; margin: 0; padding: 0", tone: "good", lines: ["No bullets.", "No empty space on the left.", "Ready to become a menu."] },
      ],
      caption: "A list of links becomes a clean menu with three declarations.",
    },

    { heading: "Syntax" },
    { syntax: "list-selector {\n  list-style: type position;\n  padding-left: length;\n}\n\ntable-selector {\n  border-collapse: collapse;\n}\n\ncell-selector {\n  border-bottom: width style color;\n  padding: length;\n  text-align: value;\n}" },
    { table: [
        ["Part", "What it means"],
        ["`type`", "The marker, such as `disc`, `square`, `decimal` or `none`"],
        ["`position`", "`outside` (the default) or `inside` the text block"],
        ["`border-collapse`", "`collapse` joins the borders of neighbouring cells into one"],
        ["`padding`", "Space inside each cell, between the border and the content"],
        ["`text-align`", "Lines up the content: `left`, `center` or `right`"],
    ] },

    { heading: "When to style lists and tables" },
    { list: [
        "To match bullets and numbers to the design of the page.",
        "To turn a list of links into a clean menu.",
        "To help the eye follow a row in a table with many columns.",
        "To keep a wide table usable on a phone.",
    ] },

    { heading: "Examples" },
    "A menu is often a list without bullets. Remove the left padding too, or an empty space stays.",
    { code: "nav ul {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n}" },
    "Collapsed borders, some padding and a stripe on every second row make a clear table.",
    { code: "table {\n  border-collapse: collapse;\n  width: 100%;\n}\nth, td {\n  border-bottom: 1px solid #ccd5cf;\n  padding: 8px 12px;\n  text-align: left;\n}\ntbody tr:nth-child(even) {\n  background: #e8f1ec;\n}" },
    "A wide table gets a wrapper that scrolls sideways. In the HTML, give the wrapper `tabindex=\"0\"` so the keyboard can scroll it.",
    { code: ".table-wrap {\n  overflow-x: auto;\n}" },

    "`list-style` is a shorthand for the type, position and image of the marker. In this rule the picture replaces the square. The square is the backup if the picture cannot load.",
    { code: "ul {\n  list-style: square inside url(\"star.png\");\n}" },
    { table: [
        ["Part of the shorthand", "Same as"],
        ["`square`", "`list-style-type`"],
        ["`inside`", "`list-style-position`"],
        ["`url(\"star.png\")`", "`list-style-image`"],
    ] },
    "Change the marker and where it sits. With `inside`, the marker is part of the text. With `outside`, it hangs in the margin.",
    {
      live: {
        label: "A list with a marker you can change",
        parent: "color:var(--foreground); background:var(--surface); border-radius:6px; padding:6px",
        child: "display:list-item; list-style-type:{type}; list-style-position:{pos}; margin-left:28px; border:none; background:transparent; color:inherit; font-family:inherit; font-size:inherit; min-height:0; padding:0; place-items:normal; text-align:inherit",
        items: ["First item", "Second item", "Third item"],
        controls: [
          {
            key: "type",
            label: "list-style-type",
            options: ["disc", "circle", "square", "decimal", "lower-alpha", "upper-roman", "none"],
          },
          { key: "pos", label: "list-style-position", options: ["outside", "inside"] },
        ],
        code: "ul {\n  list-style-type: {type};\n  list-style-position: {pos};\n}",
      },
    },

    { heading: "List and table properties" },
    { table: [
        ["Property", "Values", "What it does"],
        ["`list-style-type`", "`disc`, `circle`, `square`, `decimal`, `lower-alpha`, `none`", "Chooses the marker"],
        ["`list-style-position`", "`outside`, `inside`", "Places the marker"],
        ["`list-style-image`", "`url(\"dot.png\")`", "Uses a picture as the marker"],
        ["`border-collapse`", "`separate`, `collapse`", "Separate or shared cell borders"],
        ["`border-spacing`", "A length", "Gap between separate cells"],
        ["`vertical-align`", "`top`, `middle`, `bottom`", "Lines up cell content up and down"],
        ["`caption-side`", "`top`, `bottom`", "Where the table title goes"],
        ["`table-layout`", "`auto`, `fixed`", "`fixed` takes column widths from the table and its first row"],
    ] },
    "To change only the colour or size of a bullet, use `li::marker`.",

    { heading: "Common mistakes" },
    { list: [
        "Forgetting `border-collapse: collapse`, and seeing double lines between cells.",
        "Putting a border on `table` only. The cells need their own border.",
        "Using `margin` on a cell. It has no effect, so use `padding` or `border-spacing`.",
        "Using a table to lay out a page. Tables are for data in rows and columns.",
        "Removing bullets and expecting nothing else to change. Safari may stop telling screen reader users it is a list. Add `role=\"list\"` in the HTML if that matters.",
    ] },
    { heading: "Practice" },
    { list: [
        "Use a `ul` to try `list-style` with different types, then with `inside` and `outside`.",
        "Turn a list of links into a menu with no bullets.",
    ] },
    { note: "Line up columns of numbers to the right. The digits are then much easier to compare." },
  ],
  code: `<style>
  ul { list-style-type: square; margin: 0 0 12px; }
  li::marker { color: #2f6b4f; }

  table { border-collapse: collapse; width: 100%; }
  th, td { border: 1px solid #ccd5cf; padding: 4px 8px; text-align: left; }
  th { background: #2f6b4f; color: white; }
  tbody tr:nth-child(even) { background: #e8f1ec; }
</style>

<ul>
  <li>Green square bullets</li>
  <li>And a striped table</li>
</ul>
<table>
  <thead><tr><th>Topic</th><th>Minutes</th></tr></thead>
  <tbody>
    <tr><td>Lists</td><td>4</td></tr>
    <tr><td>Tables</td><td>5</td></tr>
  </tbody>
</table>`,
  quiz: [
    ask("How do you remove the bullets from a list?", ["`list-style: none`", "`display: none`", "`border: none`"], 0, "`display: none` would hide the whole list."),
    ask("What does `border-collapse: collapse` do?", ["Hides the table", "Removes all padding", "Joins neighbouring cell borders into one"], 2, "It gets rid of the double lines."),
    ask("Which adds space inside a table cell?", ["`margin`", "`padding`", "`list-style`"], 1, "Cells ignore `margin`."),
    ask("Which selector styles every second body row?", ["`tbody tr:first-child`", "`tbody tr:nth-child(even)`", "`tbody + tr`"], 1, "`even` matches rows 2, 4, 6 and so on."),
  ],
};

export default lesson;
