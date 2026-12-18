import { ask } from "@/content/ask";

const lesson = {
  id: "typography",
  title: "Text",
  minutes: 8,
  body: [
    { definition: "Text classes control how words look: their size, weight, line height, letter spacing, alignment and case." },
    "Tailwind removes the browser's default text styles. A heading and a paragraph look the same until you add classes. This gives you full control. It also means every heading needs a size and a weight from you.",
    {
      bars: [["text-xs", 12], ["text-sm", 14], ["text-base", 16], ["text-lg", 18], ["text-xl", 20], ["text-2xl", 24], ["text-3xl", 30], ["text-4xl", 36]],
      unit: "px",
      caption: "Text sizes at the normal browser setting. `text-base` is the size of normal text.",
    },

    { heading: "Size" },
    "The sizes go on up to `text-9xl`. Each size class also sets a line height that fits it.",
    {
      code: `<h1 class="text-3xl font-bold">Learning Hub</h1>
<p class="text-base">A normal paragraph.</p>
<p class="text-sm">A small note under it.</p>`,
    },
    "You see a large bold heading, a normal line and a smaller line.",

    { heading: "Weight and style" },
    {
      table: [
        ["Class", "CSS it makes"],
        ["`font-normal`", "`font-weight: 400`"],
        ["`font-medium`", "`font-weight: 500`"],
        ["`font-semibold`", "`font-weight: 600`"],
        ["`font-bold`", "`font-weight: 700`"],
        ["`italic`", "`font-style: italic`"],
        ["`underline`", "A line under the text"],
      ],
    },

    { heading: "Line height and letter spacing" },
    "`leading-` sets the line height: the distance from one line of text to the next. `tracking-` sets the letter spacing: the space between letters.",
    {
      table: [
        ["Class", "CSS it makes"],
        ["`leading-tight`", "`line-height: 1.25`"],
        ["`leading-normal`", "`line-height: 1.5`"],
        ["`leading-relaxed`", "`line-height: 1.625`"],
        ["`leading-6`", "`line-height: 1.5rem`. A number uses the spacing scale"],
        ["`tracking-tight`", "`letter-spacing: -0.025em`"],
        ["`tracking-wide`", "`letter-spacing: 0.025em`"],
        ["`tracking-widest`", "`letter-spacing: 0.1em`"],
      ],
    },
    {
      code: `<p class="leading-tight">Tight lines sit close together. This suits a big heading that wraps onto two lines.</p>
<p class="mt-4 leading-relaxed">Relaxed lines have more air between them. This suits a long paragraph that people read slowly.</p>
<p class="mt-4 text-xs font-semibold uppercase tracking-widest">New lesson</p>`,
    },
    "The first paragraph is dense and the second is airy. The last line is a small label in capital letters that are spread apart.",

    { heading: "Alignment and case" },
    {
      table: [
        ["Class", "What it does"],
        ["`text-left`, `text-center`, `text-right`", "Lines up the text on the left, in the middle or on the right"],
        ["`uppercase`", "Shows every letter as a capital"],
        ["`lowercase`", "Shows every letter small"],
        ["`capitalize`", "Makes the first letter of each word a capital"],
      ],
    },

    { heading: "Cutting long text" },
    "`truncate` keeps text on one line and ends it with three dots when it does not fit. `line-clamp-2` allows two lines and then cuts. Other numbers work too: `line-clamp-3` allows three lines.",
    {
      code: `<div class="w-64 p-3 bg-slate-100">
  <p class="truncate font-semibold">Muhammad Abdullah finished the Tailwind course</p>
  <p class="mt-1 line-clamp-2 text-sm">He completed every lesson in two weeks, solved all the challenges and built three small projects along the way.</p>
</div>`,
    },
    "The title stops with three dots at the edge of the box. The text under it stops after two lines.",

    { heading: "Common mistakes" },
    {
      list: [
        "Expecting `<h1>` to be big and bold by itself. Add classes such as `text-3xl font-bold`.",
        "Mixing up the three jobs of `text-`. `text-lg` is a size, `text-center` is an alignment and `text-slate-700` is a color.",
        "Putting `truncate` on a `<span>`. It needs a block with a limited width, such as a `<p>` inside a narrow box.",
        "Using `leading-none` on a paragraph. The lines touch each other and are hard to read.",
      ],
    },
    { note: "`text-lg/7` sets the size and the line height in one class. The number after the slash is a `leading-` value." },
  ],
  code: `<!-- Change text-2xl to text-4xl, and font-bold to font-medium. -->
<!-- Change line-clamp-2 to line-clamp-1, then remove it. -->
<div class="p-6 bg-slate-100">
  <article class="max-w-sm p-5 bg-white">
    <p class="text-xs font-semibold uppercase tracking-widest text-emerald-700">Karachi</p>
    <h2 class="mt-1 text-2xl font-bold leading-tight text-slate-900">A weekend by the sea</h2>
    <p class="mt-2 line-clamp-2 leading-relaxed text-slate-600">Sara Khan spent two days walking along the coast, eating grilled fish and watching the boats come in at sunset.</p>
    <p class="mt-3 text-right text-sm italic text-slate-600">3 minute read</p>
  </article>
</div>`,
  quiz: [
    ask("Which class makes text bold?", ["`text-bold`", "`font-bold`", "`weight-700`"], 1, "Weight classes start with `font-`."),
    ask("What does `leading-relaxed` change?", ["The letter spacing", "The font size", "The line height"], 2, "`leading-` classes set the distance between lines."),
    ask("What does `truncate` do?", ["Cuts text to one line that ends with three dots", "Removes the element", "Shrinks the text until it fits"], 0, "It hides what does not fit on one line and adds the dots."),
    ask("Which class spreads the letters further apart?", ["`leading-wide`", "`tracking-wide`", "`text-wide`"], 1, "`tracking-` classes set the letter spacing."),
  ],
};

export default lesson;
