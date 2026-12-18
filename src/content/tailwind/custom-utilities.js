import { ask } from "@/content/ask";

const lesson = {
  id: "custom-utilities",
  title: "@apply, @utility and components",
  minutes: 9,
  body: [
    { definition: "`@apply` puts utility classes inside a CSS rule of your own, so one class name such as `btn` can stand for a whole list. `@utility` adds a new utility class to Tailwind, for a CSS property that has no class yet." },
    "Most of the time you do not need either one. They are for two cases: a small piece of design that repeats in plain HTML, and a CSS property that Tailwind has no class for.",
    {
      flow: ["theme", "base", "components", "utilities"],
      caption: "Tailwind sorts its CSS into these layers. A later layer wins over an earlier one. So a utility in the HTML can still change a class from the components layer.",
    },

    { heading: "A component class with @apply" },
    { syntax: "@layer components {\n  .name {\n    @apply utility utility utility;\n  }\n}", language: "css" },
    {
      table: [
        ["Part", "What it means"],
        ["`@layer components`", "Puts the rule in the components layer, below the utilities"],
        ["`.name`", "A class name you choose"],
        ["`@apply`", "Copies the CSS of the utilities after it into this rule"],
      ],
    },
    {
      code: `<style type="text/tailwindcss">
  @layer components {
    .btn {
      @apply inline-block cursor-pointer rounded-lg bg-emerald-700 px-4 py-2 font-semibold text-white hover:bg-emerald-800;
    }
  }
</style>

<button class="btn">Save</button>
<button class="btn px-8">Save, but wider</button>
<button class="btn bg-slate-700 hover:bg-slate-900">Cancel</button>`,
    },
    "All three buttons share the look of `btn`. The second one is wider and the third one is gray, because the utilities `px-8` and `bg-slate-700` are in a later layer and win. Variants such as `hover:` work inside `@apply`.",

    { heading: "A new utility with @utility" },
    "Tailwind has no class for the CSS property `font-variant-caps`, which shows small letters as small capitals. `@utility` makes one.",
    { syntax: "@utility name {\n  property: value;\n}", language: "css" },
    {
      code: `<style type="text/tailwindcss">
  @utility small-caps {
    font-variant-caps: small-caps;
  }
</style>

<p class="small-caps text-lg text-slate-800">Muhammad Abdullah, Lahore</p>
<p class="text-lg text-slate-800 hover:small-caps">Move the mouse over me</p>`,
    },
    "The first line is in small capitals. The second line changes when the mouse is over it. A class made with `@utility` is a real utility, so every variant works with it: `hover:small-caps`, `md:small-caps`, `dark:small-caps`.",

    { heading: "Which one to use" },
    {
      table: [
        ["Question", "Class in `@layer components`", "`@utility`"],
        ["Made for", "A group of styles with one name, such as `btn` or `card`", "One job that has no class yet"],
        ["Variants in the HTML", "No. `hover:btn` does not exist", "Yes. `hover:small-caps` works"],
        ["A utility next to it", "Wins over it, so `btn px-8` is safe", "Conflicts with it when both set the same property"],
      ],
    },

    { heading: "When to make a class at all" },
    "A long list of classes in the HTML is not a problem by itself. It becomes one when the same list is copied to many places, because then a change must be made in all of them.",
    {
      compare: [
        { title: "Make a class", tone: "good", lines: ["Plain HTML, no components", "A small thing used on many pages: a button, an input", "HTML you cannot change, such as text from an editor"] },
        { title: "Do not make a class", tone: "bad", lines: ["The list is used one time", "Your project has components. Reuse the component", "Every part of the page. You are back to writing plain CSS"] },
      ],
    },
    "If you build with a tool that has components or loops, such as React, the list of classes is already written in one place. The next lesson is about that.",

    { heading: "Common mistakes" },
    {
      list: [
        "Using `@apply` for everything, with names like `card-title-wrapper`. You lose what Tailwind gives you: seeing the style where the HTML is.",
        "Writing `hover:btn` for a class from `@layer components`. In Tailwind 4 only classes made with `@utility` take variants.",
        "A wrong class after `@apply`, such as `@apply text-centre`. Tailwind stops with an error. Every word after `@apply` must be a real utility.",
        "Writing `@apply` in a normal `style` tag with the browser script. It needs `<style type=\"text/tailwindcss\">`.",
      ],
    },
    { note: "Keep component classes few and small. A project with `btn`, `input` and `badge` is fine. A project with two hundred of them is a CSS project again." },
  ],
  code: `<style type="text/tailwindcss">
  @layer components {
    /* Try: change rounded-lg to rounded-full. All three buttons follow. */
    .btn {
      @apply inline-block cursor-pointer rounded-lg bg-emerald-700 px-4 py-2 font-semibold text-white transition hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700;
    }
  }

  /* Try: change the value small-caps to all-small-caps. */
  @utility small-caps {
    font-variant-caps: small-caps;
  }
</style>

<div class="space-y-5 bg-slate-50 p-6">
  <div class="flex flex-wrap gap-3">
    <button class="btn">Save</button>
    <button class="btn px-8">Wider</button>
    <button class="btn bg-slate-700 hover:bg-slate-900">Cancel</button>
  </div>

  <p class="small-caps text-lg text-slate-800">Muhammad Abdullah, Lahore</p>
  <p class="text-lg text-slate-800 hover:small-caps">Move the mouse over me</p>
</div>`,
  quiz: [
    ask("What does `@apply` do?", ["It loads Tailwind", "It copies the CSS of utility classes into your own CSS rule", "It adds a new breakpoint"], 1, "After `@apply` you list utilities, and their CSS goes into the rule."),
    ask("You need `hover:` to work with your own class in the HTML. How do you make the class?", ["With `@utility`", "With `@layer components`", "With `@import`"], 0, "Only classes made with `@utility` work with variants."),
    ask("A button has `class=\"btn px-8\"`, and `btn` is in `@layer components` with `px-4`. Which padding does it get?", ["`px-4`, because `btn` is first", "Both are added: 12 steps", "`px-8`, because utilities come after components"], 2, "The utilities layer is later than the components layer, so the utility wins."),
    ask("When is a component class a good idea?", ["For a list of classes used one time", "For a small thing repeated on many pages of plain HTML", "For every element on the page"], 1, "A class helps when the same list would be copied to many places and there is no component to hold it."),
  ],
};

export default lesson;
