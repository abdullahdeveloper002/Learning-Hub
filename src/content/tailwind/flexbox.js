import { ask } from "@/content/ask";

const lesson = {
  id: "flexbox",
  title: "Flexbox",
  minutes: 9,
  body: [
    { definition: "Flexbox lays out the children of an element in one line, a row or a column, and shares the free space between them. The class `flex` turns it on." },
    "You learned flexbox in the CSS course. Tailwind gives each flexbox declaration a short class. `flex` and the alignment classes go on the parent. A few classes, such as `flex-1`, go on the children.",
    {
      compare: [
        { title: "Plain CSS", code: true, lines: ["display: flex;", "justify-content: space-between;", "align-items: center;", "gap: 1rem;"] },
        { title: "Tailwind", tone: "good", code: true, lines: ["flex", "justify-between", "items-center", "gap-4"] },
      ],
      caption: "One class for each declaration.",
    },

    { heading: "Direction" },
    "`flex` alone makes a row. Add `flex-col` for a column.",
    {
      code: `<div class="flex gap-2">
  <div class="p-3 bg-emerald-200">1</div>
  <div class="p-3 bg-emerald-300">2</div>
  <div class="p-3 bg-emerald-400">3</div>
</div>
<div class="mt-4 flex flex-col gap-2">
  <div class="p-3 bg-amber-200">1</div>
  <div class="p-3 bg-amber-300">2</div>
</div>`,
    },
    "Three green boxes side by side, then two amber boxes stacked. `flex-row-reverse` and `flex-col-reverse` turn the order around.",

    { heading: "Along the line and across it" },
    "`justify-` classes place the children along the line: left to right in a row. `items-` classes place them across the line: top to bottom in a row.",
    {
      table: [
        ["Class", "CSS it makes"],
        ["`justify-start`", "`justify-content: flex-start`. The default"],
        ["`justify-center`", "`justify-content: center`"],
        ["`justify-end`", "`justify-content: flex-end`"],
        ["`justify-between`", "`justify-content: space-between`"],
        ["`justify-evenly`", "`justify-content: space-evenly`"],
        ["`items-stretch`", "`align-items: stretch`. The default"],
        ["`items-start`", "`align-items: flex-start`"],
        ["`items-center`", "`align-items: center`"],
        ["`items-end`", "`align-items: flex-end`"],
      ],
    },
    {
      code: `<div class="flex items-center justify-between p-3 bg-slate-800 text-white">
  <span class="text-lg font-bold">Learning Hub</span>
  <button class="px-3 py-1 rounded-md bg-emerald-700">Log in</button>
</div>`,
    },
    "A dark bar with the name at the left end and a button at the right end. Both are centered from top to bottom.",
    {
      code: `<div class="flex h-32 items-center justify-center bg-slate-100">
  <p class="p-3 bg-white shadow-sm">In the middle</p>
</div>`,
    },
    "`flex items-center justify-center` puts a child in the exact middle of its parent.",

    { heading: "Growing and shrinking" },
    {
      table: [
        ["Class on a child", "What it does"],
        ["`flex-1`", "Grows to take the free space. Several `flex-1` children share it equally"],
        ["`shrink-0`", "Never gets smaller than its own size"],
        ["`flex-none`", "Keeps its own size. It does not grow or shrink"],
        ["`basis-1/3`", "Starts at one third of the parent before growing or shrinking"],
      ],
    },
    {
      code: `<div class="flex items-center gap-3 p-3 border border-slate-400 rounded-lg">
  <div class="size-10 shrink-0 rounded-full bg-emerald-600"></div>
  <p class="flex-1">Ayesha Malik sent you a long message about the next lesson.</p>
  <button class="shrink-0 px-3 py-1 rounded-md bg-slate-200 text-slate-900">Open</button>
</div>`,
    },
    "The circle and the button keep their size. The text takes all the space between them, and wraps when it has to.",

    { heading: "Wrapping" },
    "Flex children normally stay on one line and get squeezed. `flex-wrap` lets them continue on the next line.",
    {
      code: `<div class="flex flex-wrap gap-2">
  <span class="px-3 py-1 rounded-full bg-emerald-100 text-emerald-900">HTML</span>
  <span class="px-3 py-1 rounded-full bg-emerald-100 text-emerald-900">CSS</span>
  <span class="px-3 py-1 rounded-full bg-emerald-100 text-emerald-900">JavaScript</span>
  <span class="px-3 py-1 rounded-full bg-emerald-100 text-emerald-900">React</span>
  <span class="px-3 py-1 rounded-full bg-emerald-100 text-emerald-900">Tailwind CSS</span>
  <span class="px-3 py-1 rounded-full bg-emerald-100 text-emerald-900">Python</span>
  <span class="px-3 py-1 rounded-full bg-emerald-100 text-emerald-900">SQL</span>
</div>`,
    },
    "A set of rounded tags. The ones that do not fit on the first line move to a second line, and `gap-2` keeps the same space in both directions.",

    { heading: "Common mistakes" },
    {
      list: [
        "Putting `justify-center` or `items-center` on the child. They go on the parent, next to `flex`.",
        "Writing `items-center` without `flex`. Alone it does nothing.",
        "Mixing up `justify-` and `items-` after `flex-col`. In a column the line runs from top to bottom, so `justify-` moves things up and down and `items-` moves them left and right.",
        "Forgetting `shrink-0` on an icon or a profile picture. Long text next to it squeezes it into an oval.",
      ],
    },
    { note: "`ml-auto` on one child pushes it, and everything after it, to the right end of the row. It is handy when only one item should move." },
  ],
  code: `<!-- Change justify-between to justify-center, then to justify-end. -->
<!-- Change flex-row to flex-col on the three cards. -->
<div class="p-6 bg-slate-100">
  <div class="flex items-center justify-between p-3 rounded-lg bg-slate-800 text-white">
    <span class="font-bold">Learning Hub</span>
    <button class="px-3 py-1 rounded-md bg-emerald-700">Log in</button>
  </div>

  <div class="mt-4 flex flex-row gap-3">
    <div class="flex-1 p-4 rounded-lg bg-white text-slate-900">HTML</div>
    <div class="flex-1 p-4 rounded-lg bg-white text-slate-900">CSS</div>
    <div class="flex-1 p-4 rounded-lg bg-white text-slate-900">Tailwind</div>
  </div>
</div>`,
  quiz: [
    ask("Which classes put a child in the exact middle of a flex parent?", ["`flex items-center justify-center`", "`flex center`", "`flex text-center`"], 0, "`justify-center` centers along the line and `items-center` centers across it."),
    ask("What does `flex-1` do to a child?", ["Hides it", "Lets it grow to fill the free space", "Makes it the first item"], 1, "It takes the space that the other children leave."),
    ask("Which class stops a profile picture from being squeezed?", ["`flex-wrap`", "`flex-col`", "`shrink-0`"], 2, "`shrink-0` means the item never gets smaller than its own size."),
    ask("What does `flex-col` do?", ["Stacks the children in a column", "Splits text into columns", "Adds a gap between columns"], 0, "It changes the direction of the line from a row to a column."),
  ],
};

export default lesson;
