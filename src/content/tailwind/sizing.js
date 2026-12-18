import { ask } from "@/content/ask";

const lesson = {
  id: "sizing",
  title: "Width and height",
  minutes: 7,
  body: [
    { definition: "Sizing classes set how wide and how tall an element is. `w-` sets the width, `h-` sets the height, and `size-` sets both at once." },
    "A block is normally as wide as its parent and as tall as its content. Sizing classes change that. You can give a fixed size, a share of the parent, or a limit.",
    {
      bars: [["w-1/4", 25], ["w-1/2", 50], ["w-3/4", 75], ["w-full", 100]],
      unit: "%",
      caption: "Fractions and `w-full` are a share of the parent's width.",
    },

    { syntax: "w-value    h-value    size-value\nmin-w-value    max-w-value\nmin-h-value    max-h-value" },
    {
      table: [
        ["Kind of value", "Example", "Meaning"],
        ["Number", "`w-16`", "Steps of `0.25rem`. This one is `4rem`"],
        ["Fraction", "`w-1/2`", "Half of the parent"],
        ["`full`", "`w-full`", "`100%` of the parent"],
        ["`screen`", "`h-screen`", "The height of the browser window"],
        ["`fit`", "`w-fit`", "As wide as the content"],
        ["`auto`", "`w-auto`", "The browser decides"],
      ],
    },

    { heading: "Fixed sizes" },
    {
      code: `<div class="w-32 h-16 bg-emerald-500"></div>
<div class="mt-2 size-16 bg-amber-400"></div>`,
    },
    "First a green box, `8rem` wide and `4rem` tall. Then an amber square, `4rem` on each side. `size-16` is short for `w-16 h-16`.",

    { heading: "A share of the parent" },
    {
      code: `<div class="w-1/2 p-2 bg-emerald-100">Half</div>
<div class="mt-2 w-3/4 p-2 bg-emerald-200">Three quarters</div>
<div class="mt-2 w-full p-2 bg-emerald-300">Full</div>`,
    },
    "Three bars, each wider than the one above. Make the window narrower and they keep the same shares.",

    { heading: "The whole screen" },
    "`h-screen` makes an element as tall as the browser window. `min-h-screen` means at least that tall, and taller when the content needs it. For the wrapper of a page, `min-h-screen` is the safer choice, because long content is not cut off.",

    { heading: "Limits: min and max" },
    "`max-w-` stops an element from growing past a width. `min-w-` and `min-h-` stop it from shrinking below a size. The one you will use most is `max-w-` with a size name, because very long lines of text are tiring to read.",
    { code: `<p class="max-w-md p-4 bg-slate-100">This paragraph gets narrower on a small screen, but it never grows wider than 28rem. A limit like this keeps long text comfortable to read.</p>` },
    {
      table: [
        ["Class", "Maximum width"],
        ["`max-w-xs`", "`20rem` (320 pixels)"],
        ["`max-w-sm`", "`24rem` (384 pixels)"],
        ["`max-w-md`", "`28rem` (448 pixels)"],
        ["`max-w-lg`", "`32rem` (512 pixels)"],
        ["`max-w-xl`", "`36rem` (576 pixels)"],
        ["`max-w-2xl`", "`42rem` (672 pixels)"],
        ["`max-w-5xl`", "`64rem` (1024 pixels)"],
        ["`max-w-full`", "`100%` of the parent"],
      ],
    },
    "`w-full max-w-md` is a common pair. The element fills its parent on a phone and stops at `28rem` on a big screen.",

    { heading: "Common mistakes" },
    {
      list: [
        "Writing `w-50` for 50 percent. `w-50` is 50 steps, which is `12.5rem`. Half is `w-1/2`.",
        "Using `h-full` when the parent has no height. A percentage height needs a parent with a set height, or it does nothing.",
        "Giving a box of text a fixed height such as `h-24`. Longer text spills out of the box. Let the content set the height, or use `min-h-24`.",
        "Using `w-screen` for a full-width section. It can be wider than the page and cause sideways scrolling. Use `w-full`.",
      ],
    },
    { note: "`size-` is handy for things that are square or round, such as icons and profile pictures: `size-10` is a `2.5rem` square." },
  ],
  code: `<!-- Change max-w-sm to max-w-xs, then to max-w-full. -->
<!-- Change w-2/3 on the green bar to w-1/4. -->
<div class="p-6 bg-slate-100">
  <div class="w-full max-w-sm p-4 bg-white border border-slate-300">
    <div class="size-12 bg-emerald-600"></div>
    <h2 class="mt-3 font-bold text-slate-900">Course progress</h2>
    <div class="mt-2 h-3 w-full bg-slate-200">
      <div class="h-3 w-2/3 bg-emerald-600"></div>
    </div>
    <p class="mt-2 text-sm text-slate-600">8 of 12 lessons done</p>
  </div>
</div>`,
  quiz: [
    ask("What does `size-10` set?", ["The font size", "The width and the height", "Only the width"], 1, "`size-` is short for the same `w-` and `h-` value."),
    ask("Which class makes an element half as wide as its parent?", ["`w-50`", "`w-half`", "`w-1/2`"], 2, "A fraction is a share of the parent. `w-50` is 50 steps."),
    ask("What does `max-w-md` do?", ["Stops the element from growing wider than `28rem`", "Makes it exactly `28rem` wide", "Sets a medium font size"], 0, "It is a limit. The element can still be narrower."),
    ask("How tall is an element with `h-screen`?", ["As tall as its parent", "As tall as the browser window", "As tall as its content"], 1, "`screen` means the window: `100vh`."),
  ],
};

export default lesson;
