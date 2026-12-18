import { ask } from "@/content/ask";

const lesson = {
  id: "dark-mode",
  title: "Dark mode",
  minutes: 8,
  body: [
    { definition: "Dark mode is a second set of colors for the same page: dark backgrounds with light text. The `dark:` variant makes a class work only when dark mode is on." },
    "Many people set their phone or computer to dark, mostly for the evening. A page that stays bright white is hard on their eyes. With `dark:` you write the light color and the dark color next to each other.",
    {
      compare: [
        { title: "Light", lines: ["`bg-white`", "`text-slate-900`", "`border-slate-200`"] },
        { title: "Dark", lines: ["`dark:bg-slate-900`", "`dark:text-slate-100`", "`dark:border-slate-700`"] },
      ],
      caption: "Every color class gets a partner for dark mode. Sizes, spacing and layout stay the same.",
    },

    { syntax: "utility dark:utility\n\nbg-white dark:bg-slate-900", language: "text" },
    "The class without a variant is the light look. The class with `dark:` replaces it in dark mode.",
    {
      code: `<div class="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
  <h3 class="font-semibold text-slate-900 dark:text-white">Sara Khan</h3>
  <p class="text-sm text-slate-600 dark:text-slate-400">Karachi</p>
</div>`,
    },
    "On a device set to light you see a white card with dark text. On a device set to dark the same card is dark with light text.",

    { heading: "It follows the device" },
    "You do not have to set anything up. By default `dark:` uses the CSS media query `prefers-color-scheme`, so it follows the setting of the visitor's phone or computer.",
    {
      flow: [["Device setting", "light or dark"], ["Media query", "asks the device"], ["dark: classes", "on or off"]],
      caption: "The default way, with the media query `prefers-color-scheme`. The page has no switch of its own.",
    },

    { heading: "A switch on your page" },
    "Many sites have their own button for dark mode. Then the device must not decide. A class on the page decides. Tell Tailwind this with one line in your CSS file, after the import.",
    {
      code: `@import "tailwindcss";

@custom-variant dark (&:where(.dark, .dark *));`,
      language: "css",
    },
    {
      table: [
        ["Part", "What it means"],
        ["`@custom-variant dark`", "Gives the `dark:` variant a new meaning"],
        ["`.dark`", "The element itself has the class `dark`"],
        ["`.dark *`", "Or the element is inside one that has it"],
      ],
    },
    "Now `dark:` classes work on an element with the class `dark` and on everything inside it. In the next example both paragraphs have the same classes. Only the first one has a parent with the class `dark`.",
    {
      code: `<style type="text/tailwindcss">
  @custom-variant dark (&:where(.dark, .dark *));
</style>

<div class="dark">
  <p class="bg-white p-4 text-slate-900 dark:bg-slate-950 dark:text-slate-100">Dark: my parent has the class.</p>
</div>
<div>
  <p class="bg-white p-4 text-slate-900 dark:bg-slate-950 dark:text-slate-100">Light: no parent has the class.</p>
</div>`,
    },
    "The first paragraph is dark and the second is light, whatever the device says. The `style` block is how you write the line when Tailwind is loaded with the browser script, as in the editor on this page. On a real site, put the class on the `html` tag, so it covers the whole page. A button adds and removes the class with one line of JavaScript.",
    {
      code: `document.documentElement.classList.toggle("dark");`,
      language: "js",
    },

    { heading: "Pairs that work well" },
    {
      table: [
        ["For", "Light", "Dark"],
        ["Page background", "`bg-white`", "`dark:bg-slate-950`"],
        ["Card", "`bg-slate-50`", "`dark:bg-slate-900`"],
        ["Main text", "`text-slate-900`", "`dark:text-slate-100`"],
        ["Quiet text", "`text-slate-600`", "`dark:text-slate-400`"],
        ["Border", "`border-slate-200`", "`dark:border-slate-700`"],
        ["Accent text", "`text-emerald-700`", "`dark:text-emerald-400`"],
      ],
    },
    "`dark:` can stand together with other variants. `dark:hover:bg-slate-800` is the hover color in dark mode. `dark:md:block` works in dark mode from 768px.",

    { heading: "Common mistakes" },
    {
      list: [
        "Changing the background and forgetting the text. The result is dark text on a dark background.",
        "Putting `class=\"dark\"` on the page without the `@custom-variant` line. By default Tailwind 4 looks at the device, not at a class.",
        "Forgetting borders, quiet text and shadows. Check every color class on the page, not only the big ones.",
        "Using the same accent color in both modes. `text-emerald-700` is hard to read on a dark background. A lighter step such as `dark:text-emerald-400` reads better.",
      ],
    },
    { note: "Test both modes while you build. It is much less work than adding dark colors to a finished site." },
  ],
  code: `<style type="text/tailwindcss">
  /* dark: now follows the class "dark", not the device. */
  @custom-variant dark (&:where(.dark, .dark *));
</style>

<!-- Try: remove the word dark from the next line to see the light version. -->
<div class="dark">
  <div class="bg-white p-6 dark:bg-slate-950">
    <div class="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-900">
      <p class="text-sm font-medium text-emerald-700 dark:text-emerald-400">Student of the week</p>
      <h3 class="mt-1 text-lg font-semibold text-slate-900 dark:text-white">Sara Khan</h3>
      <p class="text-sm text-slate-600 dark:text-slate-400">Karachi. 12 lessons finished.</p>
      <!-- Try: give the button another dark color, such as dark:bg-amber-400. -->
      <button class="mt-4 cursor-pointer rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:bg-emerald-400 dark:text-slate-950 dark:hover:bg-emerald-300">
        View profile
      </button>
    </div>
  </div>
</div>`,
  quiz: [
    ask("By default, what turns `dark:` classes on in Tailwind 4?", ["A class named `dark` on the `html` tag", "The light or dark setting of the visitor's device", "The time of day"], 1, "Without any setup, `dark:` uses the `prefers-color-scheme` media query."),
    ask("What does `@custom-variant dark (&:where(.dark, .dark *));` do?", ["It makes `dark:` follow a class named `dark`", "It removes dark mode", "It makes every page dark"], 0, "After this line, `dark:` classes work on and inside an element with the class `dark`."),
    ask("A card has `bg-white dark:bg-slate-900 text-slate-900`. What is wrong in dark mode?", ["The card has no padding", "The background stays white", "The text stays dark on a dark background"], 2, "The text needs a partner too, such as `dark:text-slate-100`."),
  ],
};

export default lesson;
