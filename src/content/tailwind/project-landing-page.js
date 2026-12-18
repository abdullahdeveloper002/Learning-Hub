import { ask } from "@/content/ask";

const lesson = {
  id: "project-landing-page",
  title: "Project: a landing page",
  minutes: 10,
  body: [
    { definition: "A landing page is the first page a visitor sees. It says in a few seconds what the site offers and gives one clear button to start. In this project you build one with four parts: header, hero, features and footer." },
    "The hero is the big area at the top with the main title. Every part of this page uses the same small pattern: a full-width band for the background and, inside it, a box that is centered and has a maximum width.",
    {
      cells: ["header", "hero", "features", "footer"],
      vertical: true,
      under: ["logo, links", "title, 2 buttons", "three cards", "small print"],
      caption: "The four parts, from top to bottom. You build them in this order.",
    },
    {
      layers: ["full-width band", "centered box", "content"],
      caption: "The pattern inside every part. The band holds the background color from edge to edge. The centered box has `mx-auto max-w-5xl px-6`, so the content never gets too wide to read.",
    },

    { heading: "Step 1: the header" },
    "The header is a flex row with the name on the left and the links on the right. `flex-wrap` lets the links move to a second line on a very small phone, so nothing is cut off and no menu button is needed.",
    {
      code: `<header class="border-b border-slate-200 bg-white">
  <div class="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-4">
    <a href="#" class="text-lg font-bold text-slate-900">Learning Hub</a>
    <nav aria-label="Main" class="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-slate-700">
      <a href="#features" class="hover:text-emerald-700">Features</a>
      <a href="#" class="hover:text-emerald-700">Courses</a>
      <a href="#" class="rounded-lg bg-emerald-700 px-3 py-1.5 text-white hover:bg-emerald-800">Sign up</a>
    </nav>
  </div>
</header>`,
    },

    { heading: "Step 2: the hero" },
    "The hero has little content and a lot of space. Everything is centered. The title is the biggest text on the page, and it grows on wider screens with `md:text-5xl`. The two buttons stand under each other on a phone and side by side from `sm`.",
    {
      code: `<section class="bg-emerald-50">
  <div class="mx-auto max-w-3xl px-6 py-16 text-center md:py-24">
    <p class="text-sm font-semibold text-emerald-700">Free for everyone</p>
    <h1 class="mt-2 text-4xl font-bold text-slate-900 md:text-5xl">Learn to code, one small lesson at a time</h1>
    <p class="mx-auto mt-4 max-w-xl text-lg text-slate-600">Short lessons, real examples and an editor on every page.</p>
    <div class="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
      <a href="#" class="rounded-lg bg-emerald-700 px-6 py-3 font-semibold text-white hover:bg-emerald-800">Start learning</a>
      <a href="#features" class="rounded-lg border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-800 hover:bg-slate-100">See how it works</a>
    </div>
  </div>
</section>`,
    },
    {
      table: [
        ["Classes", "Why"],
        ["`max-w-3xl`", "A hero reads better in a narrow column than across the whole screen"],
        ["`py-16 md:py-24`", "Much space above and below, and more on big screens"],
        ["`mx-auto max-w-xl`", "Keeps the paragraph shorter than the title"],
        ["`flex-col sm:flex-row`", "Buttons in a column on phones, in a row from 640px"],
      ],
    },
    "The first button is filled and the second is quiet. That tells the visitor which one is the main action.",

    { heading: "Step 3: three features" },
    "The features are three cards in a grid. One column on phones, three columns from `md`. Each card has a small icon in a colored square, a title and one sentence.",
    {
      code: `<section id="features" class="mx-auto max-w-5xl px-6 py-16">
  <h2 class="text-center text-3xl font-bold text-slate-900">Why learners stay</h2>
  <div class="mt-10 grid gap-6 md:grid-cols-3">
    <article class="rounded-2xl border border-slate-200 bg-white p-6">
      <span class="flex size-10 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
        <svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
      </span>
      <h3 class="mt-4 font-semibold text-slate-900">Short lessons</h3>
      <p class="mt-1 text-sm text-slate-600">Each lesson takes less than ten minutes.</p>
    </article>
    <!-- two more articles with the same classes -->
  </div>
</section>`,
    },
    "All three cards have the same classes. Only the icon path and the words change. In a real project this is the place for a loop or a component.",

    { heading: "Step 4: the footer" },
    "The footer is quiet: small gray text on a light band. On phones its two parts are stacked and centered. From `sm` they go to the two ends of one row.",
    {
      code: `<footer class="border-t border-slate-200 bg-slate-50">
  <div class="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 px-6 py-6 text-sm text-slate-600 sm:flex-row">
    <p>2026 Learning Hub. Made in Lahore.</p>
    <nav aria-label="Footer" class="flex gap-5">
      <a href="#" class="hover:text-slate-900">About</a>
      <a href="#" class="hover:text-slate-900">Privacy</a>
      <a href="#" class="hover:text-slate-900">Contact</a>
    </nav>
  </div>
</footer>`,
    },
    "The whole page is in the editor below, with focus outlines added to every link. The preview is narrow, so you see the phone layout. Use the wide view of the editor, or a wider window, to see three columns.",

    { heading: "Common mistakes" },
    {
      list: [
        "Putting the background color on the centered box. The color then stops at 64rem and leaves white stripes on wide screens. Put it on the outer band.",
        "No `px-6` on the centered box. On a phone the text touches the edge of the screen.",
        "Two filled buttons in the hero. The visitor does not know which one matters. Make one filled and one quiet.",
        "Starting with the desktop layout. Build the phone version first, then add `sm:` and `md:` classes.",
      ],
    },
    { note: "Use one `h1` on the page, in the hero. Section titles are `h2` and card titles are `h3`. Tailwind sets how big they look. The tag says what they mean." },
  ],
  code: `<!-- This preview is narrow, so you see the phone layout. Use the wide view to see three columns. -->
<!-- Try: change every emerald to amber. Try: add a fourth feature card. -->
<div class="bg-white">
  <header class="border-b border-slate-200 bg-white">
    <div class="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-4">
      <a href="#" class="rounded text-lg font-bold text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700">Learning Hub</a>
      <nav aria-label="Main" class="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-slate-700">
        <a href="#features" class="rounded hover:text-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700">Features</a>
        <a href="#" class="rounded hover:text-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700">Courses</a>
        <a href="#" class="rounded-lg bg-emerald-700 px-3 py-1.5 text-white hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700">Sign up</a>
      </nav>
    </div>
  </header>

  <main>
    <section class="bg-emerald-50">
      <div class="mx-auto max-w-3xl px-6 py-16 text-center md:py-24">
        <p class="text-sm font-semibold text-emerald-700">Free for everyone</p>
        <h1 class="mt-2 text-4xl font-bold text-slate-900 md:text-5xl">Learn to code, one small lesson at a time</h1>
        <p class="mx-auto mt-4 max-w-xl text-lg text-slate-600">Short lessons, real examples and an editor on every page.</p>
        <div class="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <a href="#" class="rounded-lg bg-emerald-700 px-6 py-3 font-semibold text-white transition hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700">Start learning</a>
          <a href="#features" class="rounded-lg border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-800 transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700">See how it works</a>
        </div>
      </div>
    </section>

    <section id="features" class="mx-auto max-w-5xl px-6 py-16">
      <h2 class="text-center text-3xl font-bold text-slate-900">Why learners stay</h2>
      <div class="mt-10 grid gap-6 md:grid-cols-3">
        <article class="rounded-2xl border border-slate-200 bg-white p-6">
          <span class="flex size-10 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
            <svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v5l3 2" />
            </svg>
          </span>
          <h3 class="mt-4 font-semibold text-slate-900">Short lessons</h3>
          <p class="mt-1 text-sm text-slate-600">Each lesson takes less than ten minutes.</p>
        </article>

        <article class="rounded-2xl border border-slate-200 bg-white p-6">
          <span class="flex size-10 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
            <svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M8 8l-4 4 4 4M16 8l4 4-4 4" />
            </svg>
          </span>
          <h3 class="mt-4 font-semibold text-slate-900">Try it yourself</h3>
          <p class="mt-1 text-sm text-slate-600">Change the code on the page and see the result at once.</p>
        </article>

        <article class="rounded-2xl border border-slate-200 bg-white p-6">
          <span class="flex size-10 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
            <svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M5 13l4 4L19 7" />
            </svg>
          </span>
          <h3 class="mt-4 font-semibold text-slate-900">See your progress</h3>
          <p class="mt-1 text-sm text-slate-600">A quiz ends every lesson, and finished lessons get a tick.</p>
        </article>
      </div>
    </section>
  </main>

  <footer class="border-t border-slate-200 bg-slate-50">
    <div class="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 px-6 py-6 text-sm text-slate-600 sm:flex-row">
      <p>2026 Learning Hub. Made in Lahore.</p>
      <nav aria-label="Footer" class="flex gap-5">
        <a href="#" class="rounded hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700">About</a>
        <a href="#" class="rounded hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700">Privacy</a>
        <a href="#" class="rounded hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700">Contact</a>
      </nav>
    </div>
  </footer>
</div>`,
  quiz: [
    ask("A section should have a green background from edge to edge, with content that is centered and not too wide. Where does `bg-emerald-50` go?", ["On the inner box with `max-w-5xl mx-auto`", "On the outer band, around the centered box", "On every paragraph"], 1, "The outer band is as wide as the screen. The inner box only limits the width of the content."),
    ask("Which classes give one column on phones and three columns from 768px?", ["`grid md:grid-cols-3`", "`grid grid-cols-3 md:grid-cols-1`", "`flex md:hidden`"], 0, "A grid has one column by default. `md:grid-cols-3` changes it from the `md` breakpoint."),
    ask("Why is only one hero button filled with color?", ["Tailwind allows one background color per page", "Filled buttons are slower", "So the visitor sees which action is the main one"], 2, "One strong button and one quiet button make the choice clear."),
    ask("What does `flex-col sm:flex-row` do to the two hero buttons?", ["Under each other on phones, side by side from 640px", "Side by side on phones, under each other from 640px", "It hides them on phones"], 0, "The class without a variant is for phones. `sm:flex-row` takes over from 640px."),
  ],
};

export default lesson;
