import { ask } from "@/content/ask";

const lesson = {
  id: "responsive",
  title: "Responsive design",
  minutes: 10,
  body: [
    { definition: "Responsive design means building one page that adjusts its layout to fit different screen sizes and user settings." },
    "A responsive page works on phones and large screens. A media query applies rules only when the screen matches a condition.",
    "Phones need one line of HTML first. Without it, they show the page as if the screen were wide, and everything looks tiny.",
    { code: "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">" },

    { heading: "Syntax" },
    { syntax: "@media (condition) {\n  selector {\n    property: value;\n  }\n}" },
    { table: [
        ["Part", "What it means"],
        ["`@media`", "Starts a media query"],
        ["`(condition)`", "A test, such as `(min-width: 600px)`"],
        ["`{ }`", "Rules that apply only while the test is true"],
    ] },

    { heading: "When to use media queries" },
    { list: [
        "To change one column into two or three on wider screens.",
        "To hide or rearrange a menu on small screens.",
        "To follow user settings, such as dark mode or reduced motion.",
        "To change how a page looks when it is printed.",
    ] },
    "A common approach is mobile first: write the phone layout, then add rules for wider screens with `min-width`.",

    "Make the screen narrower with the slider. The boxes use `auto-fit` and `minmax`, so they move to fewer columns by themselves, with no media query.",
    {
      live: {
        label: "Boxes that change their number of columns as the screen gets narrower",
        parent: "width:{w}%; display:grid; grid-template-columns:repeat(auto-fit, minmax(110px, 1fr)); gap:8px; background:var(--surface); border-radius:6px; padding:6px",
        items: ["1", "2", "3", "4"],
        controls: [{ key: "w", label: "screen width", min: 30, max: 100, step: 5, value: 100, unit: "%" }],
        code: ".grid {\n  width: {w}%;\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));\n}",
      },
    },

    { heading: "Examples" },
    "The two parts are stacked on a phone. From 700px wide they sit side by side.",
    { code: ".layout { display: grid; gap: 16px; }\n\n@media (min-width: 700px) {\n  .layout { grid-template-columns: 200px 1fr; }\n}" },
    "When the device uses dark mode, the page gets a dark background and light text.",
    { code: "@media (prefers-color-scheme: dark) {\n  body {\n    background: #14201a;\n    color: #eef2ef;\n  }\n}" },
    "You can often avoid a query. `clamp()` takes a smallest size, a preferred size and a largest size, so this heading grows with the window.",
    { code: "h1 {\n  font-size: clamp(1.5rem, 1rem + 3vw, 3rem);\n}" },

    "You will often see `only screen` in front of the condition. `screen` means the rules are not used for printing, and `only` was added for very old browsers. This turns the page red on windows up to 800px wide.",
    { code: "@media only screen and (max-width: 800px) {\n  body {\n    background: red;\n  }\n}" },
    "A page can have several breakpoints. Start with the phone layout and add wider ones in order, so that later rules win.",
    { code: ".products { display: grid; gap: 16px; }\n\n@media (min-width: 600px) {\n  .products { grid-template-columns: repeat(2, 1fr); }\n}\n\n@media (min-width: 900px) {\n  .products { grid-template-columns: repeat(3, 1fr); }\n}" },
    { flow: ["Phone: 1 column", "600px up: 2 columns", "900px up: 3 columns"], caption: "The layout gains columns as the window gets wider." },
    { heading: "Common conditions" },
    { table: [
        ["Condition", "True when"],
        ["`(min-width: 600px)`", "The window is 600px wide or wider"],
        ["`(max-width: 599px)`", "The window is 599px wide or narrower"],
        ["`(orientation: landscape)`", "The window is wider than it is tall"],
        ["`(prefers-color-scheme: dark)`", "The user chose a dark theme"],
        ["`(prefers-reduced-motion: reduce)`", "The user asked for less movement"],
        ["`(hover: hover)`", "The main pointer can hover, like a mouse"],
        ["`print`", "The page is being printed"],
    ] },
    "Join conditions with `and`. A comma means or. Modern browsers also accept `(width >= 600px)`.",

    { heading: "Common mistakes" },
    { list: [
        "Leaving out the viewport `meta` tag, so phone rules do not seem to work.",
        "Writing the media query above the normal rule. The later normal rule then wins.",
        "Writing `and(` with no space. The query does not work.",
        "Using large fixed widths that force sideways scrolling on phones.",
    ] },
    { heading: "Practice" },
    { list: [
        "Make a page that is green on large screens, red on medium screens and yellow on small screens.",
        "Take one of your Flexbox or Grid layouts and make it a single column on a phone.",
        "Then try the shop project in the Projects section.",
    ] },
    { note: "Change `480px` below to see when the layout switches." },
  ],
  code: `<style>
  .cards {
    display: grid;
    gap: 10px;
    font-family: system-ui, sans-serif;
  }
  .cards div { background: #fff3e6; padding: 20px; border-radius: 8px; }

  @media (min-width: 480px) {
    .cards { grid-template-columns: 1fr 1fr 1fr; }
  }
</style>

<div class="cards">
  <div>One</div>
  <div>Two</div>
  <div>Three</div>
</div>`,
  quiz: [
    ask("What does a media query do?", ["Plays video", "Applies rules for matching screens", "Loads images"], 1, "For example, only on screens wider than `480px`."),
    ask("What is mobile first?", ["Writing the phone layout first", "Only supporting phones", "Using an app"], 0, "Then add rules for bigger screens."),
    ask("Which condition matches screens 800px wide and wider?", ["`(max-width: 800px)`", "`(min-width: 800px)`", "`(width: 800px)`"], 1, "`min-width` means at least this wide."),
    ask("Why add the viewport `meta` tag?", ["So phones use their real screen width", "So the page loads faster", "So images are hidden"], 0, "Without it, phones pretend the screen is much wider."),
  ],
};

export default lesson;
