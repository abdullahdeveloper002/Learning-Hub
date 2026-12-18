import { ask } from "@/content/ask";

const lesson = {
  id: "interview-questions",
  title: "Tailwind interview questions",
  minutes: 10,
  body: [
    "These are questions that junior developers often get about Tailwind CSS. Cover the answer, say your own answer out loud, then compare. An answer in your own words is better than one learned by heart.",

    { heading: "Basics" },
    {
      qa: [
        ["What is Tailwind CSS?", "A CSS framework made of many small classes, called utility classes. Each class does one job, such as `p-4` for padding. You style an element by putting several of them in its `class` attribute."],
        ["What does utility-first mean?", "You start from small single-purpose classes and build every design out of them in the HTML. You do not start by inventing a class name such as `card` and writing CSS for it."],
        ["How is Tailwind different from Bootstrap?", "Bootstrap gives finished components, such as `btn` and `card`, with a look that is already decided. Tailwind gives building blocks and no finished components, so the design is yours."],
        ["What are the good and bad sides of Tailwind?", "Good: no class names to invent, the style is next to the HTML, sizes and colors come from one scale, and the CSS file stays small. Bad: class lists get long, there are many names to learn, and a real project needs a build step."],
        ["How does Tailwind keep the CSS file small?", "It reads your files as text, finds the class names in them and makes CSS only for those. A class you never use is not in the file."],
      ],
    },

    { heading: "Layout and screen sizes" },
    {
      qa: [
        ["What does the number in `p-4` mean?", "It is a step on the spacing scale. One step is `0.25rem`, so `p-4` is `1rem`, which is 16 pixels at the normal text size."],
        ["How do you center an element in both directions?", "Make the parent a flex container with a height and add `items-center justify-center`. For example `flex h-screen items-center justify-center`."],
        ["When do you use flexbox and when grid?", "Flexbox for one row or one column, such as a navbar or a group of buttons. Grid for rows and columns together, such as a gallery of cards."],
        ["What does mobile first mean in Tailwind?", "A class without a variant is for the smallest screen and stays for bigger ones. A variant such as `md:` changes it from that width up. So you write the phone layout first."],
        ["What are the default breakpoints?", "`sm` is 640px, `md` is 768px, `lg` is 1024px, `xl` is 1280px and `2xl` is 1536px. Each one means that width and wider."],
        ["How do you make a grid of cards that is one column on phones and three on wide screens?", "Start with `grid grid-cols-1` and add more columns with breakpoints, as in the code below."],
      ],
    },
    {
      code: `<div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
  <div class="rounded-xl bg-emerald-100 p-6 text-emerald-900">One</div>
  <div class="rounded-xl bg-emerald-100 p-6 text-emerald-900">Two</div>
  <div class="rounded-xl bg-emerald-100 p-6 text-emerald-900">Three</div>
</div>`,
    },

    { heading: "States and dark mode" },
    {
      qa: [
        ["How do you style a hover state?", "Put the variant `hover:` in front of a class: `hover:bg-emerald-800`. The class then works only while the mouse is over the element."],
        ["What is the difference between `focus:` and `focus-visible:`?", "`focus:` works every time the element has focus, also after a mouse click. `focus-visible:` works when the browser decides a mark is needed, mostly for keyboard use. It is the better choice for button outlines."],
        ["What are `group` and `peer` for?", "`group` on a parent lets a child react to the parent's state with `group-hover:`. `peer` on an element lets a later element in the same parent react to it, for example with `peer-checked:`."],
        ["How does dark mode work in Tailwind?", "Classes with `dark:` work only in dark mode. By default that follows the device setting, through `prefers-color-scheme`. To switch with a class, add `@custom-variant dark (&:where(.dark, .dark *));` to the CSS and put `dark` on the `html` tag."],
        ["Can you use more than one variant on a class?", "Yes. Write them one after the other: `dark:md:hover:bg-slate-800`. The class works only when all of them are true."],
      ],
    },

    { heading: "Customizing" },
    {
      qa: [
        ["What is an arbitrary value?", "A value you write yourself in square brackets, for a case the scale does not cover: `w-[320px]` or `bg-[#1da1f2]`. Use an underscore for a space, as in `grid-cols-[200px_1fr]`."],
        ["How do you add your own color in Tailwind 4?", "Add a theme variable inside `@theme` in the CSS file. The name must start with `--color-`. Tailwind then makes all the color classes for it, as in the code below."],
      ],
    },
    {
      code: `@import "tailwindcss";

@theme {
  --color-brand-500: #0f9d76;
}

/* Now bg-brand-500, text-brand-500 and border-brand-500 exist. */`,
      language: "css",
    },
    {
      qa: [
        ["What changed between Tailwind 3 and Tailwind 4?", "In version 3 the settings are in a JavaScript file, `tailwind.config.js`. In version 4 they are in CSS, inside `@theme`, and one line loads everything: `@import \"tailwindcss\";`. Version 4 also finds your files by itself."],
        ["What does `@apply` do, and when do you use it?", "It copies the CSS of utility classes into your own CSS rule, so a class such as `btn` can stand for a list of utilities. Use it for small things that repeat in plain HTML. In a project with components, reuse the component."],
        ["What is the difference between `@utility` and a class in `@layer components`?", "A class made with `@utility` is a real utility, so variants such as `hover:` and `md:` work with it. A class in `@layer components` does not take variants, but utilities next to it can change it, because the utilities layer comes later."],
      ],
    },

    { heading: "Practical" },
    {
      qa: [
        ["Why does a class built like `\"bg-\" + color + \"-500\"` not work?", "Tailwind does not run your code. It looks for complete class names in the text of your files. The full name never appears, so no CSS is made. Keep a list of complete names and pick one."],
        ["An element has `p-2 p-4`. Which one wins?", "The one that comes later in the CSS that Tailwind makes, not the one that is later in the `class` attribute. You should not depend on it. Put only one class per property on an element."],
        ["How do you avoid copying the same long class list to many places?", "Put the element in a component, or make it in a loop, so the list is written one time. In plain HTML, a small class with `@apply` does the same job."],
        ["What is Preflight?", "It is the name of Tailwind's base styles. They remove the browser's default look: margins are gone, headings look like normal text, lists have no bullets and form controls have no border. Every page then starts from the same clean state."],
        ["How do you keep a Tailwind page accessible?", "Use real elements such as `button`, `a` and `label`. Keep a visible focus style with `focus-visible:`. Choose text colors with enough contrast, and switch movement off with `motion-reduce:` for people who asked for that."],
      ],
    },

    { heading: "Tips for the interview" },
    {
      list: [
        "Say which version you learned. This course teaches Tailwind 4, and many companies still have projects on version 3.",
        "When you get a layout task, build the phone version first and say so. Then add breakpoints.",
        "Explain a class by the CSS it makes: `flex` is `display: flex`. It shows that you know CSS and not only class names.",
        "Talk while you write. An interviewer learns more from your reasons than from the finished class list.",
        "If you forget a class name, say what it should do. Looking up names is normal at work.",
      ],
    },
  ],
  code: `<!-- Task: three plan cards. One column on phones, three from 640px. -->
<!-- The middle card stands out. Every button reacts to hover and to the keyboard. -->
<!-- Try: make it two columns from sm and three from lg. Then move the green look to the first card. -->
<!-- This preview is narrow. Use the wide view of the editor to see the columns. -->
<div class="bg-slate-50 p-6">
  <div class="mx-auto grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-3">
    <article class="flex flex-col rounded-2xl border border-slate-200 bg-white p-5">
      <h3 class="font-semibold text-slate-900">Starter</h3>
      <p class="mt-1 text-2xl font-bold text-slate-900">Free</p>
      <p class="mt-2 flex-1 text-sm text-slate-600">All lessons and quizzes.</p>
      <button class="mt-4 cursor-pointer rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700">Choose</button>
    </article>

    <article class="flex flex-col rounded-2xl border-2 border-emerald-700 bg-white p-5 shadow-md">
      <h3 class="font-semibold text-emerald-800">Student</h3>
      <p class="mt-1 text-2xl font-bold text-slate-900">Rs 500</p>
      <p class="mt-2 flex-1 text-sm text-slate-600">Lessons, projects and a certificate.</p>
      <button class="mt-4 cursor-pointer rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700">Choose</button>
    </article>

    <article class="flex flex-col rounded-2xl border border-slate-200 bg-white p-5">
      <h3 class="font-semibold text-slate-900">Team</h3>
      <p class="mt-1 text-2xl font-bold text-slate-900">Rs 2,000</p>
      <p class="mt-2 flex-1 text-sm text-slate-600">Five seats and one shared report.</p>
      <button class="mt-4 cursor-pointer rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700">Choose</button>
    </article>
  </div>
</div>`,
  quiz: [
    ask("How does Tailwind decide which CSS to make?", ["It makes CSS for every possible class", "It finds complete class names in your files and makes CSS only for those", "It asks the browser which classes are on screen"], 1, "Tailwind reads your files as text and makes CSS for the class names it finds."),
    ask("What does mobile first mean in Tailwind?", ["Classes without a variant are for small screens, and breakpoint variants change things for wider ones", "The site is only for phones", "`sm:` classes are for phones"], 0, "`sm:` starts at 640px. Phones use the classes that have no variant."),
    ask("Where do you add your own color in Tailwind 4?", ["In `tailwind.config.js`", "In the `class` attribute", "In `@theme` in the CSS file, as `--color-name`"], 2, "Version 4 keeps the theme in CSS. The config file belongs to version 3."),
  ],
};

export default lesson;
