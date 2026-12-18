import { ask } from "@/content/ask";

const lesson = {
  id: "spacing",
  title: "Padding, margin and gap",
  minutes: 8,
  body: [
    { definition: "Padding is space inside an element, between its border and its content. Margin is space outside it, between the element and its neighbors. Gap is space between the children of a flex or grid container." },
    "Space is what makes a page calm and readable. Tailwind removes the browser's default spacing, even the margins of headings and paragraphs. So every bit of space on your page comes from these classes.",
    {
      layers: ["margin: m-4", "border", "padding: p-4", "content"],
      caption: "Padding is inside the border. Margin is outside it. Both use the number scale: `4` means `1rem`.",
    },

    { syntax: "p-4    pt-4    px-4\nm-4    mt-4    mx-auto\ngap-4" },
    {
      table: [
        ["Letter after `p` or `m`", "Which sides"],
        ["none", "All four sides"],
        ["`t`, `r`, `b`, `l`", "Top, right, bottom, left"],
        ["`x`", "Left and right"],
        ["`y`", "Top and bottom"],
      ],
    },

    { heading: "Padding" },
    {
      code: `<button class="px-6 py-2 bg-emerald-700 text-white">Save</button>
<button class="p-2 bg-slate-200 text-slate-900">Cancel</button>`,
    },
    "The first button has more space at its sides than above and below. The second has the same small space on every side.",

    { heading: "Margin" },
    {
      code: `<h2 class="text-xl font-bold">Lahore</h2>
<p class="mt-2">A small margin keeps this line close to the heading.</p>
<p class="mt-8">A big margin pushes this line far down.</p>`,
    },

    { heading: "Centering with mx-auto" },
    "`mx-auto` sets the left and right margin to `auto`. The browser shares the free space equally, so a block that has a width sits in the middle. Here `w-64` gives the box a width of `16rem`. The next lesson covers width.",
    { code: `<div class="mx-auto w-64 p-4 bg-amber-100 text-amber-900">I am centered.</div>` },

    { heading: "Negative margin" },
    "Put a minus sign in front to pull an element the other way. `-mt-4` moves it up by `1rem`, over the element above it.",
    {
      code: `<div class="p-6 bg-slate-800 text-white">Header</div>
<div class="-mt-3 mx-6 p-4 bg-white text-slate-900 border border-slate-300">This card overlaps the header.</div>`,
    },

    { heading: "Space between children" },
    "`gap-4` on a flex or grid container puts space between its children, and none at the outer edges. `space-y-4` does a similar job for normal blocks: it adds a margin between the children. `space-x-4` does the same for children that sit side by side.",
    {
      code: `<div class="flex gap-4">
  <button class="px-4 py-2 bg-emerald-700 text-white">Yes</button>
  <button class="px-4 py-2 bg-slate-200 text-slate-900">No</button>
</div>
<div class="mt-6 space-y-2">
  <p class="p-2 bg-slate-100">First</p>
  <p class="p-2 bg-slate-100">Second</p>
  <p class="p-2 bg-slate-100">Third</p>
</div>`,
    },
    "`flex` puts the two buttons in a row, and `gap-4` keeps them `1rem` apart. A later lesson covers `flex`. The three bars have `0.5rem` between them.",

    { heading: "Spacing reference" },
    {
      table: [
        ["Class", "CSS it makes"],
        ["`p-4`", "`padding: 1rem`"],
        ["`px-6`", "`1.5rem` of padding on the left and right"],
        ["`pt-8`", "`padding-top: 2rem`"],
        ["`m-0`", "`margin: 0`"],
        ["`mb-4`", "`margin-bottom: 1rem`"],
        ["`mx-auto`", "Left and right margin `auto`"],
        ["`-mt-4`", "`margin-top: -1rem`"],
        ["`gap-4`", "`gap: 1rem`"],
        ["`gap-x-6`, `gap-y-2`", "The gap between columns, the gap between rows"],
        ["`space-y-2`", "`0.5rem` of margin between children that are stacked"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Using `gap-4` on a container that is not `flex` or `grid`. It does nothing there.",
        "Using `mx-auto` on a block with no width. The block already fills the row, so there is no free space to share.",
        "Writing the minus sign in the wrong place, such as `mt--4`. It goes first: `-mt-4`.",
        "Giving every child a margin and then removing it from the last one. Put `gap` or `space-y` on the parent.",
      ],
    },
    { note: "Padding makes the colored area of a box bigger. Margin does not. When the background should grow, use padding." },
  ],
  code: `<!-- Change p-6 on the white card to p-2, then to p-10. -->
<!-- Change gap-3 to gap-8, and mt-4 to mt-10. -->
<div class="p-6 bg-slate-100">
  <div class="mx-auto w-72 p-6 bg-white border border-slate-300">
    <h2 class="text-lg font-bold text-slate-900">Delete this file?</h2>
    <p class="mt-2 text-slate-600">You cannot undo this.</p>
    <div class="mt-4 flex gap-3">
      <button class="px-4 py-2 bg-emerald-700 text-white">Delete</button>
      <button class="px-4 py-2 bg-slate-200 text-slate-900">Cancel</button>
    </div>
  </div>
</div>`,
  quiz: [
    ask("Which class adds padding only on the left and right?", ["`py-4`", "`px-4`", "`pl-4`"], 1, "`x` means the two sides on the horizontal line: left and right."),
    ask("What does `mx-auto` do to a block that has a width?", ["Centers it", "Removes its margin", "Makes it fill the row"], 0, "The free space is shared equally between the left and right margin."),
    ask("How do you write a negative top margin?", ["`mt--4`", "`mt-neg-4`", "`-mt-4`"], 2, "The minus sign goes in front of the class."),
    ask("Where does `gap-4` work?", ["On any element", "On a flex or grid container", "Only on buttons"], 1, "Gap is space between the children of a flex or grid container."),
  ],
};

export default lesson;
