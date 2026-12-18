import { ask } from "@/content/ask";

const lesson = {
  id: "borders",
  title: "Borders, rings and corners",
  minutes: 8,
  body: [
    { definition: "A border is a line around an element. A ring and an outline are extra lines drawn outside it that take no space. `rounded` classes make the corners round." },
    "Borders separate things: a card from the page, or one row from the next. Rings and outlines show which element is active, such as the field you are typing in.",
    {
      compare: [
        { title: "Border", lines: ["Part of the box.", "Takes space, so adding one can move the content.", "`border`, `border-2`"] },
        { title: "Ring", lines: ["Drawn outside the box, like a shadow.", "Takes no space. Nothing moves.", "`ring-2`"] },
        { title: "Outline", lines: ["Also outside the box, also takes no space.", "Uses the CSS `outline` property.", "`outline-2`"] },
      ],
      caption: "Three ways to draw a line around an element.",
    },

    { heading: "Border" },
    "`border` draws a line 1 pixel wide on all four sides. Add a number for a thicker line, and a color class for its color.",
    {
      code: `<p class="p-3 border border-slate-400">1 pixel, gray</p>
<p class="mt-3 p-3 border-2 border-emerald-600">2 pixels, green</p>
<p class="mt-3 p-3 border-4 border-dashed border-amber-500">4 pixels, dashed, amber</p>`,
    },
    "Three boxes, each with a thicker border than the one above. The last border is made of dashes.",
    {
      table: [
        ["Class", "What it does"],
        ["`border`", "A 1 pixel border on all sides"],
        ["`border-2`, `border-4`, `border-8`", "A thicker border"],
        ["`border-t`, `border-r`, `border-b`, `border-l`", "A border on one side only"],
        ["`border-x`, `border-y`", "Left and right, or top and bottom"],
        ["`border-b-2`", "One side with a width"],
        ["`border-dashed`, `border-dotted`", "The line style"],
        ["`border-0`", "No border"],
      ],
    },
    {
      code: `<h2 class="pb-2 border-b-2 border-emerald-600 text-xl font-bold">Lessons</h2>
<p class="mt-4 pl-3 border-l-4 border-amber-400">A note with a thick line on its left.</p>`,
    },
    "The heading has a green line under it. The note has an amber bar on its left side.",

    { heading: "Rounded corners" },
    {
      table: [
        ["Class", "Corner radius"],
        ["`rounded-sm`", "`0.25rem` (4 pixels)"],
        ["`rounded-md`", "`0.375rem` (6 pixels)"],
        ["`rounded-lg`", "`0.5rem` (8 pixels)"],
        ["`rounded-xl`", "`0.75rem` (12 pixels)"],
        ["`rounded-2xl`", "`1rem` (16 pixels)"],
        ["`rounded-full`", "As round as possible: a pill or a circle"],
        ["`rounded-t-lg`", "Only the two top corners"],
        ["`rounded-none`", "Square corners"],
      ],
    },
    {
      code: `<div class="flex gap-3">
  <div class="size-16 bg-emerald-600 rounded-sm"></div>
  <div class="size-16 bg-emerald-600 rounded-lg"></div>
  <div class="size-16 bg-emerald-600 rounded-2xl"></div>
  <div class="size-16 bg-emerald-600 rounded-full"></div>
</div>`,
    },
    "Four green squares in a row. Each has rounder corners than the one before, and the last is a circle.",

    { heading: "Ring and outline" },
    "`ring-2` draws a 2 pixel line around the element with a shadow. `outline-2` does it with the CSS `outline` property. `ring-offset-2` and `outline-offset-2` leave a small space between the element and the line.",
    {
      code: `<button class="px-4 py-2 rounded-lg bg-emerald-700 text-white ring-2 ring-emerald-400 ring-offset-2">Ring</button>
<button class="ml-4 px-4 py-2 rounded-lg bg-white text-slate-900 outline-2 outline-offset-2 outline-emerald-600">Outline</button>`,
    },
    "Each button has a green line around it with a small space in between. The line follows the round corners. You will mostly use these with `focus:`, to show which button the keyboard is on. A later lesson covers that.",

    { heading: "Lines between children" },
    "`divide-y` on a parent draws a line between its children, and none above the first or below the last. `divide-x` does the same between children that sit side by side. A class such as `divide-slate-300` sets the color.",
    {
      code: `<ul class="border border-slate-300 rounded-lg divide-y divide-slate-300">
  <li class="p-3">Sara Khan</li>
  <li class="p-3">Omar Ali</li>
  <li class="p-3">Ayesha Malik</li>
</ul>`,
    },
    "A rounded box with three names and a thin line between them.",

    { heading: "Common mistakes" },
    {
      list: [
        "Writing only a color, such as `border-emerald-600`, and seeing nothing. The color needs a width. Add `border`.",
        "Leaving out the border color. In version 4 a border with no color class takes the text color, which is often too dark.",
        "Using `rounded-full` on a wide box and expecting a circle. You get a pill. A circle needs the same width and height, such as `size-12`.",
        "Removing the outline of buttons and links with `outline-none` and giving nothing back. People who use the keyboard can no longer see where they are.",
      ],
    },
    { note: "In version 3, `ring` alone was 3 pixels wide. In version 4 it is 1 pixel. Write the number you want, such as `ring-2`." },
  ],
  code: `<!-- Change rounded-xl to rounded-none, then to rounded-3xl. -->
<!-- Change divide-slate-200 to divide-emerald-600, and divide-y to divide-y-2. -->
<div class="p-6 bg-slate-100">
  <div class="max-w-xs bg-white border border-slate-300 rounded-xl">
    <h2 class="p-4 border-b border-slate-300 font-bold text-slate-900">Team</h2>
    <ul class="divide-y divide-slate-200 text-slate-800">
      <li class="p-4">Sara Khan</li>
      <li class="p-4">Omar Ali</li>
      <li class="p-4">Ayesha Malik</li>
    </ul>
    <div class="p-4 border-t border-slate-300">
      <button class="px-4 py-2 rounded-lg bg-emerald-700 text-white ring-2 ring-emerald-400 ring-offset-2">Invite</button>
    </div>
  </div>
</div>`,
  quiz: [
    ask("Which class draws a 1 pixel border on all four sides?", ["`border`", "`border-all`", "`line-1`"], 0, "`border` alone means 1 pixel on every side."),
    ask("How is a ring different from a border?", ["It is always green", "It takes no space, so nothing moves", "It only works on images"], 1, "A ring is drawn outside the box with a shadow."),
    ask("Which class turns a square element into a circle?", ["`rounded-lg`", "`circle`", "`rounded-full`"], 2, "`rounded-full` makes the corners as round as possible."),
    ask("What does `divide-y` do?", ["Draws lines between the children of an element", "Splits an element into two columns", "Puts a border around every child"], 0, "It goes on the parent and adds a line between each pair of children."),
  ],
};

export default lesson;
