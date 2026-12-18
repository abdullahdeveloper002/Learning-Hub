import { ask } from "@/content/ask";

const lesson = {
  id: "states",
  title: "Hover, focus and other states",
  minutes: 9,
  body: [
    { definition: "A variant is a word with a colon that you put in front of a utility class, such as `hover:`. The class then works only in that state, for example only while the mouse is over the element." },
    "You have seen this already as a prefix that adds a condition. Variant is its real name. In CSS you write a second rule, `.button:hover { ... }`. In Tailwind the state goes into the class name, so the normal look and the hover look sit next to each other in the HTML.",
    {
      flow: [["Normal", "bg-emerald-700"], ["Mouse over", "hover:"], ["Pressed", "active:"], ["Switched off", "disabled:"]],
      caption: "One button, four states. Each state has its own classes, and each of those classes starts with the name of the state.",
    },

    { syntax: "variant:utility\n\nhover:bg-emerald-800", language: "text" },
    {
      table: [
        ["Part", "What it means"],
        ["`hover`", "The variant: when the class should work"],
        ["`:`", "Joins the variant and the class. No spaces"],
        ["`bg-emerald-800`", "Any utility class you already know"],
      ],
    },
    "A variant belongs to one class only. For two changes on hover, write the variant twice: `hover:bg-emerald-800 hover:text-white`.",

    { heading: "Hover, focus, active and disabled" },
    "The first button gets darker under the mouse and darker again while you press it. Press the Tab key and a green outline shows where the keyboard is. The second button is switched off, so it looks pale and does not react.",
    {
      code: `<button class="cursor-pointer rounded-lg bg-emerald-700 px-4 py-2 font-semibold text-white hover:bg-emerald-800 active:bg-emerald-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700">
  Save
</button>

<button disabled class="rounded-lg bg-emerald-700 px-4 py-2 font-semibold text-white hover:bg-emerald-800 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-600">
  Save
</button>`,
    },
    {
      table: [
        ["Variant", "When it works"],
        ["`hover:`", "The mouse is over the element"],
        ["`focus:`", "The element is chosen, by a click or by the keyboard"],
        ["`focus-visible:`", "The element is chosen and the browser decides a mark is needed, mostly for the keyboard"],
        ["`active:`", "The element is being pressed"],
        ["`disabled:`", "The element has the `disabled` attribute"],
      ],
    },
    "Use `focus-visible:` for the outline of buttons and links. People who use the keyboard see where they are, and people who click with a mouse do not get an outline after every click. `cursor-pointer` in the first button shows the hand cursor, because Tailwind 4 does not give it to buttons by itself.",

    { heading: "First, last, odd and even" },
    "Some variants look at the position of an element inside its parent. Here every second row is gray, and the first row is bold.",
    {
      code: `<ul class="rounded-lg border border-slate-200 bg-white text-slate-700">
  <li class="px-4 py-2 first:font-semibold odd:bg-slate-50">Muhammad Abdullah</li>
  <li class="px-4 py-2 first:font-semibold odd:bg-slate-50">Sara Khan</li>
  <li class="px-4 py-2 first:font-semibold odd:bg-slate-50">Omar Ali</li>
  <li class="px-4 py-2 first:font-semibold odd:bg-slate-50">Ayesha Malik</li>
</ul>`,
    },
    "Every `li` has the same classes. That is on purpose: when a loop makes the rows, you write the list of classes one time. `last:` and `even:` work the same way.",

    { heading: "A parent state: group" },
    "Sometimes the mouse is over a card and something inside the card should change. Put the class `group` on the parent. Then use `group-hover:` on any element inside it. In this card the title turns green and the words Start now appear when the mouse is anywhere over it.",
    {
      code: `<a href="#" class="group block rounded-xl border border-slate-200 bg-white p-4 hover:border-emerald-700">
  <h3 class="font-semibold text-slate-900 group-hover:text-emerald-800">Tailwind CSS</h3>
  <p class="text-sm text-slate-600">
    29 lessons
    <span class="inline-block text-emerald-800 opacity-0 group-hover:opacity-100">Start now</span>
  </p>
</a>`,
    },

    { heading: "A neighbor state: peer" },
    "`peer` is for two elements side by side. Put `peer` on the first one. An element that comes after it, inside the same parent, can then react with `peer-checked:`, `peer-focus:` and so on. Tick the box below and the text next to it turns gray with a line through it. No JavaScript is needed.",
    {
      code: `<label class="flex items-center gap-3 text-slate-700">
  <input type="checkbox" class="peer size-4 accent-emerald-700" />
  <span class="peer-checked:text-slate-500 peer-checked:line-through">Read the lesson about states</span>
</label>`,
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Writing `hover:bg-emerald-800 text-white` and expecting both on hover. The variant covers one class. The second class works all the time.",
        "Using `group-hover:` without the class `group` on a parent. Nothing happens.",
        "Putting the `peer` element after the element that should react. The peer must come first, and both must have the same parent.",
        "Removing the focus outline and giving nothing back. Keyboard users can no longer see where they are.",
      ],
    },
    { note: "Tailwind 4 uses `hover:` only on devices that really can hover. On a phone a tap does not leave a hover style stuck on the button." },
  ],
  code: `<!-- Try: change hover:bg-emerald-800 to hover:bg-slate-900. -->
<!-- Try: add the word disabled to the button tag, like <button disabled ...>. -->
<div class="space-y-5 bg-slate-50 p-6">
  <button class="cursor-pointer rounded-lg bg-emerald-700 px-4 py-2 font-semibold text-white hover:bg-emerald-800 active:bg-emerald-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-600">
    Save
  </button>

  <a href="#" class="group block rounded-xl border border-slate-200 bg-white p-4 hover:border-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700">
    <h3 class="font-semibold text-slate-900 group-hover:text-emerald-800">Tailwind CSS</h3>
    <p class="text-sm text-slate-600">
      29 lessons
      <span class="inline-block text-emerald-800 opacity-0 group-hover:opacity-100">Start now</span>
    </p>
  </a>

  <ul class="rounded-lg border border-slate-200 bg-white text-slate-700">
    <li class="px-4 py-2 first:font-semibold odd:bg-slate-50">Muhammad Abdullah</li>
    <li class="px-4 py-2 first:font-semibold odd:bg-slate-50">Sara Khan</li>
    <li class="px-4 py-2 first:font-semibold odd:bg-slate-50">Omar Ali</li>
  </ul>

  <label class="flex items-center gap-3 text-slate-700">
    <input type="checkbox" class="peer size-4 accent-emerald-700" />
    <span class="peer-checked:text-slate-500 peer-checked:line-through">Read the lesson about states</span>
  </label>
</div>`,
  quiz: [
    ask("What does `hover:bg-emerald-800` do?", ["Makes the background green all the time", "Makes the background green only while the mouse is over the element", "Makes the text green on a click"], 1, "The `hover:` variant limits the class to the hover state."),
    ask("A title inside a card should change color when the mouse is over the card. What do you need?", ["`group` on the card and `group-hover:` on the title", "`peer` on the title and `peer-hover:` on the card", "`hover:` on the title only"], 0, "`group` marks the parent, and `group-hover:` reacts to it from inside."),
    ask("Where must the `peer` element be?", ["Inside the element that reacts", "Anywhere on the page", "Before the element that reacts, in the same parent"], 2, "A peer can only change elements that come after it and share its parent."),
    ask("Which variant is best for the outline of a button?", ["`active:`", "`focus-visible:`", "`odd:`"], 1, "`focus-visible:` shows the outline when the keyboard is used, and not after every mouse click."),
  ],
};

export default lesson;
