import { ask } from "@/content/ask";

const lesson = {
  id: "css-architecture",
  title: "Organising your CSS",
  minutes: 7,
  body: [
    { definition: "CSS architecture is the set of habits for naming classes and splitting files, so that a large stylesheet stays easy to read and safe to change." },
    "A small page is easy to style. A big site with hundreds of rules is not: you change one rule and something far away breaks. A few clear habits prevent most of that. They are not about new CSS. They are about order.",
    {
      tree: ["styles", ["base", "reset.css", "typography.css"], ["components", "button.css", "card.css", "nav.css"], ["layout", "grid.css"], ["utilities", "helpers.css"]],
      mark: ["components"],
      caption: "One way to split the files. Each folder has one job, and a component has one file.",
    },

    { heading: "Syntax" },
    { syntax: ".block { }\n.block__element { }\n.block--modifier { }" },
    { table: [
        ["Part", "What it means", "Example"],
        ["Block", "A whole part that stands alone", "`card`"],
        ["Element", "A piece inside the block. Two underscores", "`card__title`"],
        ["Modifier", "A variation. Two dashes", "`card--featured`"],
    ] },
    "This habit is called BEM, short for block, element, modifier. It is one popular way to name classes, and you can use another if your team does. What matters is that names say what a thing is, and that everyone follows the same rule.",

    { heading: "Good and bad names" },
    {
      compare: [
        { title: "Hard to keep", tone: "bad", lines: [".green-box", ".left", ".box2", "#header .nav ul li a", "Names say how it looks, or where it is, and the selector is long."] },
        { title: "Easy to keep", tone: "good", lines: [".card", ".card__title", ".card--featured", ".nav__link", "Names say what it is, and every selector is one class."] },
      ],
      caption: "A class name should still be true after the design changes.",
    },

    { heading: "Habits that help" },
    { list: [
        "Style with classes, not with tags or ids. Classes are easy to reuse and to override.",
        "Keep selectors short. One class is best, and two or three at most.",
        "One component, one file. Name the file after the class.",
        "Put colours, sizes and spacing in variables, set in one place.",
        "Use layers or the order of files to put reset, base, components and utilities in order.",
        "Write a short comment at the top of each file for what it is for.",
    ] },

    { heading: "Examples" },
    "A component with BEM names. Every rule has one class, so nothing fights.",
    { code: ".card {\n  padding: var(--space-3);\n  border-radius: var(--radius);\n}\n\n.card__title {\n  font-size: 1.1rem;\n}\n\n.card--featured {\n  border: 2px solid var(--brand);\n}" },
    "The HTML uses the same names, and the modifier is added next to the block.",
    { code: "<article class=\"card card--featured\">\n  <h2 class=\"card__title\">Hello</h2>\n</article>" },
    "A main file can list the order of the layers, and import each part.",
    { code: "@layer reset, base, components, utilities;\n\n@import url(\"base/reset.css\") layer(reset);\n@import url(\"components/card.css\") layer(components);\n@import url(\"utilities/helpers.css\") layer(utilities);" },
    "A small utility class does one thing. You use it for rare, one-off changes.",
    { code: ".visually-hidden {\n  position: absolute;\n  width: 1px;\n  height: 1px;\n  overflow: hidden;\n  clip-path: inset(50%);\n}" },

    { heading: "Common mistakes" },
    { list: [
        "Naming by looks, such as `.red-text`. When the colour changes, the name lies.",
        "Writing long selectors like `#page .sidebar ul li a`. They are hard to override later.",
        "Using `!important` to win. Fix the order, or the layer, instead.",
        "Copying the same colour into fifty places. Use a variable.",
        "Making one huge file with no order. Split it by job.",
    ] },
    { note: "The best system is the one your whole team follows. A simple rule used by everyone beats a perfect rule used by half." },
  ],
  code: `<style>
  :root { --brand: #2f6b4f; --radius: 10px; --space: 14px; }
  body { font-family: system-ui, sans-serif; }

  .card { padding: var(--space); border: 1px solid #cccccc; border-radius: var(--radius); max-width: 260px; margin-bottom: 12px; }
  .card__title { margin: 0 0 6px; font-size: 1.1rem; }
  .card--featured { border: 2px solid var(--brand); background: #eef6f1; }
</style>

<article class="card">
  <h2 class="card__title">Normal</h2>
  <p>Block, element and no modifier.</p>
</article>

<article class="card card--featured">
  <h2 class="card__title">Featured</h2>
  <p>The same block, with a modifier.</p>
</article>`,
  quiz: [
    ask("What do the letters in BEM stand for?", ["Block, element, modifier", "Border, element, margin", "Base, extra, main"], 0, "They are the three parts of a BEM class name."),
    ask("Which class name is the best?", ["`.red-box`", "`.card--featured`", "`.left2`"], 1, "It says what it is, not how it looks or where it is."),
    ask("Why keep selectors short?", ["They are easy to override and to reuse", "They load faster", "They are required by CSS"], 0, "A long selector is strong, and fighting it makes a mess."),
    ask("What is better than `!important` for winning a fight between rules?", ["A later layer or a clearer order", "A longer selector", "A bigger font"], 0, "Fix the order, and no force is needed."),
  ],
};

export default lesson;
