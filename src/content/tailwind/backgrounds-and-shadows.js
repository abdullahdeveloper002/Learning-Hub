import { ask } from "@/content/ask";

const lesson = {
  id: "backgrounds-and-shadows",
  title: "Backgrounds, shadows and opacity",
  minutes: 7,
  body: [
    { definition: "A background color fills an element. A shadow is a soft dark edge that makes an element look raised above the page. Opacity makes a whole element see-through." },
    "Together they create depth. A white card with a small shadow on a light gray page looks like a separate sheet of paper, even with no border.",
    {
      layers: ["page: slate-100", "card: white", "button: emerald"],
      caption: "Each layer has its own background. The strongest color is kept for the smallest, most important part.",
    },

    { heading: "Backgrounds for sections and cards" },
    "Give the page a quiet background such as `bg-slate-100`. Put the content on `bg-white` cards. Keep a strong color for the one thing that matters most.",
    {
      code: `<section class="p-6 bg-slate-100">
  <div class="p-4 bg-white">
    <h2 class="font-bold">Plain card</h2>
    <p class="mt-1">White on light gray.</p>
  </div>
  <div class="mt-4 p-4 bg-emerald-700 text-white">
    <h2 class="font-bold">Strong card</h2>
    <p class="mt-1">For the one thing people should notice.</p>
  </div>
</section>`,
    },
    "A light gray area with two cards. The white one is calm. The green one pulls the eye.",

    { heading: "Shadows" },
    {
      table: [
        ["Class", "How it looks", "Often used for"],
        ["`shadow-xs`", "Hard to see", "Inputs and small buttons"],
        ["`shadow-sm`", "Soft", "Cards"],
        ["`shadow-md`", "Clear", "Cards that should stand out"],
        ["`shadow-lg`", "Large", "Menus that open over the page"],
        ["`shadow-xl`", "Very large", "Dialog boxes"],
        ["`shadow-none`", "No shadow", "Removing a shadow"],
      ],
    },
    {
      code: `<div class="p-6 bg-slate-100">
  <div class="p-4 bg-white rounded-lg shadow-xs">shadow-xs</div>
  <div class="mt-5 p-4 bg-white rounded-lg shadow-md">shadow-md</div>
  <div class="mt-5 p-4 bg-white rounded-lg shadow-xl">shadow-xl</div>
</div>`,
    },
    "Three white cards. Each one seems to float higher above the page than the one before.",
    "A shadow needs a background color on the same element. Without one the box is see-through, and you only see a dark edge around nothing.",

    { heading: "Opacity" },
    "`opacity-50` makes the whole element half see-through: its background, its text and everything inside it. The number is a percentage from 0 to 100.",
    {
      code: `<button class="px-4 py-2 rounded-lg bg-emerald-700 text-white">Save</button>
<button class="ml-3 px-4 py-2 rounded-lg bg-emerald-700 text-white opacity-50" disabled>Saving</button>`,
    },
    "The second button is faded. This is a common look for a button that cannot be pressed right now.",
    {
      compare: [
        { title: "opacity-50", lines: ["Fades the whole element.", "The text and the children fade too."] },
        { title: "bg-black/50", tone: "good", lines: ["Fades only the background color.", "The text stays fully visible."] },
      ],
      caption: "To fade one color, use the slash from the Colors lesson. To fade everything, use `opacity-`.",
    },
    {
      code: `<div class="p-4 bg-amber-300">
  <p class="p-3 bg-black text-white opacity-50">opacity-50: the text fades too</p>
  <p class="mt-3 p-3 bg-black/50 text-white">bg-black/50: the text stays clear</p>
</div>`,
    },
    "In the first bar the white text looks dull, because it is half see-through as well. In the second bar only the black is see-through.",

    { heading: "Common mistakes" },
    {
      list: [
        "Using version 3 names. The small shadow that old tutorials call `shadow-sm` is `shadow-xs` in version 4, and their plain `shadow` is now `shadow-sm`.",
        "Putting a shadow on an element that has no background.",
        "Using `opacity-50` to make a card's background lighter. The text fades too. Use a lighter shade, or a slash such as `bg-white/50`.",
        "Using `opacity-0` to remove something. It cannot be seen, but it still takes space and can still be clicked.",
      ],
    },
    { note: "A border and a shadow do the same job: they separate a card from the page. One of them is usually enough." },
  ],
  code: `<!-- Change shadow-md to shadow-xs, then to shadow-xl. -->
<!-- Change opacity-50 to opacity-100, then to opacity-20. -->
<div class="p-8 bg-slate-100">
  <div class="max-w-xs p-5 bg-white rounded-xl shadow-md">
    <h2 class="font-bold text-slate-900">Pro plan</h2>
    <p class="mt-1 text-slate-600">All courses and all challenges.</p>
    <button class="mt-4 px-4 py-2 rounded-lg bg-emerald-700 text-white shadow-sm">Choose</button>
    <button class="mt-4 ml-2 px-4 py-2 rounded-lg bg-slate-200 text-slate-900 opacity-50" disabled>Sold out</button>
  </div>
</div>`,
  quiz: [
    ask("Which of these shadows is the smallest?", ["`shadow-lg`", "`shadow-xs`", "`shadow-md`"], 1, "The sizes grow from `xs` through `sm`, `md` and `lg` to `xl`."),
    ask("What does `opacity-50` fade?", ["Only the background", "Only the text", "The whole element and everything inside it"], 2, "Opacity works on the element as a whole."),
    ask("How do you make only a background half see-through?", ["`bg-black/50`", "`opacity-50`", "`bg-half`"], 0, "A slash after a color changes that one color only."),
    ask("What does an element need for its shadow to look right?", ["A border", "A background color", "A fixed height"], 1, "Without a background the box is see-through and only the shadow's edge shows."),
  ],
};

export default lesson;
