import { ask } from "@/content/ask";

const lesson = {
  id: "arbitrary-values",
  title: "Arbitrary values",
  minutes: 8,
  body: [
    { definition: "An arbitrary value is a value you write yourself, inside square brackets, in the place where a class normally has a step from the scale. `w-[320px]` is a width of exactly 320 pixels." },
    "The scale covers most needs. Now and then a design asks for one exact number or one exact color that is not in it: the blue of a company logo, a sidebar of 200 pixels. Square brackets let you stay in the HTML for that.",
    {
      compare: [
        { title: "From the scale", lines: ["`w-80`", "`bg-sky-500`", "`grid-cols-2`"] },
        { title: "Your own value", lines: ["`w-[320px]`", "`bg-[#1da1f2]`", "`grid-cols-[200px_1fr]`"] },
      ],
      caption: "The first part of the class stays the same. Only the value changes.",
    },

    { syntax: "utility-[value]\n\nw-[320px]", language: "text" },
    {
      table: [
        ["Part", "What it means"],
        ["`w-`", "The utility, the same as always"],
        ["`[ ]`", "Square brackets say: this value is mine"],
        ["`320px`", "Any value that CSS accepts for this property, with its unit"],
      ],
    },

    { heading: "Sizes and colors" },
    {
      code: `<div class="w-[320px] rounded-[10px] bg-[#1da1f2] p-[18px] text-[15px] text-slate-950">
  A box that is exactly 320px wide.
</div>`,
    },
    "You see a blue box with dark text. Every number in it is written by hand: width, corner, padding and text size. Variants work as usual: `hover:bg-[#0c7abf]` and `md:w-[420px]` are both fine.",

    { heading: "Values with spaces" },
    "A class name cannot contain a space, because a space starts the next class. Write an underscore where CSS has a space. Tailwind turns it back into a space.",
    {
      code: `<div class="grid grid-cols-[120px_1fr] gap-4">
  <aside class="rounded-lg bg-slate-200 p-3 text-slate-700">Menu</aside>
  <main class="rounded-lg bg-emerald-100 p-3 text-emerald-900">Content takes the rest.</main>
</div>`,
    },
    "The menu column is always 120 pixels wide. The content column gets all the space that is left. In CSS this is `grid-template-columns: 120px 1fr`.",

    { heading: "CSS variables" },
    "You know CSS variables from the CSS course: `--brand: #0f766e`. To use one as a value, write its name in round brackets.",
    {
      code: `<div style="--brand: #0f766e">
  <button class="cursor-pointer rounded-lg bg-(--brand) px-4 py-2 font-semibold text-white">Brand button</button>
  <p class="mt-2 font-semibold text-(--brand)">Brand text</p>
</div>`,
    },
    "The button background and the text below it have the same dark green. Change the variable in one place and both follow. `bg-(--brand)` is a short way to write `bg-[var(--brand)]`.",

    { heading: "The important mark" },
    "Put `!` at the end of a class and Tailwind adds `!important` to it. The class then wins over other rules for the same property.",
    {
      code: `<style>
  .old-box { padding: 4px; }
</style>

<div class="old-box rounded-lg bg-amber-100 p-6! text-amber-950">
  My padding is 1.5rem, because p-6! beats the old rule.
</div>`,
    },
    "Normal CSS that is not in a layer wins over Tailwind's utilities, so without the mark the box would keep its padding of 4 pixels. This happens with old stylesheets or with CSS from a library that you cannot change. That is the right moment for `!`.",

    { heading: "Reference" },
    {
      table: [
        ["Class", "CSS it makes"],
        ["`w-[320px]`", "`width: 320px`"],
        ["`bg-[#1da1f2]`", "`background-color: #1da1f2`"],
        ["`text-[15px]`", "`font-size: 15px`"],
        ["`top-[7px]`", "`top: 7px`"],
        ["`grid-cols-[200px_1fr]`", "`grid-template-columns: 200px 1fr`"],
        ["`w-[calc(100%-2rem)]`", "`width: calc(100% - 2rem)`"],
        ["`bg-(--brand)`", "`background-color: var(--brand)`"],
        ["`p-4!`", "`padding: 1rem !important`"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "A space inside the brackets, as in `grid-cols-[200px 1fr]`. The browser reads two broken classes. Write `grid-cols-[200px_1fr]`.",
        "No unit, as in `w-[320]`. The CSS becomes `width: 320`, which the browser ignores. Write `w-[320px]`.",
        "Square brackets for a variable, as in `bg-[--brand]`. In Tailwind 4 a variable goes in round brackets: `bg-(--brand)`.",
        "Using brackets for a value the scale already has. `p-[16px]` is `p-4`. The scale keeps your spacing the same everywhere.",
        "Adding `!` every time a class seems to lose. First find the rule that wins. Most of the time there are two classes for the same property.",
      ],
    },
    { note: "If you write the same arbitrary value for the third time, it is not arbitrary any more. Give it a name in the theme. The next lesson shows how." },
  ],
  code: `<!-- Try: change --brand to another color, such as #b45309. -->
<!-- Try: change grid-cols-[120px_1fr] to grid-cols-[1fr_2fr]. -->
<div class="space-y-5 bg-slate-50 p-6" style="--brand: #0f766e">
  <div class="w-[320px] max-w-full rounded-[10px] bg-[#1da1f2] p-[18px] text-[15px] text-slate-950">
    A box that is exactly 320px wide.
  </div>

  <div class="grid grid-cols-[120px_1fr] gap-4">
    <aside class="rounded-lg bg-slate-200 p-3 text-slate-700">Menu</aside>
    <main class="rounded-lg bg-emerald-100 p-3 text-emerald-900">Content takes the rest.</main>
  </div>

  <div class="flex items-center gap-4">
    <button class="cursor-pointer rounded-lg bg-(--brand) px-4 py-2 font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--brand)">Brand button</button>
    <p class="font-semibold text-(--brand)">Brand text</p>
  </div>

  <p class="rounded-lg bg-amber-100 p-2 p-6! text-amber-950">p-2 and p-6! together: the one with the mark wins.</p>
</div>`,
  quiz: [
    ask("How do you write a width of exactly 320 pixels?", ["`w-320px`", "`w-(320px)`", "`w-[320px]`"], 2, "An arbitrary value goes inside square brackets, with its unit."),
    ask("The CSS value is `200px 1fr`. How do you write it in a class?", ["`grid-cols-[200px_1fr]`", "`grid-cols-[200px 1fr]`", "`grid-cols-[200px,1fr]`"], 0, "An underscore stands for the space, because a class name cannot contain a space."),
    ask("What does `p-4!` do?", ["Removes the padding", "Adds `!important` to the padding", "Makes the padding four times bigger"], 1, "The `!` at the end of a class makes it important, so it wins over other rules."),
    ask("Which class uses the CSS variable `--brand` as a background in Tailwind 4?", ["`bg-[--brand]`", "`bg-(--brand)`", "`bg-brand`"], 1, "Round brackets are short for `var()`: `bg-(--brand)` is `bg-[var(--brand)]`."),
  ],
};

export default lesson;
