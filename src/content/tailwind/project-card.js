import { ask } from "@/content/ask";

const lesson = {
  id: "project-card",
  title: "Project: a product card",
  minutes: 10,
  body: [
    { definition: "A product card is a small box that shows one thing you can buy: a picture, a name, a short text, a price and a button. In this project you build one from an empty `article` in four steps." },
    "Cards are everywhere: shops, course lists, news pages. This one uses what you know so far: spacing, colors, corners, flexbox, position, states and transitions. Nothing new is taught here. You put the pieces together.",
    {
      tree: ["article", ["picture", "drawing", "badge"], ["text area", "category", "name", "text", ["row", "price", "button"]]],
      caption: "The plan. Two parts under each other: the picture on top and the text area below. The last row holds the price and the button.",
    },

    { heading: "Step 1: the box and the picture" },
    "Start with the outside. `max-w-sm` keeps the card narrow, and `overflow-hidden` cuts the picture at the round corners. This project has no photo file, so the picture is a light green area with a small drawing made in SVG.",
    {
      code: `<article class="max-w-sm overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
  <div class="flex aspect-video items-center justify-center bg-emerald-100">
    <svg viewBox="0 0 64 64" class="size-24 text-emerald-700" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M14 24h30v18a10 10 0 0 1-10 10H24a10 10 0 0 1-10-10z" />
      <path d="M44 28h4a6 6 0 0 1 0 12h-4" />
      <path d="M22 10v6M30 8v8M38 10v6" />
    </svg>
  </div>
</article>`,
    },
    {
      table: [
        ["Classes", "Why"],
        ["`aspect-video`", "The picture area keeps the shape 16 to 9 at every width"],
        ["`flex items-center justify-center`", "Puts the drawing in the middle"],
        ["`size-24 text-emerald-700`", "The size of the drawing and, through `stroke=\"currentColor\"`, its color"],
        ["`aria-hidden=\"true\"`", "The drawing is decoration, so screen readers skip it"],
      ],
    },
    "You see a white card with round corners and a green area with a cup in it.",

    { heading: "Step 2: the badge" },
    "The badge sits in the top left corner of the picture. Make the picture area `relative` and the badge `absolute`. Add `relative` to the `div` and put the `span` as its last child.",
    {
      code: `<div class="relative flex aspect-video items-center justify-center bg-emerald-100">
  <!-- the svg from step 1 stays here -->
  <span class="absolute left-3 top-3 rounded-full bg-amber-300 px-2.5 py-0.5 text-xs font-semibold text-amber-950">New</span>
</div>`,
    },

    { heading: "Step 3: the text, the price and the button" },
    "The text area is a second `div` under the picture, with padding. Each line gets a size, a weight and a color. Small top margins such as `mt-1` and `mt-4` set the distance between the lines.",
    {
      code: `<div class="p-5">
  <p class="text-sm font-medium text-emerald-700">Kitchen</p>
  <h3 class="mt-1 text-lg font-semibold text-slate-900">Ceramic mug</h3>
  <p class="mt-1 text-sm text-slate-600">Holds 350 ml. Safe for the dishwasher.</p>

  <div class="mt-4 flex items-center justify-between gap-4">
    <p class="text-xl font-bold text-slate-900">Rs 1,200</p>
    <button class="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white">Add to cart</button>
  </div>
</div>`,
    },
    "`justify-between` pushes the price to the left side and the button to the right side. `items-center` lines them up in the middle.",
    {
      table: [
        ["Text", "Classes", "Role"],
        ["Kitchen", "`text-sm font-medium text-emerald-700`", "Small and colored: the category"],
        ["Ceramic mug", "`text-lg font-semibold text-slate-900`", "The biggest dark text: the name"],
        ["Holds 350 ml", "`text-sm text-slate-600`", "Quiet: the details"],
        ["Rs 1,200", "`text-xl font-bold text-slate-900`", "Strong: the price"],
      ],
    },

    { heading: "Step 4: states and motion" },
    "The card works, but it does not react. Add three things. The card rises a little under the mouse. The drawing grows with it, through `group`. The button gets a hover color, a pressed look and a focus outline.",
    {
      table: [
        ["Element", "Classes to add"],
        ["`article`", "`group transition duration-200 hover:-translate-y-1 hover:shadow-lg`"],
        ["`svg`", "`transition duration-200 group-hover:scale-110`"],
        ["`button`", "`cursor-pointer transition hover:bg-emerald-800 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700`"],
      ],
    },
    "For visitors who asked for less motion, `motion-reduce:` switches the movement off again. The colors still change, so the card still reacts.",
    {
      code: `<article class="group max-w-sm overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg motion-reduce:hover:translate-y-0">
  ...
</article>`,
    },
    "The finished card is in the editor below.",

    { heading: "Common mistakes" },
    {
      list: [
        "Forgetting `overflow-hidden` on the card. The corners of the picture area stay sharp and cover the round corners.",
        "Forgetting `relative` on the picture area. The badge then goes to the corner of the page or of another parent.",
        "Light gray text on white for the details. `text-slate-400` is too pale to read. `text-slate-600` is safe.",
        "Making a `div` look like a button. Use a real `button`: it works with the keyboard and takes focus by itself.",
      ],
    },
    { note: "To show three cards side by side, put them in `<div class=\"grid gap-6 sm:grid-cols-2 lg:grid-cols-3\">` and remove `max-w-sm` from the cards. The grid decides the width then." },
  ],
  code: `<!-- Try: change the product: name, text, price and the two emerald colors. -->
<!-- Try: remove overflow-hidden from the article and look at the top corners. -->
<div class="bg-slate-50 p-6">
  <article class="group mx-auto max-w-sm overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg motion-reduce:hover:translate-y-0">
    <div class="relative flex aspect-video items-center justify-center bg-emerald-100">
      <svg viewBox="0 0 64 64" class="size-24 text-emerald-700 transition duration-200 group-hover:scale-110 motion-reduce:group-hover:scale-100" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M14 24h30v18a10 10 0 0 1-10 10H24a10 10 0 0 1-10-10z" />
        <path d="M44 28h4a6 6 0 0 1 0 12h-4" />
        <path d="M22 10v6M30 8v8M38 10v6" />
      </svg>
      <span class="absolute left-3 top-3 rounded-full bg-amber-300 px-2.5 py-0.5 text-xs font-semibold text-amber-950">New</span>
    </div>

    <div class="p-5">
      <p class="text-sm font-medium text-emerald-700">Kitchen</p>
      <h3 class="mt-1 text-lg font-semibold text-slate-900">Ceramic mug</h3>
      <p class="mt-1 text-sm text-slate-600">Holds 350 ml. Safe for the dishwasher.</p>

      <div class="mt-4 flex items-center justify-between gap-4">
        <p class="text-xl font-bold text-slate-900">Rs 1,200</p>
        <button class="cursor-pointer rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-800 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700">
          Add to cart
        </button>
      </div>
    </div>
  </article>
</div>`,
  quiz: [
    ask("Why does the card have `overflow-hidden`?", ["To hide the text", "To cut the picture area at the round corners of the card", "To make the card scroll"], 1, "Without it the square corners of the picture area cover the round corners of the card."),
    ask("The badge has `absolute left-3 top-3`. What must its parent have?", ["`relative`", "`flex`", "`hidden`"], 0, "An absolute element is placed inside the nearest parent that has a position, such as `relative`."),
    ask("The drawing should grow when the mouse is anywhere over the card. Which classes do that?", ["`hover:scale-110` on the card", "`peer` on the card and `peer-hover:scale-110` on the drawing", "`group` on the card and `group-hover:scale-110` on the drawing"], 2, "`group` marks the parent and `group-hover:` lets a child react to it."),
    ask("Which classes put the price on the left and the button on the right of one row?", ["`grid grid-cols-1`", "`flex items-center justify-between`", "`block text-right`"], 1, "`justify-between` sends the two children to the two ends of the row."),
  ],
};

export default lesson;
