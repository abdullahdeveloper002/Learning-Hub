import { ask } from "@/content/ask";

const lesson = {
  id: "display-and-position",
  title: "Display and position",
  minutes: 8,
  body: [
    { definition: "Display classes decide how an element takes part in the page: on its own line, inside a line of text, or not at all. Position classes take an element out of its normal place and put it at an exact spot." },
    "You know both from the CSS course as the `display` and `position` properties. In Tailwind the class name is usually the CSS value itself: `block`, `hidden`, `absolute`.",

    { heading: "Display" },
    {
      table: [
        ["Class", "CSS it makes", "What happens"],
        ["`block`", "`display: block`", "Starts on a new line and fills the row"],
        ["`inline`", "`display: inline`", "Sits inside the text. Width and height are ignored"],
        ["`inline-block`", "`display: inline-block`", "Sits inside the text, and accepts a width and a height"],
        ["`hidden`", "`display: none`", "Removed from the page. Takes no space"],
        ["`flex`, `grid`", "`display: flex`, `display: grid`", "The next two lessons"],
      ],
    },
    {
      code: `<span class="block p-2 bg-emerald-100">A span made block</span>
<span class="inline-block w-28 p-2 mt-2 bg-amber-100">inline-block</span>
<span class="inline-block w-28 p-2 mt-2 bg-amber-200">inline-block</span>
<p class="hidden">You cannot see this line.</p>`,
    },
    "The green span fills the whole row. The two amber spans sit side by side, each `7rem` wide. The last paragraph does not appear at all.",
    "`invisible` is different from `hidden`. The element cannot be seen, but its empty space stays.",

    { heading: "Position" },
    {
      compare: [
        { title: "relative", lines: ["Stays in its normal place.", "Becomes the anchor for `absolute` children."] },
        { title: "absolute", lines: ["Leaves the normal flow.", "Is placed against the nearest positioned parent."] },
        { title: "fixed", lines: ["Is placed against the browser window.", "Stays there when the page scrolls."] },
      ],
      caption: "`sticky` is a mix: the element scrolls normally, then stays at the edge you choose. `static` is the default.",
    },
    "A positioned element is moved with `top-`, `right-`, `bottom-` and `left-` classes. They use the spacing scale and can be negative.",
    {
      table: [
        ["Class", "CSS it makes"],
        ["`top-2`", "`top: 0.5rem`"],
        ["`right-0`", "`right: 0`"],
        ["`-top-2`", "`top: -0.5rem`, so above the top edge"],
        ["`left-1/2`", "`left: 50%`"],
        ["`inset-0`", "All four sides `0`. The element covers its parent"],
        ["`inset-x-0`", "Left and right `0`"],
      ],
    },
    {
      code: `<div class="relative inline-block p-4 bg-slate-200 rounded-lg">
  Inbox
  <span class="absolute -top-2 -right-2 px-2 rounded-full bg-emerald-700 text-sm text-white">3</span>
</div>`,
    },
    "A gray box with a small green badge on its top right corner. The parent is `relative`, so the badge is placed against the box and not against the page.",

    { heading: "Covering the parent and z-index" },
    "When positioned elements overlap, the one with the higher `z-` number is in front. `z-10` means `z-index: 10`. Common values are `z-0`, `z-10`, `z-20` and so on up to `z-50`.",
    {
      code: `<div class="relative h-32 bg-amber-300">
  <div class="absolute inset-0 bg-black/50"></div>
  <p class="absolute bottom-2 left-4 z-10 font-bold text-white">Text on top</p>
</div>`,
    },
    "The amber box looks dark, because a see-through black layer covers all of it. That is the work of `inset-0`. The white text has `z-10`, so it sits in front of the layer.",

    { heading: "Sticky and fixed" },
    {
      code: `<div class="h-40 overflow-y-auto border border-slate-400">
  <h2 class="sticky top-0 p-2 bg-emerald-700 font-bold text-white">Students</h2>
  <p class="p-2">Muhammad Abdullah</p>
  <p class="p-2">Sara Khan</p>
  <p class="p-2">Omar Ali</p>
  <p class="p-2">Ayesha Malik</p>
  <p class="p-2">Scroll inside this box.</p>
  <p class="p-2">The heading stays at the top.</p>
</div>`,
    },
    "The box scrolls, and the green heading stays at its top edge. `overflow-y-auto` makes the box scroll. A later lesson covers it.",
    "`fixed` works against the window. `fixed bottom-4 right-4` keeps a button in the corner of the screen while the page scrolls.",

    { heading: "Common mistakes" },
    {
      list: [
        "Using `absolute` without `relative` on the parent. The element is then placed against the page and lands in an unexpected spot.",
        "Using `sticky` without an edge. Add `top-0`, or it never sticks.",
        "Adding `z-10` to an element that is not positioned. `z-` classes need a position class, or a parent that is flex or grid.",
        "Putting two display classes on one element, such as `hidden flex`. Only one of them can win.",
      ],
    },
    { note: "You will often see `hidden md:block`. It means: hidden on small screens, shown from medium screens up. The lesson about responsive design explains it." },
  ],
  code: `<!-- Move the badge: change -top-2 -right-2 to -bottom-2 -left-2. -->
<!-- Add the class hidden to the badge. Then try invisible in its place. -->
<div class="p-8 bg-slate-100">
  <div class="relative inline-block px-5 py-3 bg-white text-slate-900 border border-slate-300 rounded-lg">
    Messages
    <span class="absolute -top-2 -right-2 px-2 rounded-full bg-emerald-700 text-sm text-white">3</span>
  </div>

  <div class="relative mt-6 h-32 bg-amber-300 rounded-lg">
    <div class="absolute inset-0 bg-black/50 rounded-lg"></div>
    <p class="absolute bottom-3 left-4 z-10 font-bold text-white">Lahore at night</p>
  </div>
</div>`,
  quiz: [
    ask("What does `hidden` do?", ["Makes the element see-through", "Sets `display: none`", "Moves it off the screen"], 1, "The element is removed from the page and takes no space."),
    ask("An `absolute` element is placed against what?", ["The nearest positioned parent", "Always the browser window", "The element before it"], 0, "That is why the parent usually gets `relative`."),
    ask("What does `inset-0` set?", ["Only `top: 0`", "A margin of 0", "`top`, `right`, `bottom` and `left` to 0"], 2, "With all four sides at 0, the element covers its parent."),
    ask("Two positioned elements overlap. Which one is in front?", ["The one with `z-10`", "The one with `z-20`", "The one with more classes"], 1, "The higher `z-index` is in front."),
  ],
};

export default lesson;
