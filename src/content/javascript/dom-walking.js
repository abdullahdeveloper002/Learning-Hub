import { ask } from "@/content/ask";

const lesson = {
  id: "dom-walking",
  title: "Walking the DOM",
  minutes: 10,
  kind: "web",
  body: [
    { definition: "Walking the DOM means moving from one part of the page tree to another: to a parent, a child or a neighbour." },
    "The page is a tree of nodes, and every node is an object. The three main kinds are element nodes (tags), text nodes (the text, including spaces and line breaks between tags) and comment nodes.",
    "`<html>` is the root, and `<head>` and `<body>` are its children. A text node never has children of its own.",
    { tree: ["html", ["head", "title"], ["body", "h1", "p"]], mark: ["body"], caption: "head and body are siblings. h1 and p are children of body" },

    "Watch a variable move between the `li` elements of a list.",
    {
      steps: {
        indexes: false,
        frames: [
          { cells: ["li A", "li B", "li C"], labels: { item: 1 }, mark: ["li B"], note: "`item` is the second `li`, B." },
          { cells: ["li A", "li B", "li C"], labels: { item: 2 }, mark: ["li C"], done: ["li B"], note: "`item.nextElementSibling` is the next element at the same level: `li C`." },
          { cells: ["li A", "li B", "li C"], done: ["li C"], note: "`li C` is the last one. Its `nextElementSibling` is `null`, so there is no element to move to." },
          { cells: ["li A", "li B", "li C"], labels: { item: 1 }, mark: ["li B"], done: ["li C"], note: "`previousElementSibling` goes the other way. From `li C` it gives `li B`." },
        ],
      },
    },
    { heading: "Syntax" },
    { syntax: "document.documentElement   // <html>\ndocument.head\ndocument.body\n\nelement.parentElement\nelement.children\nelement.firstElementChild\nelement.nextElementSibling" },
    {
      table: [
        ["Word", "What it means"],
        ["Parent", "The node directly above"],
        ["Children", "The nodes directly inside"],
        ["Descendants", "Everything inside, at any depth"],
        ["Siblings", "Nodes with the same parent"],
      ],
    },

    { heading: "When to walk the DOM" },
    {
      list: [
        "When the element you want is close to one you already have.",
        "To work through every item of a list or menu.",
        "To find the box or row that holds a clicked button.",
      ],
    },

    { heading: "Examples" },
    "There are two sets of properties. One sees every node, the other sees only elements. The list below has 3 element children but 7 child nodes, because the line breaks are text nodes.",
    {
      code: `<ul id="list">
  <li>Tea</li>
  <li>Milk</li>
  <li>Bread</li>
</ul>
<pre id="out"></pre>

<script>
  const list = document.querySelector("#list");

  document.querySelector("#out").textContent = [
    "Elements: " + list.children.length,
    "All nodes: " + list.childNodes.length,
    "First: " + list.firstElementChild.textContent,
    "Second: " + list.firstElementChild.nextElementSibling.textContent,
    "Last: " + list.lastElementChild.textContent,
    "Parent: " + list.parentElement.tagName,
  ].join("\\n");
</script>`,
    },
    {
      table: [
        ["Every node", "Elements only"],
        ["`childNodes`", "`children`"],
        ["`firstChild`", "`firstElementChild`"],
        ["`lastChild`", "`lastElementChild`"],
        ["`previousSibling`", "`previousElementSibling`"],
        ["`nextSibling`", "`nextElementSibling`"],
        ["`parentNode`", "`parentElement`"],
      ],
    },
    "`firstChild` is the same node as `childNodes[0]`, and `hasChildNodes()` tells you whether there are any. For the `<html>` element, `parentNode` is `document`, but `parentElement` is `null`, because `document` is not an element.",

    { heading: "DOM collections" },
    "`childNodes` and `children` look like arrays, but they are not.",
    {
      list: [
        "They are read-only: you cannot assign a new item to a position.",
        "They are live: when the page changes, the collection changes too.",
        "You can loop over them with `for...of`.",
        "To use `map` or `filter`, make a real array first with `Array.from(collection)`.",
      ],
    },

    { heading: "Tables have extra links" },
    "Some elements offer shortcuts of their own. A table is the best example.",
    {
      table: [
        ["Property", "What it gives"],
        ["`table.rows`", "All the rows"],
        ["`table.caption`, `table.tHead`, `table.tFoot`", "Those parts, or `null`"],
        ["`table.tBodies`", "The `<tbody>` elements"],
        ["`tr.cells`", "The `<td>` and `<th>` cells of a row"],
        ["`tr.rowIndex`", "The row number in the table, from 0"],
        ["`tr.sectionRowIndex`", "The row number inside its `<tbody>` or other section"],
        ["`td.cellIndex`", "The position of the cell in its row, from 0"],
      ],
    },
    {
      code: `<table id="marks" border="1">
  <tr><th>Name</th><th>Marks</th></tr>
  <tr><td>Ali</td><td>98</td></tr>
</table>
<p id="out"></p>

<script>
  const table = document.querySelector("#marks");
  const cell = table.rows[1].cells[1];
  cell.style.background = "yellow";

  document.querySelector("#out").textContent =
    "Row " + cell.parentElement.rowIndex +
    ", cell " + cell.cellIndex +
    ", tbody elements: " + table.tBodies.length;
</script>`,
    },

    { heading: "The browser corrects your HTML" },
    "When HTML has mistakes, the browser repairs it while building the tree. Content written after `</body>` is moved inside the body. The table above has no `<tbody>` in its HTML, yet the tree has one.",

    { heading: "Common mistakes" },
    {
      list: [
        "Using `firstChild` and getting a space or line break. Use `firstElementChild` for elements.",
        "Calling `map` on `childNodes` or `children`. Convert with `Array.from` first.",
        "Reading `document.body` before the body exists. It is `null` there.",
        "Removing items while looping over a live collection, which skips some. Loop over `Array.from(collection)`.",
      ],
    },
    { heading: "Practice" },
    {
      list: [
        "Make a navigation bar and turn its first link red.",
        "Make an element with three children. Colour the first and the last one green.",
        "Write a table without `<tbody>`. Compare View page source with the Elements panel of the developer tools.",
        "Print `typeof document` and `typeof window` in the console.",
      ],
    },
    { note: "In the Elements panel, select an element, then type `$0` in the Console to work with that element." },
  ],
  code: `<nav id="menu">
  <a href="#">Home</a>
  <a href="#">Courses</a>
  <a href="#">About</a>
</nav>
<p id="out"></p>

<script>
  const menu = document.querySelector("#menu");
  menu.firstElementChild.style.color = "red";
  menu.lastElementChild.style.color = "green";

  const names = Array.from(menu.children).map((link) => link.textContent);
  document.querySelector("#out").textContent =
    "Links: " + names.join(", ") + ". Parent of the menu: " + menu.parentElement.tagName;
</script>`,
  quiz: [
    ask("Which property gives only the element children?", ["`childNodes`", "`children`", "`firstChild`"], 1, "`childNodes` also holds text and comment nodes."),
    ask("What are two elements with the same parent called?", ["Siblings", "Descendants", "Ancestors"], 0, "`head` and `body` are siblings."),
    ask("How do you use `map` on `list.children`?", ["Call `list.children.map` directly", "It is not possible", "Use `Array.from(list.children).map`"], 2, "A collection is not a real array."),
    ask("What does `td.cellIndex` tell you?", ["How many cells the row has", "The position of this cell in its row", "The row number"], 1, "Counting starts at 0."),
  ],
};

export default lesson;
