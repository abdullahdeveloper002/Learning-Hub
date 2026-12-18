import { ask } from "@/content/ask";

const lesson = {
  id: "grid",
  title: "Grid",
  minutes: 8,
  body: [
    { definition: "Grid lays out the children of an element in columns and rows at the same time. The class `grid` turns it on, and a class such as `grid-cols-3` makes three equal columns." },
    "Flexbox is for one line of things. Grid is for layouts that look like a table: a gallery of cards, a page with a sidebar, a form with labels and fields. In Tailwind a complete grid is often three classes.",
    {
      compare: [
        { title: "Plain CSS", code: true, lines: ["display: grid;", "grid-template-columns: repeat(3, minmax(0, 1fr));", "gap: 1rem;"] },
        { title: "Tailwind", tone: "good", code: true, lines: ["grid", "grid-cols-3", "gap-4"] },
      ],
      caption: "`minmax(0, 1fr)` means equal columns that may get narrower than their content.",
    },

    { heading: "Columns" },
    {
      code: `<div class="grid grid-cols-3 gap-3">
  <div class="p-4 bg-emerald-200">1</div>
  <div class="p-4 bg-emerald-200">2</div>
  <div class="p-4 bg-emerald-200">3</div>
  <div class="p-4 bg-emerald-200">4</div>
  <div class="p-4 bg-emerald-200">5</div>
</div>`,
    },
    "Three equal columns. Boxes 4 and 5 start a second row by themselves.",
    {
      table: [
        ["Class", "What it does"],
        ["`grid`", "`display: grid`"],
        ["`grid-cols-2`", "Two equal columns"],
        ["`grid-cols-12`", "Twelve equal columns. Any whole number works"],
        ["`gap-4`", "`1rem` between columns and between rows"],
        ["`gap-x-6`, `gap-y-2`", "A different gap between columns and between rows"],
      ],
    },

    { heading: "Spanning columns" },
    "`col-span-2` on a child makes it two columns wide. `col-span-full` makes it cross every column.",
    {
      code: `<div class="grid grid-cols-3 gap-3">
  <div class="col-span-full p-4 bg-slate-800 text-white">Header</div>
  <div class="col-span-2 p-4 bg-emerald-200">Main</div>
  <div class="p-4 bg-amber-200">Sidebar</div>
</div>`,
    },
    "A dark header across the top. Under it the main part takes two columns and the sidebar takes one.",

    { heading: "Rows" },
    "The grid makes new rows as its children fill the columns, so you seldom need row classes. Use them for special shapes. `row-span-2` makes a child two rows tall.",
    {
      code: `<div class="grid grid-cols-3 gap-3">
  <div class="row-span-2 p-4 bg-emerald-300">Tall</div>
  <div class="col-span-2 p-4 bg-emerald-100">Wide</div>
  <div class="p-4 bg-emerald-100">A</div>
  <div class="p-4 bg-emerald-100">B</div>
</div>`,
    },
    "The tall box fills the first column over two rows. The wide box is beside it at the top, and A and B are below the wide box.",
    {
      table: [
        ["Class", "What it does"],
        ["`grid-rows-2`", "Two equal rows"],
        ["`row-span-2`", "The child is two rows tall"],
        ["`col-start-2`", "The child starts at the second column"],
        ["`grid-flow-col`", "Children fill a column first, then the next column"],
      ],
    },

    { heading: "As many columns as fit" },
    "Sometimes you do not want a fixed number of columns. You want as many as fit. In CSS the value for that is `repeat(auto-fit, minmax(8rem, 1fr))`. Tailwind has no short class for it, so you write the CSS value in square brackets. This is called an arbitrary value, and a later lesson covers it. Write no spaces inside the brackets.",
    {
      code: `<div class="grid grid-cols-[repeat(auto-fit,minmax(8rem,1fr))] gap-3">
  <div class="p-4 bg-amber-200">HTML</div>
  <div class="p-4 bg-amber-200">CSS</div>
  <div class="p-4 bg-amber-200">JavaScript</div>
  <div class="p-4 bg-amber-200">React</div>
  <div class="p-4 bg-amber-200">Python</div>
</div>`,
    },
    "Each box is at least `8rem` wide. A wide space shows more columns and a narrow one shows fewer. You set no number of columns anywhere.",
    {
      compare: [
        { title: "Use flexbox", lines: ["One row or one column.", "Each item has its own size.", "A navbar, a group of buttons, a row of tags."] },
        { title: "Use grid", lines: ["Rows and columns together.", "The parent decides the sizes.", "A card gallery, a page layout, a form."] },
      ],
      caption: "Both are fine choices. Pick the one that matches the shape of the layout.",
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Writing `grid-cols-3` without `grid`. Nothing happens.",
        "Putting `col-span-2` on the parent. It goes on the child that should be wider.",
        "A span that is bigger than the grid, such as `col-span-4` inside `grid-cols-3`. The browser adds extra columns and the layout looks wrong.",
        "Spaces inside square brackets. The browser then reads the pieces as separate classes. Remove the spaces.",
      ],
    },
    { note: "Three columns are too many for a phone. With a prefix from the lesson about responsive design you can write `grid-cols-1 md:grid-cols-3`: one column on small screens, three from medium screens up." },
  ],
  code: `<!-- Change grid-cols-3 to grid-cols-2, then to grid-cols-4. -->
<!-- Change col-span-2 on Main to col-span-full. -->
<div class="p-6 bg-slate-100">
  <div class="grid grid-cols-3 gap-3 text-slate-900">
    <div class="col-span-full p-4 rounded-lg bg-slate-800 text-white">Header</div>
    <div class="col-span-2 p-4 rounded-lg bg-white">Main</div>
    <div class="p-4 rounded-lg bg-amber-200">Sidebar</div>
    <div class="p-4 rounded-lg bg-emerald-200">Card 1</div>
    <div class="p-4 rounded-lg bg-emerald-200">Card 2</div>
    <div class="p-4 rounded-lg bg-emerald-200">Card 3</div>
  </div>
</div>`,
  quiz: [
    ask("Which classes make three equal columns with space between them?", ["`grid cols-3 space-4`", "`grid grid-cols-3 gap-4`", "`flex-3 gap-4`"], 1, "`grid` turns grid on, `grid-cols-3` makes the columns and `gap-4` adds the space."),
    ask("What does `col-span-2` do?", ["Makes a child two columns wide", "Makes a grid of two columns", "Skips two columns"], 0, "It goes on a child and lets it cover two columns."),
    ask("Where do you put `col-span-full`?", ["On the grid parent", "On the `<body>`", "On the child that should cross all columns"], 2, "Span classes always go on the child."),
    ask("When is grid a better choice than flexbox?", ["For one row of buttons", "For a layout with rows and columns", "For centering one word"], 1, "Grid controls columns and rows together."),
  ],
};

export default lesson;
