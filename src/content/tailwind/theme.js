import { ask } from "@/content/ask";

const lesson = {
  id: "theme",
  title: "Customizing the theme",
  minutes: 9,
  body: [
    { definition: "The theme is the list of design values that Tailwind builds its classes from: colors, fonts, sizes, breakpoints. Each value is a CSS variable inside `@theme`, called a theme variable. Add a variable and Tailwind makes new classes for it." },
    "Your project has its own look: a brand color, a special font for titles. You could write `bg-[#0f9d76]` everywhere, but then the color has no name and is hard to change. In the theme you give it a name one time and use the name everywhere.",
    {
      flow: [["@theme", "in your CSS file"], ["--color-brand-500", "a theme variable"], ["bg-brand-500", "new classes"]],
      caption: "You write the variable. Tailwind writes the classes.",
    },
    {
      syntax: `@import "tailwindcss";

@theme {
  --color-brand-500: #0f9d76;
  --font-display: Georgia, serif;
  --breakpoint-3xl: 120rem;
}`,
      language: "css",
    },
    "The start of the variable name decides what kind of classes you get. The rest of the name becomes the end of the class. So `--color-brand-500` gives `bg-brand-500`, `--font-display` gives `font-display`, and `--breakpoint-3xl` gives the variant `3xl:`.",

    { heading: "A brand color and a font" },
    "A color usually has several steps, like the built-in ones. You choose the names of the steps. This example has four steps of a brand green and a font for titles.",
    {
      code: `<style type="text/tailwindcss">
  @theme {
    --color-brand-100: #d5f5e9;
    --color-brand-500: #0f9d76;
    --color-brand-700: #0b6b52;
    --color-brand-900: #063f31;
    --font-display: Georgia, "Times New Roman", serif;
  }
</style>

<div class="rounded-xl border border-brand-500 bg-brand-100 p-5">
  <h3 class="font-display text-2xl font-bold text-brand-700">Learning Hub</h3>
  <p class="text-slate-700">This line keeps the normal font.</p>
  <button class="mt-3 cursor-pointer rounded-lg bg-brand-700 px-4 py-2 font-semibold text-white hover:bg-brand-900">Join</button>
</div>`,
    },
    "You see a light green box with a green border, a dark green title in the Georgia font and a dark green button. A new color works in every place where a built-in color works: `text-brand-700`, `border-brand-500`, `ring-brand-500`, with variants as in `hover:bg-brand-900` and with opacity as in `bg-brand-500/50`.",

    { heading: "A breakpoint" },
    "The five breakpoints end at `2xl`, 96rem. For very wide screens you can add one more. Write the width in `rem`, like the built-in ones.",
    {
      code: `<style type="text/tailwindcss">
  @theme {
    --breakpoint-3xl: 120rem;
  }
</style>

<div class="grid grid-cols-2 gap-4 3xl:grid-cols-4">
  <div class="rounded-lg bg-emerald-100 p-4 text-emerald-900">One</div>
  <div class="rounded-lg bg-emerald-100 p-4 text-emerald-900">Two</div>
  <div class="rounded-lg bg-emerald-100 p-4 text-emerald-900">Three</div>
  <div class="rounded-lg bg-emerald-100 p-4 text-emerald-900">Four</div>
</div>`,
    },
    "There are two columns, and four columns on screens of 120rem (1920px) or wider.",

    { heading: "More theme variables" },
    {
      table: [
        ["Name starts with", "Example", "You get"],
        ["`--color-`", "`--color-brand-500`", "`bg-brand-500`, `text-brand-500`, `border-brand-500` and every other color class"],
        ["`--font-`", "`--font-display`", "`font-display`"],
        ["`--breakpoint-`", "`--breakpoint-3xl`", "The variant `3xl:`"],
        ["`--text-`", "`--text-tiny: 0.625rem`", "`text-tiny`"],
        ["`--radius-`", "`--radius-card: 1.25rem`", "`rounded-card`"],
        ["`--shadow-`", "`--shadow-card: 0 2px 8px rgb(0 0 0 / 0.1)`", "`shadow-card`"],
        ["`--animate-`", "`--animate-wiggle`", "`animate-wiggle`, from the last lesson"],
        ["`--spacing`", "`--spacing: 0.25rem`", "The size of one step for `p-`, `m-`, `gap-`, `w-` and the rest"],
      ],
    },

    { heading: "Changing and removing" },
    "A variable with a built-in name replaces the built-in value. After this, `bg-emerald-600` has your green on the whole site.",
    {
      code: `@theme {
  --color-emerald-600: #0b8f6a;
}`,
      language: "css",
    },
    "You can also take all built-in colors away and add only yours. Classes such as `bg-red-500` then stop working. Teams do this so nobody uses a color that is not in the design.",
    {
      code: `@theme {
  --color-*: initial;
  --color-white: #ffffff;
  --color-brand-500: #0f9d76;
}`,
      language: "css",
    },
    "Theme variables are normal CSS variables too. In your own CSS you can write `color: var(--color-brand-500)`.",

    { heading: "Common mistakes" },
    {
      list: [
        "Writing the variable in `:root` instead of `@theme`. It is a normal CSS variable then, and Tailwind makes no classes for it.",
        "A name without the right start, such as `--brand-500`. Tailwind does not know it is a color. Write `--color-brand-500`.",
        "Naming the variable `--color-brand` and then using `bg-brand-500`. The class follows the variable name exactly: `bg-brand`.",
        "Putting `@theme` in a normal `style` tag with the browser script. It must be `<style type=\"text/tailwindcss\">`.",
      ],
    },
    { note: "Older projects use Tailwind 3. There the theme is in a JavaScript file named `tailwind.config.js`, not in CSS. If you see that file, the project is on the older version." },
  ],
  code: `<style type="text/tailwindcss">
  @theme {
    /* Try: change these four colors to shades of another color. */
    --color-brand-100: #d5f5e9;
    --color-brand-500: #0f9d76;
    --color-brand-700: #0b6b52;
    --color-brand-900: #063f31;

    /* Try: change Georgia to "Courier New", monospace. */
    --font-display: Georgia, "Times New Roman", serif;

    --radius-card: 1.25rem;
  }
</style>

<div class="bg-slate-50 p-6">
  <div class="rounded-card border border-brand-500/30 bg-brand-100 p-6">
    <p class="text-sm font-semibold text-brand-700">Learning Hub</p>
    <h2 class="mt-1 font-display text-3xl font-bold text-slate-900">Learn by doing</h2>
    <p class="mt-2 text-slate-700">The color, the title font and the round corner all come from the theme.</p>
    <button class="mt-4 cursor-pointer rounded-lg bg-brand-700 px-4 py-2 font-semibold text-white transition hover:bg-brand-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700">
      Join
    </button>
  </div>
</div>`,
  quiz: [
    ask("Where do theme variables go in Tailwind 4?", ["In `:root`", "In `@theme`, in your CSS file", "In the `class` attribute"], 1, "Only variables inside `@theme` make new classes."),
    ask("You add `--color-brand-500: #0f9d76;` to `@theme`. Which class works now?", ["`bg-brand-500`", "`bg-color-brand-500`", "`brand-500`"], 0, "`--color-` says it is a color. The rest of the name, `brand-500`, goes after `bg-`, `text-`, `border-` and so on."),
    ask("What does `--breakpoint-3xl: 120rem;` create?", ["A class named `breakpoint-3xl`", "A new color named `3xl`", "A variant `3xl:` for screens of 120rem or wider"], 2, "Breakpoint variables become variants, used like `md:` and `lg:`."),
    ask("A project has a file `tailwind.config.js` with colors in it. What does that tell you?", ["It uses the older Tailwind 3 way", "It has no theme", "It is broken"], 0, "Tailwind 4 keeps the theme in CSS with `@theme`. The JavaScript file is from version 3."),
  ],
};

export default lesson;
