import { ask } from "@/content/ask";

const lesson = {
  id: "responsive-design",
  title: "Responsive design",
  minutes: 9,
  body: [
    { definition: "Responsive design means one page that fits every screen, from a phone to a wide monitor. In Tailwind you put a breakpoint variant such as `md:` in front of a class, and the class works only when the screen is at least that wide." },
    "In CSS you write a media query for this. In Tailwind the media query is already written. You only choose its name.",
    {
      bars: [["sm", 640], ["md", 768], ["lg", 1024], ["xl", 1280], ["2xl", 1536]],
      unit: "px",
      caption: "The five breakpoints. Each one starts at this screen width and goes on for every wider screen.",
    },

    { heading: "Syntax" },
    { syntax: "breakpoint:utility\n\nmd:grid-cols-3", language: "text" },
    {
      table: [
        ["Variant", "Works from", "In CSS"],
        ["none", "0, every screen", "No media query"],
        ["`sm:`", "40rem, 640px", "`@media (width >= 40rem)`"],
        ["`md:`", "48rem, 768px", "`@media (width >= 48rem)`"],
        ["`lg:`", "64rem, 1024px", "`@media (width >= 64rem)`"],
        ["`xl:`", "80rem, 1280px", "`@media (width >= 80rem)`"],
        ["`2xl:`", "96rem, 1536px", "`@media (width >= 96rem)`"],
      ],
    },

    { heading: "Mobile first" },
    "Tailwind is mobile first. A class without a variant is for the smallest screen and stays for all bigger ones. A class with a variant changes it from that width up. So you design the phone layout first and then add what is different on bigger screens.",
    {
      flow: [["grid-cols-1", "phone"], ["sm:grid-cols-2", "from 640px"], ["lg:grid-cols-3", "from 1024px"]],
      caption: "Read the classes from left to right, like a screen getting wider.",
    },
    {
      code: `<div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
  <div class="rounded-lg bg-emerald-100 p-4 text-emerald-900">HTML</div>
  <div class="rounded-lg bg-emerald-100 p-4 text-emerald-900">CSS</div>
  <div class="rounded-lg bg-emerald-100 p-4 text-emerald-900">Tailwind</div>
</div>`,
    },
    "On a phone the three boxes stand under each other. From 640px there are two columns. From 1024px all three sit in one row.",
    { note: "The preview next to the editor is about 500px wide, which is less than `sm:`. So there you see the phone layout. Open the wide view of the editor, or make the browser window wider and narrower, to watch the breakpoints work." },

    { heading: "Show and hide" },
    "`hidden` is `display: none`. Together with a breakpoint it shows an element on some screens only.",
    {
      code: `<p class="hidden text-slate-700 md:block">You see this from 768px.</p>
<p class="text-slate-700 md:hidden">You see this below 768px.</p>`,
    },
    {
      table: [
        ["Classes", "Result"],
        ["`hidden md:block`", "Hidden on small screens, shown from `md`"],
        ["`md:hidden`", "Shown on small screens, hidden from `md`"],
        ["`hidden md:flex`", "The same as the first row, for a flex container"],
      ],
    },

    { heading: "Any class can change" },
    "A breakpoint works with every utility: direction, size, spacing, text.",
    {
      code: `<div class="flex flex-col gap-4 p-4 md:flex-row md:items-center md:p-8">
  <h2 class="text-2xl font-bold text-slate-900 md:text-4xl">Learn Tailwind</h2>
  <p class="text-slate-600">Small steps, real examples.</p>
</div>`,
    },
    "On a phone the title is above the text. From 768px they stand side by side, the title is bigger and the box has more padding.",

    { heading: "Up to a width: max-" },
    "Sometimes the rule is easier to say the other way round. Put `max-` in front of a breakpoint and the class works only below that width.",
    {
      table: [
        ["Class", "Works when the screen is"],
        ["`md:text-center`", "768px or wider"],
        ["`max-md:text-center`", "Narrower than 768px"],
        ["`md:max-lg:text-center`", "From 768px up to 1024px"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Thinking `sm:` means small screens. It means 640px and wider. For phones, use classes without a variant.",
        "Designing the desktop first and then undoing it with many `max-` classes. Start with the phone and add upwards.",
        "Writing `hidden md:block` on a flex container. `block` breaks the row. Write `hidden md:flex`.",
        "Forgetting the viewport tag in the `head` of a real page: `<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">`. Without it a phone shows the desktop layout, very small.",
      ],
    },
  ],
  code: `<!-- This preview is narrow. Use the wide view, or change the window width, and watch the badge. -->
<!-- Try: change sm:grid-cols-2 to sm:grid-cols-3. -->
<div class="bg-slate-50 p-4 md:p-8">
  <p class="mb-4 inline-block rounded-full bg-slate-900 px-3 py-1 text-sm font-semibold text-white">
    <span class="sm:hidden">Below sm: under 640px</span>
    <span class="hidden sm:inline md:hidden">sm: 640px or more</span>
    <span class="hidden md:inline lg:hidden">md: 768px or more</span>
    <span class="hidden lg:inline">lg: 1024px or more</span>
  </p>

  <div class="flex flex-col gap-2 md:flex-row md:items-baseline md:gap-4">
    <h2 class="text-2xl font-bold text-slate-900 md:text-4xl">Learn Tailwind</h2>
    <p class="text-slate-600">Small steps, real examples.</p>
  </div>

  <div class="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
    <div class="rounded-lg bg-emerald-100 p-4 font-medium text-emerald-900">HTML</div>
    <div class="rounded-lg bg-emerald-100 p-4 font-medium text-emerald-900">CSS</div>
    <div class="rounded-lg bg-emerald-100 p-4 font-medium text-emerald-900">Tailwind</div>
  </div>

  <p class="mt-4 text-sm text-slate-600 max-md:text-center">This line is centered below 768px only.</p>
</div>`,
  quiz: [
    ask("On which screens does `md:flex-row` work?", ["Only screens that are exactly 768px wide", "Screens narrower than 768px", "Screens that are 768px or wider"], 2, "A breakpoint variant works from its width up."),
    ask("What does mobile first mean in Tailwind?", ["Classes without a variant are for the smallest screen, and variants change things for bigger ones", "The site only works on phones", "You must write `sm:` before every class"], 0, "You start with the phone layout and add breakpoints for wider screens."),
    ask("Which classes hide an element on phones and show it from `md`?", ["`md:hidden`", "`hidden md:block`", "`block md:hidden`"], 1, "`hidden` works everywhere, then `md:block` shows the element again from 768px."),
    ask("What does `max-md:hidden` do?", ["Hides the element from 768px up", "Hides the element on every screen", "Hides the element below 768px"], 2, "`max-` turns the breakpoint around: the class works only below that width."),
  ],
};

export default lesson;
