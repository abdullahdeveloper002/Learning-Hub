import { ask } from "@/content/ask";

const lesson = {
  id: "modern-selectors",
  title: "Modern selectors",
  minutes: 7,
  body: [
    { definition: "Modern selectors such as `:is()`, `:where()`, `:not()` and `:has()` take other selectors in brackets, so one short rule can do the work of many." },
    "Older CSS made you repeat long lists of selectors, and it could not look at what is inside an element. These four selectors fix both. They work in all current browsers.",
    {
      tree: ["article", ["h2"], ["img"], ["p"]],
      mark: ["article"],
      caption: "`article:has(img)` picks the article, not the image. The rule looks down at the children and styles the parent.",
    },

    { heading: "Syntax" },
    { syntax: "selector:is(a, b, c) { }\nselector:where(a, b, c) { }\nselector:not(a) { }\nselector:has(child) { }" },
    { table: [
        ["Selector", "What it matches"],
        ["`:is(a, b)`", "Anything that matches `a` or `b`. Counts as the strongest one inside"],
        ["`:where(a, b)`", "The same, but it always has zero specificity"],
        ["`:not(a)`", "Anything that does not match `a`"],
        ["`:has(a)`", "An element that contains something matching `a`"],
    ] },

    { heading: "When to use them" },
    { list: [
        "`:is()` to stop repeating a parent in a long list.",
        "`:where()` for base styles that are easy to override.",
        "`:not()` to style everything except one case.",
        "`:has()` to style a parent by its children, or a field by its state.",
    ] },

    { heading: "Examples" },
    "`:is()` shortens a list. These two rules are the same.",
    { code: "/* long */\nheader a:hover, nav a:hover, footer a:hover {\n  color: green;\n}\n\n/* short */\n:is(header, nav, footer) a:hover {\n  color: green;\n}" },
    "`:where()` does the same job, but the rule is easy to override, because its specificity is zero. It is good for starting styles.",
    { code: ":where(ul, ol) {\n  padding-left: 1.2rem;\n}\n\n.menu {\n  padding-left: 0; /* wins, with no fight */\n}" },
    "`:not()` skips something. Here every item gets a line, except the last one.",
    { code: "li:not(:last-child) {\n  border-bottom: 1px solid #dddddd;\n}" },
    "`:has()` is the one CSS could not do before: look inside, then style the outside.",
    { code: "/* a card that has an image */\n.card:has(img) {\n  display: grid;\n  grid-template-columns: 120px 1fr;\n}\n\n/* a field that is invalid */\n.field:has(input:invalid) {\n  border-color: crimson;\n}\n\n/* a heading followed by a paragraph */\nh2:has(+ p) {\n  margin-bottom: 4px;\n}" },
    {
      compare: [
        { title: "Before", lines: ["Add a class `has-image` to each card in HTML or JavaScript.", "Style `.has-image`."] },
        { title: "With :has()", tone: "good", lines: ["Write `.card:has(img)`.", "The browser finds the cards for you."] },
      ],
      caption: ":has() moves the work from your HTML to your CSS.",
    },

    { heading: "Ways to combine them" },
    { table: [
        ["Written", "Meaning"],
        ["`a:not(.active)`", "Links that are not active"],
        ["`input:not(:checked)`", "Boxes that are not ticked"],
        ["`form:has(:invalid)`", "A form with at least one wrong field"],
        ["`li:has(> ul)`", "An item with its own sub-list"],
        ["`:is(h1, h2, h3):hover`", "A heading of any level, hovered"],
        ["`:not(:has(img))`", "Something with no image inside"],
    ] },

    { heading: "Common mistakes" },
    { list: [
        "Using `:is()` and expecting no extra strength. It takes the strongest selector inside it. Use `:where()` for zero.",
        "Putting `:has()` on huge parts of the page, such as `body:has(...)`, with a very complex test. Keep it small.",
        "Expecting `:not(.a, .b)` to mean not `.a`, or not `.b`. It means neither `.a` nor `.b`.",
        "Forgetting that `:has()` looks at what is inside, not at what is outside.",
    ] },
    { note: "If your code needs a class only to say 'this one has an image', try `:has()` first." },
  ],
  code: `<style>
  body { font-family: system-ui, sans-serif; }
  ul { list-style: none; padding: 0; max-width: 260px; }
  li { padding: 8px 0; }
  li:not(:last-child) { border-bottom: 1px solid #dddddd; }

  .card { border: 1px solid #cccccc; border-radius: 8px; padding: 12px; margin-bottom: 10px; max-width: 260px; }
  .card:has(img) { background: #eef6f1; border-color: #2f6b4f; }
  .card:has(input:checked) { outline: 2px solid #2f6b4f; }
</style>

<ul>
  <li>One</li>
  <li>Two</li>
  <li>Three</li>
</ul>

<div class="card">A plain card</div>
<div class="card"><img src="data:image/gif;base64,R0lGODlhAQABAAAAACw=" width="20" height="20" alt=""> A card with an image</div>
<label class="card"><input type="checkbox"> Tick me and the card gets an outline</label>`,
  quiz: [
    ask("Which selector styles a parent by what is inside it?", ["`:is()`", "`:has()`", "`:not()`"], 1, "`:has()` looks at the children."),
    ask("What is the difference between `:is()` and `:where()`?", ["`:where()` has zero specificity", "`:is()` is faster", "`:where()` works only on links"], 0, "That makes `:where()` rules easy to override."),
    ask("What does `li:not(:last-child)` match?", ["Only the last item", "Every item except the last", "No items"], 1, "`:not()` flips the test inside its brackets."),
    ask("What does `form:has(:invalid)` match?", ["A form with a wrong field inside", "A field inside a form", "A form with no fields"], 0, "The form is picked, because of what it contains."),
  ],
};

export default lesson;
