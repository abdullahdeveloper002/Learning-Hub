import { ask } from "@/content/ask";

const lesson = {
  id: "layout-helpers",
  title: "Overflow, aspect ratio and object fit",
  minutes: 8,
  body: [
    { definition: "Overflow classes decide what happens when content is bigger than its box. Aspect ratio classes keep a box in a fixed shape. Object fit classes decide how a picture fills its box." },
    "These are small helpers, but most real pages need them. This lesson also shows the page container: three classes that keep the content of a page centered.",

    { heading: "Overflow" },
    {
      table: [
        ["Class", "What happens to content that does not fit"],
        ["`overflow-visible`", "It spills out of the box. This is the default"],
        ["`overflow-hidden`", "It is cut off"],
        ["`overflow-auto`", "The box scrolls, and only when it needs to"],
        ["`overflow-x-auto`", "The box scrolls sideways when it needs to"],
        ["`overflow-y-auto`", "The box scrolls up and down when it needs to"],
      ],
    },
    {
      code: `<div class="h-24 overflow-y-auto p-3 border border-slate-400">
  <p>Line 1</p>
  <p>Line 2</p>
  <p>Line 3</p>
  <p>Line 4</p>
  <p>Line 5</p>
  <p>Line 6</p>
</div>`,
    },
    "The box is `6rem` tall, which is too small for six lines. You reach the rest by scrolling inside the box.",
    {
      code: `<div class="flex gap-3 overflow-x-auto p-3 bg-slate-100">
  <div class="w-40 shrink-0 p-4 bg-white">Monday</div>
  <div class="w-40 shrink-0 p-4 bg-white">Tuesday</div>
  <div class="w-40 shrink-0 p-4 bg-white">Wednesday</div>
  <div class="w-40 shrink-0 p-4 bg-white">Thursday</div>
  <div class="w-40 shrink-0 p-4 bg-white">Friday</div>
</div>`,
    },
    "Five cards in one row. The row is wider than the box, so the box scrolls sideways and the page does not.",

    { heading: "Aspect ratio" },
    "An aspect ratio is the width of a box compared to its height. `aspect-video` is 16 to 9, the shape of most videos. `aspect-square` is 1 to 1. Give the box a width, and the height follows.",
    {
      code: `<div class="flex items-start gap-3">
  <div class="aspect-square w-24 bg-emerald-500"></div>
  <div class="aspect-video w-48 bg-amber-400"></div>
</div>`,
    },
    "A green square beside a wide amber box. Neither has a height class. Other ratios are written as a fraction, such as `aspect-3/2`.",

    { heading: "Object fit" },
    "A picture has its own shape. When `w-` and `h-` classes force it into a box of another shape, it gets squashed. Object fit classes fix that. They work on `<img>` and `<video>` elements.",
    {
      compare: [
        { title: "No class", tone: "bad", lines: ["The picture is stretched to the box.", "A circle becomes an oval."] },
        { title: "object-cover", tone: "good", lines: ["Keeps its shape and fills the box.", "The parts that do not fit are cut off."] },
        { title: "object-contain", lines: ["Keeps its shape and stays whole.", "Empty space is left at two sides."] },
      ],
      caption: "`object-cover` is the usual choice for photos in cards.",
    },
    { syntax: `<img class="h-40 w-full object-cover" src="photo.jpg" alt="What the photo shows">` },
    "The image needs a box to fill, so give it a width and a height, or a width and an aspect class. `object-top` and `object-bottom` choose which part stays visible when the picture is cut.",

    { heading: "A centered page container" },
    "Text that runs from one edge of a wide screen to the other is hard to read. A container limits the width of the content and centers it. The code example uses `max-w-xs` in place of `max-w-5xl`, so that you can see the centering in a small preview.",
    {
      layers: ["full-width section", "mx-auto max-w-5xl", "px-4", "content"],
      caption: "The colored section is as wide as the screen. The content inside it stays in the middle.",
    },
    {
      table: [
        ["Class", "Its job in the container"],
        ["`max-w-5xl`", "The content never gets wider than `64rem`"],
        ["`mx-auto`", "The free space is shared left and right, so the content is centered"],
        ["`px-4`", "On a small screen the text keeps `1rem` away from the edges"],
      ],
    },
    {
      code: `<div class="bg-slate-100">
  <div class="mx-auto max-w-xs px-4 py-6">
    <h1 class="text-2xl font-bold">My page</h1>
    <p class="mt-2">The gray area is full width. This text stays in the middle.</p>
  </div>
</div>`,
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Using `overflow-hidden` on a box with a fixed height and important text. The extra text is cut off and nobody can reach it. Use `overflow-auto`.",
        "Adding a height such as `h-40` to an element that has `aspect-video`. With a width and a height both set, the ratio is ignored.",
        "Using `object-cover` on a `<div>`. It only works on pictures and videos.",
        "Expecting the class `container` to center the content. It only sets a maximum width. Write `mx-auto max-w-5xl px-4`.",
      ],
    },
    { note: "Put `overflow-x-auto` on a box around a wide table. On a phone only the table scrolls sideways, and the rest of the page stays still." },
  ],
  code: `<!-- Change object-cover to object-contain, then remove it. -->
<!-- Change aspect-video to aspect-square. -->
<!-- The long src is a small drawing stored in the page. In your project, write a file name such as photo.jpg. -->
<div class="bg-slate-100">
  <div class="mx-auto max-w-xs px-4 py-6">
    <div class="overflow-hidden rounded-xl bg-white shadow-md">
      <img class="aspect-video w-full object-cover" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect width='200' height='200' fill='%23fde68a'/%3E%3Ccircle cx='100' cy='100' r='90' fill='%23047857'/%3E%3C/svg%3E" alt="A green circle on a yellow square">
      <div class="p-4">
        <h2 class="font-bold text-slate-900">Card with a picture</h2>
        <div class="mt-2 h-16 overflow-y-auto text-sm text-slate-600">
          <p>This text is longer than its box. The box has a fixed height and overflow-y-auto, so you can scroll inside it to read the rest. Nothing is cut off and the card keeps its size.</p>
        </div>
      </div>
    </div>
  </div>
</div>`,
  quiz: [
    ask("Which class lets a box scroll sideways only when it needs to?", ["`overflow-hidden`", "`overflow-x-auto`", "`scroll-x`"], 1, "`x` is the horizontal direction and `auto` means only when needed."),
    ask("What shape does `aspect-video` give a box?", ["16 to 9", "1 to 1", "4 to 3"], 0, "16 to 9 is the shape of most videos."),
    ask("What does `object-cover` do to an image?", ["Stretches it to the box", "Shows it whole with empty space", "Fills the box and cuts off what does not fit"], 2, "The picture keeps its shape, so some of it is cut."),
    ask("Which classes make a centered page container?", ["`mx-auto max-w-5xl px-4`", "`text-center w-full`", "`absolute inset-0`"], 0, "A maximum width, automatic side margins and a little side padding."),
  ],
};

export default lesson;
