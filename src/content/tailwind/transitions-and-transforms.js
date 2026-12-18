import { ask } from "@/content/ask";

const lesson = {
  id: "transitions-and-transforms",
  title: "Transitions and transforms",
  minutes: 9,
  body: [
    { definition: "A transition makes a change of style happen smoothly over a short time. A transform moves, turns or resizes an element without pushing the elements around it." },
    "Without a transition a hover color jumps from one color to the other. With one, it fades. The two ideas work well together: a transform says where the element goes, and a transition makes the way there smooth.",
    {
      flow: [["Normal", "100% size"], ["On the way", "transition"], ["Mouse over", "hover:scale-105"]],
      caption: "`hover:scale-105` is the change. `transition` fills in the steps between the two looks, so the element grows and does not jump.",
    },

    { heading: "Syntax" },
    { syntax: "transition duration-300 ease-out hover:scale-105", language: "text" },
    {
      table: [
        ["Part", "What it means"],
        ["`transition`", "Changes on this element are smooth"],
        ["`duration-300`", "The change takes 300 milliseconds"],
        ["`ease-out`", "Fast at the start, slow at the end"],
        ["`hover:scale-105`", "The change itself: 5% bigger under the mouse"],
      ],
    },

    { heading: "Transitions" },
    "Put `transition` on the element itself, next to its normal classes. Then every state change is smooth, in both directions.",
    {
      code: `<button class="cursor-pointer rounded-lg bg-emerald-700 px-4 py-2 font-semibold text-white transition duration-300 hover:bg-emerald-900">
  Enroll
</button>`,
    },
    "Move the mouse over the button and the green fades to a darker green in 300 milliseconds. Move away and it fades back.",
    {
      table: [
        ["Class", "What it does"],
        ["`transition`", "Smooth colors, opacity, shadows and transforms. 150ms when you give no duration"],
        ["`transition-colors`", "Only colors"],
        ["`transition-opacity`", "Only opacity"],
        ["`transition-transform`", "Only scale, rotate and translate"],
        ["`transition-all`", "Every property that can change"],
        ["`duration-150`, `duration-300`, `duration-700`", "How long, in milliseconds. Any number works"],
        ["`delay-150`", "Waits 150ms before it starts"],
        ["`ease-linear`", "The same speed all the way"],
        ["`ease-in`", "Slow start, fast end"],
        ["`ease-out`", "Fast start, slow end"],
        ["`ease-in-out`", "Slow start and slow end"],
      ],
    },
    {
      chart: {
        x: [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100],
        series: [
          ["ease-linear", [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100]],
          ["ease-in", [0, 2, 7, 14, 22, 32, 44, 56, 70, 84, 100]],
          ["ease-out", [0, 30, 50, 64, 76, 84, 90, 95, 98, 99, 100]],
        ],
        xLabel: "time passed (%)",
        yLabel: "change done (%)",
      },
      caption: "`ease-out` does most of the change early, so the page feels quick. It is a good choice for hover effects.",
    },

    { heading: "Transforms" },
    {
      table: [
        ["Class", "What it does"],
        ["`scale-105`", "5% bigger. `scale-95` is 5% smaller, `scale-150` is one and a half times the size"],
        ["`rotate-45`", "Turns 45 degrees to the right"],
        ["`-rotate-6`", "A minus in front turns it the other way"],
        ["`translate-x-4`", "Moves 1rem to the right. The number is from the spacing scale"],
        ["`-translate-y-1`", "Moves 0.25rem up"],
        ["`origin-top-left`", "Scales and turns around the top left corner, not the middle"],
      ],
    },
    "A transformed element only looks different. The space it had in the layout stays the same, so nothing else on the page moves.",
    "This card rises a little and gets a bigger shadow under the mouse.",
    {
      code: `<div class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 ease-out hover:-translate-y-1 hover:shadow-lg">
  <h3 class="font-semibold text-slate-900">SQL</h3>
  <p class="text-sm text-slate-600">Ask questions to a database.</p>
</div>`,
    },
    "Transforms work with `group` too. Here the arrow slides to the right when the mouse is anywhere over the link.",
    {
      code: `<a href="#" class="group inline-flex items-center gap-2 font-semibold text-emerald-700">
  Next lesson
  <span class="transition-transform group-hover:translate-x-1">&rarr;</span>
</a>`,
    },
    "`active:scale-95` makes a button a little smaller while it is pressed. It feels like a real button going down.",
    {
      code: `<button class="cursor-pointer rounded-lg bg-slate-900 px-4 py-2 font-semibold text-white transition active:scale-95">
  Press me
</button>`,
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Writing `hover:transition`. The transition must be on the element all the time. If it is only there on hover, the way back is a jump.",
        "Writing `rotate--6` or `rotate-(-6)`. The minus goes at the very front: `-rotate-6`.",
        "Changing `w-`, `h-` or margins on hover to make something bigger. The elements around it jump. Use `scale-` or `translate-`.",
        "Long durations such as `duration-1000` for a hover. The page feels slow. Stay between 150 and 300.",
      ],
    },
    { note: "Some people get dizzy from movement and switch it off on their device. The next lesson shows `motion-reduce:`, which lets you respect that." },
  ],
  code: `<!-- Try: change duration-200 to duration-1000 and feel the difference. -->
<!-- Try: change hover:-translate-y-1 to hover:rotate-2 or hover:scale-105. -->
<div class="space-y-6 bg-slate-50 p-6">
  <div class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 ease-out hover:-translate-y-1 hover:shadow-lg">
    <h3 class="font-semibold text-slate-900">SQL</h3>
    <p class="text-sm text-slate-600">Ask questions to a database.</p>
    <a href="#" class="group mt-3 inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600">
      Next lesson
      <span class="transition-transform group-hover:translate-x-1">&rarr;</span>
    </a>
  </div>

  <div class="flex flex-wrap items-center gap-4">
    <button class="cursor-pointer rounded-lg bg-emerald-700 px-4 py-2 font-semibold text-white transition duration-300 hover:bg-emerald-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600">
      Fade
    </button>
    <button class="cursor-pointer rounded-lg bg-slate-900 px-4 py-2 font-semibold text-white transition active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900">
      Press me
    </button>
    <span class="inline-block rounded-md bg-amber-300 px-3 py-1 text-sm font-semibold text-amber-950 transition duration-300 hover:-rotate-6 hover:scale-110">
      New
    </span>
  </div>
</div>`,
  quiz: [
    ask("What does `duration-300` set?", ["How far the element moves", "How long the change takes: 300 milliseconds", "How long to wait before the change starts"], 1, "`duration-` is the length of the transition. Waiting is `delay-`."),
    ask("How do you turn an element 6 degrees to the left?", ["`-rotate-6`", "`rotate--6`", "`rotate-left-6`"], 0, "A minus at the front of the class makes the value negative."),
    ask("Why is `hover:transition` a mistake?", ["Tailwind has no such class", "It makes the transition too slow", "The transition is gone when the mouse leaves, so the way back jumps"], 2, "Keep `transition` on the element all the time so both directions are smooth."),
    ask("A card should look bigger on hover and nothing around it should move. Which class?", ["`hover:w-80`", "`hover:scale-105`", "`hover:m-4`"], 1, "A transform changes only how the element looks, not the space it takes in the layout."),
  ],
};

export default lesson;
