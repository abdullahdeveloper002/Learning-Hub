import { ask } from "@/content/ask";

const lesson = {
  id: "best-practices",
  title: "Best practices",
  minutes: 8,
  body: [
    { definition: "A best practice is a habit that experienced people follow because it prevents problems later. This lesson collects the Tailwind habits from the whole course in one place." },
    "Tailwind lets you write almost anything in a class list. That freedom is also how projects get messy. These habits keep a project readable and quick to change, also after a year and with other people working on it.",
    {
      flow: [["In the scale?", "use that class"], ["Used many times?", "name it in @theme"], ["Used one time?", "use [brackets]"]],
      caption: "Three questions for every size and color, in this order. Stop at the first yes.",
    },

    { heading: "Use the scale and the theme" },
    "The scale and the palette are the reason Tailwind pages look tidy: the same few distances and colors come back everywhere. Every arbitrary value is a small step away from that.",
    {
      compare: [
        { title: "Hard to keep tidy", tone: "bad", lines: ["`p-[17px]`", "`w-[23rem]`", "`bg-[#0f9d76]` in ten files"] },
        { title: "Tidy", tone: "good", lines: ["`p-4`", "`w-96`", "`bg-brand-500` from `@theme`"] },
      ],
    },

    { heading: "Build mobile first" },
    "Write the phone layout with plain classes. Then add `sm:`, `md:` and `lg:` for what changes on wider screens. You write fewer classes, and the page works on a phone from the first minute.",
    {
      code: `<div class="flex flex-col gap-4 p-4 md:flex-row md:gap-8 md:p-8">
  <div class="rounded-lg bg-emerald-100 p-4 text-emerald-900 md:w-1/3">Menu</div>
  <div class="rounded-lg bg-slate-100 p-4 text-slate-800 md:flex-1">Content</div>
</div>`,
    },
    "On a phone the two boxes are stacked. From 768px they stand side by side, with more space.",

    { heading: "Write less, say the same" },
    {
      table: [
        ["Instead of", "Write", "Why"],
        ["`w-10 h-10`", "`size-10`", "One class for width and height"],
        ["`mr-4` on every child", "`gap-4` on the parent", "No space left over after the last child"],
        ["`pt-4 pr-4 pb-4 pl-4`", "`p-4`", "Shorter, and the same CSS"],
        ["`p-[16px]`", "`p-4`", "The scale already has it"],
        ["`text-red-600!` to win a fight", "Remove the class that loses", "`!` hides the real problem"],
        ["`\"bg-\" + color + \"-600\"`", "A list of complete names", "Tailwind only finds whole class names"],
      ],
    },

    { heading: "Reuse in the right place" },
    {
      list: [
        "First choice: a component or a loop. The list of classes is written one time, next to its HTML.",
        "Second choice: a small class with `@apply`, for plain HTML or for a thing as common as a button.",
        "Not at all: a class for something that is used one time. A long class list in one place is fine.",
        "Let the Prettier plugin sort the classes, so every list in the project reads the same way.",
      ],
    },

    { heading: "Keep it usable for everyone" },
    "A page is good when everybody can use it: with a mouse, a keyboard or a screen reader, in bright sun and at night.",
    {
      code: `<button class="cursor-pointer rounded-lg bg-emerald-700 px-4 py-2 font-semibold text-white transition hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 motion-reduce:transition-none dark:bg-emerald-400 dark:text-slate-950 dark:hover:bg-emerald-300">
  Save
</button>`,
    },
    {
      table: [
        ["Habit", "Classes"],
        ["Real elements: `button`, `a`, `label`", "No class can replace them"],
        ["Focus you can see", "`focus-visible:outline-2 focus-visible:outline-offset-2`"],
        ["Text you can read", "`text-slate-700` or darker on white, `text-white` on shades from 700"],
        ["Less motion when asked", "`motion-reduce:transition-none`, `motion-reduce:animate-none`"],
        ["Dark mode in pairs", "`bg-white dark:bg-slate-900` with `text-slate-900 dark:text-slate-100`"],
      ],
    },

    { heading: "Ship the built CSS" },
    "The browser script is for learning and for tests. A real site uses a build tool such as Vite. The build makes one CSS file with only the classes your files use, so visitors download a small file and wait for nothing.",

    { heading: "Common mistakes" },
    {
      list: [
        "Three shades of gray from three palettes, such as `slate`, `gray` and `zinc`, on one page. Choose one gray and one accent color.",
        "A different padding on every card. Choose two or three steps, such as `p-4` and `p-6`, and stay with them.",
        "Hover effects with no focus style. What a mouse user gets, a keyboard user should get too.",
        "Fighting Tailwind with your own CSS file next to it. If a style is missing, add it to the theme or make a utility.",
      ],
    },
    { note: "When a class list feels too long, read it in groups: layout, spacing, text, color, states. In a sorted list these groups stand together." },
  ],
  code: `<!-- A small card that follows the habits of this lesson. -->
<!-- Try: break one habit, for example change size-12 to w-12 h-16, and look at the result. -->
<div class="bg-slate-50 p-6">
  <article class="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center">
    <span class="flex size-12 shrink-0 items-center justify-center rounded-full bg-emerald-100 font-semibold text-emerald-800">AM</span>

    <div class="flex-1">
      <h3 class="font-semibold text-slate-900">Ayesha Malik</h3>
      <p class="text-sm text-slate-600">Lahore. Finished 18 lessons this month.</p>
    </div>

    <div class="flex gap-3">
      <button class="cursor-pointer rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 motion-reduce:transition-none">
        Follow
      </button>
      <button class="cursor-pointer rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 motion-reduce:transition-none">
        Message
      </button>
    </div>
  </article>
</div>`,
  quiz: [
    ask("A design uses the color `#0f9d76` on many pages. What is the best way to write it?", ["`bg-[#0f9d76]` everywhere", "A theme variable such as `--color-brand-500`, then `bg-brand-500`", "A `style` attribute on each element"], 1, "A value that is used many times gets a name in `@theme`, so there is one place to change it."),
    ask("Which is the shorter way to write `w-10 h-10`?", ["`size-10`", "`box-10`", "`wh-10`"], 0, "`size-` sets the width and the height together."),
    ask("Children in a flex row need space between them. What is the best habit?", ["`mr-4` on every child", "A space character between the tags", "`gap-4` on the parent"], 2, "`gap` puts space only between the children, with nothing left over at the end."),
    ask("Why should a real site not use the browser script?", ["It does not know all the classes", "Every visitor must download it and wait while it makes the CSS", "It only works on phones"], 1, "A build tool makes the CSS one time, before the site goes online, and keeps only the classes you use."),
  ],
};

export default lesson;
