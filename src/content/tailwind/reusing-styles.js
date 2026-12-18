import { ask } from "@/content/ask";

const lesson = {
  id: "reusing-styles",
  title: "Reusing styles without repeating",
  minutes: 9,
  body: [
    { definition: "Reusing styles means that a list of classes is written in one place and used in many. In a Tailwind project that place is usually a loop or a component, not a CSS class." },
    "Six cards on a page need the same classes. If you copy the list six times, a small change is six edits, and one day you will miss one. This lesson shows how to write the list one time, and three rules that keep class lists working.",
    {
      flow: [["Your files", "HTML, JSX"], ["Tailwind reads", "as plain text"], ["Full names found", "bg-emerald-600"], ["CSS", "only for those"]],
      caption: "Tailwind does not run your code. It reads your files like text and makes CSS for every complete class name it finds. Keep this picture in mind for the whole lesson.",
    },

    { heading: "A loop or a component" },
    "The examples here use JSX, the HTML-like code of React, where the attribute is named `className`. The idea is the same in every tool that builds pages from data. First a loop: the page shows three rows, but the list of classes exists one time.",
    {
      code: `const students = ["Muhammad Abdullah", "Sara Khan", "Omar Ali"];

<ul className="space-y-2">
  {students.map((name) => (
    <li key={name} className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-slate-700">
      {name}
    </li>
  ))}
</ul>`,
      language: "jsx",
    },
    "A component is a piece of page with a name. The classes live inside it, and every place that uses the component gets the same look.",
    {
      code: `function Button({ children }) {
  return (
    <button className="cursor-pointer rounded-lg bg-emerald-700 px-4 py-2 font-semibold text-white hover:bg-emerald-800">
      {children}
    </button>
  );
}

<Button>Save</Button>
<Button>Send</Button>`,
      language: "jsx",
    },
    "With plain HTML and no such tool, use the multi-cursor of your code editor to change all copies at once, or make a small class with `@apply` as in the last lesson.",

    { heading: "Rule 1: write complete class names" },
    "Tailwind looks for whole class names in your files. A name that your code glues together while the page runs is never in the file as a whole, so Tailwind makes no CSS for it.",
    {
      compare: [
        { title: "Does not work", tone: "bad", code: true, lines: ["\"bg-\" + color + \"-600\"", "`text-${size}`"] },
        { title: "Works", tone: "good", code: true, lines: ["green: \"bg-emerald-600\"", "amber: \"bg-amber-500\""] },
      ],
      caption: "On the left the full name appears nowhere. On the right every name is written out.",
    },
    "When a look depends on a value, keep the complete names in a small list and pick one. Joining two complete lists with `+` is fine. Building one name out of pieces is not.",
    {
      code: `const kinds = {
  primary: "bg-emerald-700 text-white hover:bg-emerald-800",
  quiet: "bg-slate-100 text-slate-800 hover:bg-slate-200",
  danger: "bg-red-700 text-white hover:bg-red-800",
};

function Button({ kind = "primary", children }) {
  return (
    <button className={"cursor-pointer rounded-lg px-4 py-2 font-semibold " + kinds[kind]}>
      {children}
    </button>
  );
}

<Button kind="danger">Delete</Button>`,
      language: "jsx",
    },

    { heading: "Rule 2: one class per property" },
    "Two classes that set the same property on one element are a conflict. The winner is the class that comes later in the CSS file Tailwind makes. The order in your `class` attribute does not matter.",
    {
      code: `<div class="bg-amber-100 p-2 p-8 text-amber-950">First box</div>
<div class="bg-amber-100 p-8 p-2 text-amber-950">Second box</div>`,
    },
    "Both boxes look the same: they get the padding of `p-8`. Turning the two classes around changes nothing. So do not add a class to cancel another one. Let your code choose which one goes in, as in `large ? \"p-8\" : \"p-2\"`.",

    { heading: "Rule 3: let a tool sort the classes" },
    "Long lists read better when the classes always come in the same order. Prettier is a tool that tidies code, and Tailwind has an official plugin for it that sorts every class list each time you save. Install both, then name the plugin in a file called `.prettierrc`. The second line of that file points to your CSS file, so the plugin knows your theme too.",
    { code: "npm install -D prettier prettier-plugin-tailwindcss", language: "terminal" },
    {
      code: `{
  "plugins": ["prettier-plugin-tailwindcss"],
  "tailwindStylesheet": "./src/style.css"
}`,
      language: "js",
    },
    {
      table: [
        ["When", "Class list"],
        ["Before", "`md:flex-row text-sm flex p-4 hover:shadow-lg flex-col bg-white rounded-xl gap-4`"],
        ["After", "`flex flex-col gap-4 rounded-xl bg-white p-4 text-sm hover:shadow-lg md:flex-row`"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Building a name from pieces, as in `\"text-\" + color + \"-700\"`. It works for colors you happened to use elsewhere and fails for the others, which is very confusing.",
        "Adding `p-8` after `p-2` and expecting the later one to win. Remove the one you do not want.",
        "Making a CSS class for every repeated list when the project has components. Then each style lives in two places.",
        "Sorting classes by hand. Everybody on the team sorts in a different way. The plugin puts layout first and classes with a variant last, and you do not have to learn its order.",
      ],
    },
  ],
  code: `<!-- Both boxes have p-2 and p-8, in a different order. They look the same. -->
<!-- Try: remove p-8 from the first box only. -->
<div class="space-y-4 bg-slate-50 p-6">
  <div class="rounded-lg bg-amber-100 p-2 p-8 text-amber-950">First box: p-2 p-8</div>
  <div class="rounded-lg bg-amber-100 p-8 p-2 text-amber-950">Second box: p-8 p-2</div>

  <!-- Three copies of one list. Try: change rounded-lg to rounded-full on all three. -->
  <!-- In a real project a loop or a component would hold this list one time. -->
  <ul class="space-y-2">
    <li class="rounded-lg border border-slate-200 bg-white px-4 py-2 text-slate-700">Muhammad Abdullah</li>
    <li class="rounded-lg border border-slate-200 bg-white px-4 py-2 text-slate-700">Sara Khan</li>
    <li class="rounded-lg border border-slate-200 bg-white px-4 py-2 text-slate-700">Omar Ali</li>
  </ul>
</div>`,
  quiz: [
    ask("Why does `\"bg-\" + color + \"-600\"` not work?", ["Tailwind has no `bg-` classes", "Tailwind only finds complete class names in your files", "The `+` sign is not allowed in JavaScript"], 1, "Tailwind reads your files as text. The full name never appears, so no CSS is made for it."),
    ask("An element has `class=\"p-8 p-2\"`. What decides which padding it gets?", ["The order of the rules in the CSS that Tailwind makes", "The class that is written last in the attribute", "The bigger number"], 0, "The order in the `class` attribute does not matter. Put only one of the two on the element."),
    ask("What does `prettier-plugin-tailwindcss` do?", ["It removes classes you do not use", "It makes the CSS file smaller", "It sorts the classes in every class list"], 2, "The plugin puts classes in one fixed order each time Prettier runs."),
    ask("Six cards need the same classes in a React project. What is the best place for the list?", ["Copied into all six cards", "Inside one component or loop", "In a new CSS file"], 1, "A loop or a component holds the list one time, so a change is one edit."),
  ],
};

export default lesson;
