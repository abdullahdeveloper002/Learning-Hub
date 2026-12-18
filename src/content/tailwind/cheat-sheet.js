import { ask } from "@/content/ask";

const lesson = {
  id: "cheat-sheet",
  title: "Tailwind cheat sheet",
  minutes: 8,
  body: [
    { definition: "A cheat sheet is a short list of the things you use again and again, grouped by what you want to do. This one covers the Tailwind classes from the whole course. Keep it open while you build." },
    "The numbers in spacing and size classes are steps of `0.25rem`. So `4` is `1rem`, which is 16 pixels at the normal text size.",

    { heading: "Setup" },
    {
      table: [
        ["Code", "What it does"],
        ["`npm install tailwindcss @tailwindcss/vite`", "Adds Tailwind and its Vite plugin to a project"],
        ["`@import \"tailwindcss\";`", "The one line in your CSS file that loads Tailwind"],
        ["`npm run dev`", "Starts the local server"],
        ["`npm run build`", "Makes the finished files, with only the CSS you use"],
        ["`<style type=\"text/tailwindcss\">`", "With the browser script: the place for `@theme`, `@utility` and `@apply`"],
      ],
    },

    { heading: "Reading a class" },
    {
      table: [
        ["Code", "What it does"],
        ["`p-4`", "Name and value: padding, 4 steps"],
        ["`hover:p-4`", "A variant in front: only in that state or on that screen"],
        ["`-mt-4`", "A minus in front: a negative value"],
        ["`w-1/2`", "A fraction: half of the parent"],
        ["`bg-black/50`", "A slash after a color: 50% see-through"],
        ["`w-[320px]`", "Square brackets: your own value"],
        ["`p-4!`", "`!` at the end: adds `!important`"],
      ],
    },

    { heading: "Spacing" },
    {
      table: [
        ["Code", "What it does"],
        ["`p-4`", "Padding on all sides"],
        ["`px-4`, `py-2`", "Padding left and right, padding top and bottom"],
        ["`pt-4`, `pr-4`, `pb-4`, `pl-4`", "Padding on one side"],
        ["`m-4`, `mt-2`, `mb-4`", "Margin on all sides, or on one side"],
        ["`mx-auto`", "Centers a block that has a width"],
        ["`gap-4`", "Space between the children of a flex or grid container"],
        ["`gap-x-6`, `gap-y-2`", "The gap between columns, the gap between rows"],
        ["`space-y-2`", "Space between children that are stacked"],
      ],
    },

    { heading: "Size and shape" },
    {
      table: [
        ["Code", "What it does"],
        ["`w-32`, `h-16`", "A fixed width and height from the scale"],
        ["`size-10`", "Width and height together"],
        ["`w-full`, `w-1/2`", "All of the parent, half of the parent"],
        ["`h-screen`, `min-h-screen`", "As tall as the window, at least as tall as the window"],
        ["`max-w-md`", "Never wider than `28rem`"],
        ["`mx-auto max-w-5xl px-4`", "A centered page container"],
        ["`aspect-video`, `aspect-square`", "Keeps the shape 16 to 9, or 1 to 1"],
        ["`object-cover`, `object-contain`", "A picture fills its box and is cut, or stays whole"],
      ],
    },

    { heading: "Colors" },
    {
      table: [
        ["Code", "What it does"],
        ["`text-slate-700`", "Text color"],
        ["`bg-amber-100`", "Background color"],
        ["`border-emerald-600`", "Border color"],
        ["`50` to `950`", "The shades, from lightest to darkest"],
        ["`bg-emerald-600/50`", "The color at 50% opacity"],
        ["`opacity-50`", "The whole element at 50%, with its text and children"],
      ],
    },

    { heading: "Text" },
    {
      table: [
        ["Code", "What it does"],
        ["`text-sm`, `text-base`, `text-lg`, `text-2xl`", "Text size, each with a fitting line height"],
        ["`font-medium`, `font-semibold`, `font-bold`", "Weight 500, 600, 700"],
        ["`italic`, `underline`", "Slanted text, a line under the text"],
        ["`leading-tight`, `leading-relaxed`", "Lines closer together, lines further apart"],
        ["`tracking-wide`", "More space between letters"],
        ["`text-left`, `text-center`, `text-right`", "Alignment"],
        ["`uppercase`, `capitalize`", "All capitals, a capital at the start of each word"],
        ["`truncate`, `line-clamp-2`", "One line that ends with dots, two lines that end with dots"],
      ],
    },

    { heading: "Borders, corners and shadows" },
    {
      table: [
        ["Code", "What it does"],
        ["`border`, `border-2`", "A border of 1 pixel, of 2 pixels"],
        ["`border-t`, `border-b-2`", "A border on one side"],
        ["`border-dashed`", "A dashed line"],
        ["`divide-y`", "On the parent: a line between its children"],
        ["`rounded-lg`, `rounded-2xl`, `rounded-full`", "Round corners, rounder corners, a pill or a circle"],
        ["`ring-2 ring-emerald-400`", "A line outside the box that takes no space"],
        ["`outline-2 outline-offset-2`", "An outline with a small space, used for focus"],
        ["`shadow-sm`, `shadow-md`, `shadow-lg`", "A soft, a clear and a large shadow"],
      ],
    },

    { heading: "Display, position and overflow" },
    {
      table: [
        ["Code", "What it does"],
        ["`block`, `inline-block`, `inline`", "On its own line, in the line with a size, in the line"],
        ["`hidden`", "Removed from the page"],
        ["`relative`", "Stays in place and anchors its `absolute` children"],
        ["`absolute`, `fixed`", "Placed against a positioned parent, against the window"],
        ["`sticky top-0`", "Scrolls, then stays at the top edge"],
        ["`top-2`, `right-0`, `left-1/2`", "Where a positioned element goes"],
        ["`inset-0`", "All four sides 0: covers the parent"],
        ["`z-10`", "In front of elements with a lower number"],
        ["`overflow-hidden`, `overflow-auto`", "Cuts what does not fit, or scrolls when needed"],
        ["`overflow-x-auto`", "Scrolls sideways when needed"],
      ],
    },

    { heading: "Flexbox" },
    {
      table: [
        ["Code", "What it does"],
        ["`flex`, `flex-col`", "Children in a row, in a column"],
        ["`justify-start`, `justify-center`, `justify-end`", "Along the line: start, middle, end"],
        ["`justify-between`", "First child at the start, last at the end"],
        ["`items-start`, `items-center`, `items-end`", "Across the line: start, middle, end"],
        ["`flex-wrap`", "Children that do not fit go to the next line"],
        ["`flex-1`", "The child grows into the free space"],
        ["`shrink-0`", "The child never gets smaller than its size"],
        ["`ml-auto`", "Pushes one child to the right end"],
      ],
    },

    { heading: "Grid" },
    {
      table: [
        ["Code", "What it does"],
        ["`grid grid-cols-3`", "Three equal columns"],
        ["`col-span-2`, `col-span-full`", "A child that is two columns wide, or crosses all columns"],
        ["`row-span-2`", "A child that is two rows tall"],
        ["`grid-cols-[200px_1fr]`", "One fixed column and one that takes the rest"],
        ["`grid-cols-[repeat(auto-fit,minmax(8rem,1fr))]`", "As many columns as fit"],
      ],
    },

    { heading: "States" },
    {
      table: [
        ["Code", "What it does"],
        ["`hover:`", "While the mouse is over the element"],
        ["`focus:`, `focus-visible:`", "While the element has focus, and focus that needs a visible mark"],
        ["`active:`", "While the element is pressed"],
        ["`disabled:`", "The element has the `disabled` attribute"],
        ["`first:`, `last:`, `odd:`, `even:`", "By position inside the parent"],
        ["`group` and `group-hover:`", "A child reacts to the state of a parent"],
        ["`peer` and `peer-checked:`", "An element reacts to the state of one before it"],
        ["`placeholder:`", "The example text in an input"],
        ["`user-invalid:`", "A wrong value, after the visitor has used the field"],
      ],
    },

    { heading: "Screen sizes and dark mode" },
    "A class without a variant is for every screen. A breakpoint variant works from its width up.",
    {
      table: [
        ["Code", "What it does"],
        ["`sm:`", "From 640px"],
        ["`md:`", "From 768px"],
        ["`lg:`", "From 1024px"],
        ["`xl:`, `2xl:`", "From 1280px, from 1536px"],
        ["`max-md:`", "Only below 768px"],
        ["`hidden md:block`", "Hidden on small screens, shown from 768px"],
        ["`grid-cols-1 md:grid-cols-3`", "One column, then three from 768px"],
        ["`dark:`", "In dark mode. It follows the device by default"],
        ["`@custom-variant dark (&:where(.dark, .dark *));`", "In your CSS: `dark:` follows the class `dark`"],
      ],
    },

    { heading: "Motion" },
    {
      table: [
        ["Code", "What it does"],
        ["`transition`", "Changes are smooth, in 150ms"],
        ["`duration-300`, `delay-150`", "How long it takes, how long it waits"],
        ["`ease-in`, `ease-out`, `ease-in-out`", "Slow start, slow end, both"],
        ["`scale-105`, `scale-95`", "5% bigger, 5% smaller"],
        ["`rotate-45`, `-rotate-6`", "Turned right, turned left"],
        ["`translate-x-4`, `-translate-y-1`", "Moved right, moved up"],
        ["`animate-spin`, `animate-ping`", "Turns forever, grows and fades"],
        ["`animate-pulse`, `animate-bounce`", "Fades in and out, jumps"],
        ["`motion-reduce:animate-none`", "No animation for visitors who asked for less motion"],
      ],
    },

    { heading: "Your own values and classes" },
    "The last five rows are CSS. They go in your CSS file, after the import line.",
    {
      table: [
        ["Code", "What it does"],
        ["`w-[320px]`, `bg-[#1da1f2]`", "A value that is not in the scale"],
        ["`bg-(--brand)`", "The CSS variable `--brand` as the value"],
        ["`@theme { --color-brand-500: #0f9d76; }`", "Creates `bg-brand-500`, `text-brand-500` and the other color classes"],
        ["`--font-display` in `@theme`", "Creates `font-display`"],
        ["`--breakpoint-3xl` in `@theme`", "Creates the variant `3xl:`"],
        ["`@layer components { .btn { @apply px-4 py-2; } }`", "Your own class made of utilities"],
        ["`@utility name { property: value; }`", "A new utility that works with every variant"],
      ],
    },
    { note: "You do not have to learn these by heart. After a few pages the common ones stay in your head, and the rest are on this page." },
  ],
  code: `<!-- A small page that uses rows from many tables of the sheet. -->
<!-- Try: pick three classes, find them in the sheet, and change each one to a neighbor. -->
<div class="bg-slate-50 p-6">
  <article class="group mx-auto max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:shadow-lg">
    <div class="relative flex aspect-video items-center justify-center bg-emerald-100">
      <span class="text-4xl font-bold text-emerald-700 transition duration-300 group-hover:scale-110">Tailwind</span>
      <span class="absolute right-3 top-3 rounded-full bg-amber-300 px-3 py-1 text-xs font-semibold uppercase text-amber-950">New</span>
    </div>

    <div class="p-6">
      <h2 class="truncate text-xl font-semibold text-slate-900">The whole course on one page</h2>
      <p class="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">Spacing, colors, text, layout, states, screen sizes, dark mode, motion and your own theme.</p>

      <ul class="mt-4 grid grid-cols-2 gap-2 text-sm text-slate-700 sm:grid-cols-3">
        <li class="rounded-lg bg-slate-100 px-3 py-2 odd:bg-emerald-50">29 lessons</li>
        <li class="rounded-lg bg-slate-100 px-3 py-2 odd:bg-emerald-50">3 projects</li>
        <li class="rounded-lg bg-slate-100 px-3 py-2 odd:bg-emerald-50">1 sheet</li>
      </ul>

      <div class="mt-6 flex items-center justify-between gap-4">
        <span class="text-sm text-slate-600">Free</span>
        <button class="cursor-pointer rounded-lg bg-emerald-700 px-4 py-2 font-semibold text-white transition hover:bg-emerald-800 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700">
          Start
        </button>
      </div>
    </div>
  </article>
</div>`,
  quiz: [
    ask("Which class hides an element on small screens and shows it from 768px?", ["`md:hidden`", "`hidden md:block`", "`max-md:block`"], 1, "`hidden` works everywhere and `md:block` shows the element again from the `md` breakpoint."),
    ask("Which classes make a centered page container?", ["`text-center w-full`", "`absolute inset-0`", "`mx-auto max-w-5xl px-4`"], 2, "A maximum width, automatic side margins and a little padding at the sides."),
    ask("What does `size-10` set?", ["Width and height, both `2.5rem`", "The text size", "The number of columns"], 0, "`size-` sets the width and the height together. Ten steps of `0.25rem` are `2.5rem`."),
  ],
};

export default lesson;
