import { ask } from "@/content/ask";

const lesson = {
  id: "project-navbar",
  title: "Project: a responsive navbar",
  minutes: 10,
  body: [
    { definition: "A navbar is the bar at the top of a site with the logo and the main links. A responsive navbar shows the links in a row on wide screens and behind a menu button on phones." },
    "In this project the menu opens and closes without JavaScript. The trick is a checkbox that nobody sees and the `peer` variant from the lesson about states.",
    {
      compare: [
        { title: "Below 768px", lines: ["Logo left, menu button right", "Links are hidden", "A tap on the button shows them under each other"] },
        { title: "From 768px", lines: ["Logo left, links right", "All in one row", "No menu button"] },
      ],
      caption: "Two layouts from one piece of HTML. The breakpoint `md:` switches between them.",
    },

    { heading: "Step 1: the bar for phones" },
    "Mobile first: build the phone layout, with the links open, and worry about the button later. The `nav` is a flex row that may wrap. The list has `w-full`, so it does not fit next to the logo and moves to a line of its own.",
    {
      code: `<header class="border-b border-slate-200 bg-white">
  <nav aria-label="Main" class="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 px-4 py-3">
    <a href="#" class="text-lg font-bold text-slate-900">Learning Hub</a>

    <ul class="flex w-full flex-col gap-1 pt-3">
      <li><a href="#" class="block rounded-lg px-3 py-2 font-medium text-slate-700">Courses</a></li>
      <li><a href="#" class="block rounded-lg px-3 py-2 font-medium text-slate-700">Practice</a></li>
      <li><a href="#" class="block rounded-lg px-3 py-2 font-medium text-slate-700">Challenges</a></li>
    </ul>
  </nav>
</header>`,
    },
    "You see the name of the site and three links under it, one per line. `block` and `px-3 py-2` make each link a big area that a finger can hit.",

    { heading: "Step 2: one row on wide screens" },
    "From `md` the list should stand next to the logo. Take back what the phone layout set: the full width, the column and the top padding. Only the class list of the `ul` changes.",
    {
      code: `<ul class="flex w-full flex-col gap-1 pt-3 md:w-auto md:flex-row md:items-center md:gap-2 md:pt-0">
  ...
</ul>`,
    },
    {
      table: [
        ["Phone", "From 768px", "Why"],
        ["`w-full`", "`md:w-auto`", "The list is only as wide as its links, so it fits next to the logo"],
        ["`flex-col`", "`md:flex-row`", "Links side by side"],
        ["`pt-3`", "`md:pt-0`", "No space above, because the list is not under the logo any more"],
      ],
    },

    { heading: "Step 3: the menu button" },
    "Now hide the links on phones until the visitor asks for them. Put a checkbox and its label between the logo and the list. The label is the button that people see. The checkbox remembers whether the menu is open.",
    {
      flow: [["Tap the label", "it ticks the box"], ["Checkbox", "is checked"], ["peer-checked:flex", "on the list"], ["Links show", "tap again to hide"]],
      caption: "The checkbox is the `peer`. The list comes after it in the same parent, so it can react.",
    },
    {
      code: `<input id="menu" type="checkbox" class="peer sr-only" />
<label for="menu" class="cursor-pointer rounded-lg p-2 text-slate-700 md:hidden">
  <span class="sr-only">Menu</span>
  <svg viewBox="0 0 24 24" class="size-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
</label>

<ul class="hidden w-full flex-col gap-1 pt-3 peer-checked:flex md:flex md:w-auto md:flex-row md:items-center md:gap-2 md:pt-0">
  ...
</ul>`,
    },
    {
      table: [
        ["Classes", "Where", "What they do"],
        ["`peer sr-only`", "Checkbox", "`sr-only` hides it from the eye but keeps it for the keyboard and for screen readers"],
        ["`md:hidden`", "Label", "No menu button on wide screens"],
        ["`hidden`", "List", "Closed at the start"],
        ["`peer-checked:flex`", "List", "Open while the checkbox is ticked"],
        ["`md:flex`", "List", "Always there on wide screens"],
      ],
    },
    "The three lines of the icon are one SVG path. The words Menu inside `sr-only` give the button a name for people who cannot see the icon.",

    { heading: "Step 4: states" },
    "Last, make the bar react. Links get a hover background and a focus outline. The link of the page you are on gets a soft green background and `aria-current=\"page\"`. The checkbox is invisible, so its focus must show on the label: `peer-focus-visible:` does that.",
    {
      table: [
        ["Element", "Classes to add"],
        ["Each link", "`hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-emerald-700`"],
        ["Current page link", "`bg-emerald-50 text-emerald-800` in place of `text-slate-700`"],
        ["Label", "`hover:bg-slate-100 peer-checked:bg-slate-200 peer-focus-visible:outline-2 peer-focus-visible:outline-emerald-700`"],
      ],
    },
    "The finished navbar, with a Sign up button as the last item, is in the editor below. The preview there is narrow, so you get the phone version. Use the wide view of the editor, or a window wider than 768px, to see the row.",

    { heading: "Common mistakes" },
    {
      list: [
        "Putting the checkbox after the list, or inside the label. `peer-checked:` only reaches elements that come after the peer and share its parent.",
        "Hiding the checkbox with `hidden`. It then cannot get focus, and keyboard users cannot open the menu. Use `sr-only`.",
        "Writing `md:block` on the list. It is a flex container, so it must be `md:flex`.",
        "A `for` on the label that is not the same as the `id` of the checkbox. The tap does nothing.",
      ],
    },
    { note: "A menu made with a checkbox is fine for a small site. Bigger projects use a real `button` and a few lines of JavaScript. That way the page can also tell screen readers whether the menu is open, with `aria-expanded`." },
  ],
  code: `<!-- This preview is narrow, so you see the phone version. Press the menu button. -->
<!-- Try: add a fourth link. Try: change md: to sm: everywhere and use the wide view. -->
<div class="bg-slate-50">
  <header class="border-b border-slate-200 bg-white">
    <nav aria-label="Main" class="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 px-4 py-3">
      <a href="#" class="flex items-center gap-2 rounded-lg text-lg font-bold text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700">
        <span class="flex size-8 items-center justify-center rounded-lg bg-emerald-700 text-sm text-white">LH</span>
        Learning Hub
      </a>

      <input id="menu" type="checkbox" class="peer sr-only" />
      <label for="menu" class="cursor-pointer rounded-lg p-2 text-slate-700 hover:bg-slate-100 peer-checked:bg-slate-200 peer-focus-visible:outline-2 peer-focus-visible:outline-emerald-700 md:hidden">
        <span class="sr-only">Menu</span>
        <svg viewBox="0 0 24 24" class="size-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      </label>

      <ul class="hidden w-full flex-col gap-1 pt-3 peer-checked:flex md:flex md:w-auto md:flex-row md:items-center md:gap-2 md:pt-0">
        <li><a href="#" aria-current="page" class="block rounded-lg bg-emerald-50 px-3 py-2 font-medium text-emerald-800 focus-visible:outline-2 focus-visible:outline-emerald-700">Courses</a></li>
        <li><a href="#" class="block rounded-lg px-3 py-2 font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-emerald-700">Practice</a></li>
        <li><a href="#" class="block rounded-lg px-3 py-2 font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-emerald-700">Challenges</a></li>
        <li><a href="#" class="block rounded-lg bg-emerald-700 px-4 py-2 text-center font-semibold text-white hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 md:ml-2">Sign up</a></li>
      </ul>
    </nav>
  </header>

  <p class="mx-auto max-w-5xl px-4 py-8 text-slate-600">The page starts here.</p>
</div>`,
  quiz: [
    ask("What opens the menu on a phone in this project?", ["A JavaScript function", "A hidden checkbox with `peer`, and `peer-checked:flex` on the list", "The `hover:` variant"], 1, "A tap on the label ticks the checkbox, and the list reacts with `peer-checked:flex`."),
    ask("Why is the checkbox hidden with `sr-only` and not with `hidden`?", ["`sr-only` keeps it reachable with the keyboard", "`hidden` does not work on inputs", "`sr-only` makes it bigger"], 0, "`hidden` is `display: none`, which also takes the checkbox away from the keyboard and from screen readers."),
    ask("Which classes on the list mean: closed on phones, always shown from 768px?", ["`flex md:hidden`", "`block md:flex`", "`hidden md:flex`"], 2, "`hidden` works on every screen, and `md:flex` shows the list again from the `md` breakpoint."),
    ask("Where must the list be so that `peer-checked:` works?", ["Before the checkbox", "After the checkbox, with the same parent", "Inside the label"], 1, "A peer can only change elements that come after it and share its parent."),
  ],
};

export default lesson;
