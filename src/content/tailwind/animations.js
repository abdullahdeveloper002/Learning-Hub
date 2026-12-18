import { ask } from "@/content/ask";

const lesson = {
  id: "animations",
  title: "Animations",
  minutes: 9,
  body: [
    { definition: "An animation is movement that runs by itself, again and again, without a hover or a click. Tailwind has four ready-made animations, and you can add your own." },
    "A transition needs a change of state to start. An animation does not. That makes it right for things that must show the page is alive: a spinner while data loads, a dot for a new message.",
    {
      bars: [["animate-spin", 1], ["animate-ping", 1], ["animate-pulse", 2], ["animate-bounce", 1]],
      unit: "s",
      caption: "How long one round of each animation takes. All four repeat forever.",
    },

    { heading: "The four animations" },
    {
      table: [
        ["Class", "What it does", "Good for"],
        ["`animate-spin`", "Turns a full circle at a steady speed", "A loading spinner"],
        ["`animate-ping`", "Grows to double size and fades out", "A dot that asks for attention"],
        ["`animate-pulse`", "Fades to half and back", "A gray placeholder while content loads"],
        ["`animate-bounce`", "Jumps up and down", "An arrow that says scroll down"],
      ],
    },
    "A spinner is a circle with a border on three sides. The fourth side is transparent, so you can see it turn.",
    {
      code: `<button disabled class="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 font-semibold text-white">
  <span class="size-4 animate-spin rounded-full border-2 border-white border-t-transparent"></span>
  Saving
</button>`,
    },
    "For a ping, use two dots on top of each other. The back one grows and fades. The front one stays, so there is always a dot to see.",
    {
      code: `<span class="relative flex size-3">
  <span class="absolute inline-flex size-full animate-ping rounded-full bg-amber-400"></span>
  <span class="relative inline-flex size-3 rounded-full bg-amber-500"></span>
</span>`,
    },
    "A placeholder, often called a skeleton, shows gray shapes where the text will be. `animate-pulse` on the parent fades them all together.",
    {
      code: `<div class="animate-pulse space-y-3">
  <div class="h-4 w-1/2 rounded bg-slate-300"></div>
  <div class="h-4 rounded bg-slate-300"></div>
  <div class="h-4 w-5/6 rounded bg-slate-300"></div>
</div>`,
    },

    { heading: "Respect reduced motion" },
    "Some people feel sick from movement on a screen. Their device has a setting named reduce motion. Two variants read that setting.",
    {
      table: [
        ["Variant", "The class works when"],
        ["`motion-safe:`", "The visitor did not ask for less motion"],
        ["`motion-reduce:`", "The visitor asked for less motion"],
      ],
    },
    {
      code: `<p class="motion-safe:animate-bounce">Scroll down</p>

<span class="size-4 animate-spin rounded-full border-2 border-emerald-600 border-t-transparent motion-reduce:animate-none"></span>`,
    },
    "The first line bounces only for visitors who are fine with motion. The second one spins for everybody, except visitors who asked for less motion. Both ways are correct. Choose the one that is shorter to write.",

    { heading: "Your own animation" },
    "An animation has two parts in CSS: `@keyframes` describe the steps, and the `animation` property plays them. In Tailwind 4 you write both inside `@theme`, in a variable whose name starts with `--animate-`. Tailwind then makes a class with the same name.",
    {
      flow: [["@keyframes wiggle", "the steps"], ["--animate-wiggle", "name and speed"], ["animate-wiggle", "the new class"]],
      caption: "The word after `--animate-` becomes the word after `animate-`.",
    },
    {
      code: `@import "tailwindcss";

@theme {
  --animate-wiggle: wiggle 0.6s ease-in-out infinite;

  @keyframes wiggle {
    0%, 100% { rotate: -4deg; }
    50% { rotate: 4deg; }
  }
}`,
      language: "css",
    },
    {
      table: [
        ["Part", "What it means"],
        ["`--animate-wiggle`", "Creates the class `animate-wiggle`"],
        ["`wiggle`", "The name of the keyframes to play"],
        ["`0.6s`", "One round takes 0.6 seconds"],
        ["`ease-in-out`", "Slow at both ends"],
        ["`infinite`", "Repeat forever"],
      ],
    },
    "Now `animate-wiggle` is a class like the four built-in ones. It also takes variants, for example `hover:animate-wiggle` or `motion-safe:animate-wiggle`. The editor below has this animation ready: a yellow label that tips left and right without stopping.",

    { heading: "Common mistakes" },
    {
      list: [
        "A spinner with the same border color on all four sides. It turns, but nobody can see it. Make one side transparent.",
        "Putting `animate-ping` on the only dot. The dot fades away and comes back. Use two dots.",
        "Giving the keyframes one name and using another name in `--animate-`. The class exists but nothing moves.",
        "Animating many things at the same time. Movement pulls the eye, so keep it for the one thing that matters.",
      ],
    },
    { note: "A spinner alone says nothing to a screen reader. Put text next to it, such as Saving, as in the first example." },
  ],
  code: `<style type="text/tailwindcss">
  @theme {
    /* Try: change 0.6s to 2s, or -4deg and 4deg to bigger numbers. */
    --animate-wiggle: wiggle 0.6s ease-in-out infinite;

    @keyframes wiggle {
      0%, 100% { rotate: -4deg; }
      50% { rotate: 4deg; }
    }
  }
</style>

<!-- Try: move animate-spin, animate-pulse or animate-bounce to another element. -->
<div class="space-y-6 bg-slate-50 p-6">
  <div class="flex flex-wrap items-center gap-6">
    <button disabled class="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 font-semibold text-white">
      <span class="size-4 animate-spin rounded-full border-2 border-white border-t-transparent motion-reduce:animate-none"></span>
      Saving
    </button>

    <span class="inline-flex items-center gap-2 text-sm text-slate-700">
      <span class="relative flex size-3">
        <span class="absolute inline-flex size-full animate-ping rounded-full bg-amber-400 motion-reduce:animate-none"></span>
        <span class="relative inline-flex size-3 rounded-full bg-amber-500"></span>
      </span>
      2 new messages
    </span>

    <span class="inline-block animate-wiggle rounded-md bg-amber-300 px-3 py-1 text-sm font-semibold text-amber-950 motion-reduce:animate-none">New</span>
  </div>

  <div class="animate-pulse space-y-3 rounded-xl border border-slate-200 bg-white p-5 motion-reduce:animate-none">
    <div class="h-4 w-1/2 rounded bg-slate-300"></div>
    <div class="h-4 rounded bg-slate-300"></div>
    <div class="h-4 w-5/6 rounded bg-slate-300"></div>
  </div>

  <p class="text-center text-sm font-medium text-slate-600 motion-safe:animate-bounce">Scroll down</p>
</div>`,
  quiz: [
    ask("Which animation fits a loading spinner?", ["`animate-bounce`", "`animate-spin`", "`animate-ping`"], 1, "`animate-spin` turns the element in a full circle, again and again."),
    ask("When does `motion-reduce:animate-none` stop the animation?", ["When the visitor's device asks for less motion", "On phones", "After one round"], 0, "`motion-reduce:` reads the reduce motion setting of the device."),
    ask("In `@theme` you write `--animate-wiggle: wiggle 0.6s ease-in-out infinite;`. Which class can you use now?", ["`wiggle`", "`animation-wiggle`", "`animate-wiggle`"], 2, "The part after `--animate-` becomes the part after `animate-`."),
    ask("What is the difference between a transition and an animation?", ["A transition needs a change of state to start. An animation runs by itself", "A transition is slower", "There is none"], 0, "A transition plays between two states, such as normal and hover. An animation needs no trigger."),
  ],
};

export default lesson;
