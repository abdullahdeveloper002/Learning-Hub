import { ask } from "@/content/ask";

const lesson = {
  id: "selectors",
  title: "Selectors",
  minutes: 11,
  body: [
    { definition: "A selector is the part of a CSS rule that says which elements the rule applies to." },
    "You can pick elements in several ways: by tag name, by class, by id, by an attribute, or by where the element sits in the page.",
    {
      tree: ["body", ["nav", ["a"], ["a"]], ["main", ["p.red"], ["p"]]],
      mark: ["a"],
      caption: "The selector `nav a` picks the two links that sit inside `nav`. The paragraphs in `main` are not picked.",
    },

    { heading: "Syntax" },
    { syntax: "selector {\n  property: value;\n}\n\nfirst-selector, second-selector {\n  property: value;\n}" },
    { table: [
        ["Part", "What it means"],
        ["`selector`", "A pattern such as `p`, `.card` or `#title`"],
        ["`,`", "Joins selectors, so one rule styles all of them"],
        ["`{ }`", "Holds the declarations for the chosen elements"],
    ] },

    { heading: "When to use which selector" },
    { list: [
        "A tag selector, to give all elements of one kind a basic style.",
        "A class selector, for a style you want to reuse. This is the one you will use most.",
        "An id selector, for one special element. An id should appear only once on a page.",
        "A combined selector, to style an element only in a certain place.",
    ] },

    { heading: "Examples" },
    "A class starts with a dot. Every element with `class=\"card\"` gets a border.",
    { code: ".card {\n  border: 1px solid gray;\n  padding: 16px;\n}" },
    "A space means inside. This styles links that are inside a `nav` element, and no other links.",
    { code: "nav a {\n  color: #2f6b4f;\n}" },
    "An attribute selector uses square brackets. This styles only email fields.",
    { code: "input[type=\"email\"] {\n  border: 2px solid #2f6b4f;\n}" },

    "The three selectors you will meet first are the element, id and class selectors. An element selector uses the tag name, an id selector starts with `#`, and a class selector starts with a dot.",
    { code: "h2 {\n  color: blue;\n}\n\n#first {\n  color: white;\n  background: black;\n}\n\n.red {\n  background: red;\n}" },
    "A comma groups selectors, so you write the declarations only once. Here all three headings and every `div` get blue text.",
    { code: "h1, h2, h3, div {\n  color: blue;\n}" },
    "An element and a class written together, with no space, pick only that element with that class. This styles `<p class=\"red\">` but not `<div class=\"red\">`.",
    { code: "p.red {\n  color: red;\n}" },
    "The universal selector `*` picks every element. Many sites use it first to remove the browser's default spacing.",
    { code: "* {\n  margin: 0;\n  padding: 0;\n}" },
    { heading: "Selector reference" },
    { table: [
        ["Selector", "Picks"],
        ["`p`", "Every paragraph"],
        ["`.card`", "Elements with class `card`"],
        ["`#title`", "The element with id `title`"],
        ["`*`", "Every element"],
        ["`p.note`", "Paragraphs that also have class `note`"],
        ["`div p`", "Paragraphs anywhere inside a `div`"],
        ["`div > p`", "Paragraphs that are direct children of a `div`"],
        ["`h2 + p`", "The paragraph that comes right after an `h2`"],
        ["`h2 ~ p`", "All later paragraphs next to an `h2`, in the same parent"],
        ["`[href]`", "Elements that have an `href` attribute"],
        ["`[href^=\"https\"]`", "Elements whose `href` starts with `https`"],
        ["`[href$=\".pdf\"]`", "Elements whose `href` ends with `.pdf`"],
        ["`a:hover`", "A link while the mouse is over it"],
    ] },
    "When two rules clash, the more specific one wins: an id beats a class, and a class beats a tag.",

    { heading: "Common mistakes" },
    { list: [
        "Forgetting the dot or the `#`. `card` looks for a `<card>` tag, not the class.",
        "Adding or removing a space. `p.note` and `p .note` pick different elements.",
        "Writing the dot in HTML. Use `class=\"card\"`, not `class=\".card\"`.",
        "Making one mistake in a comma list. The browser usually throws away the whole rule.",
    ] },
    { heading: "Practice" },
    { list: [
        "Make a `div` with the class `red` that has a red background and white text.",
        "Give an element the id `first` and style it with `#first`.",
        "Use one grouped rule to colour `h1`, `h2` and `p` blue.",
        "Add the class `red` to a `p` and to a `div`, then change `.red` into `p.red`. What stops matching?",
    ] },
    { note: "Prefer classes. They are easy to reuse, and they are easy to override later." },
  ],
  code: `<style>
  p { color: gray; }
  .highlight { color: darkorange; }
  #title { color: royalblue; }
  a:hover { background: gold; }
</style>

<h2 id="title">Picked by id</h2>
<p>Picked by tag.</p>
<p class="highlight">Picked by class.</p>
<a href="#">Hover over me</a>`,
  quiz: [
    ask("How do you select the class `card`?", ["`#card`", "`.card`", "`card`"], 1, "A dot means class; `#` means id."),
    ask("Which wins: `.note` or `p`?", ["`.note`", "`p`", "Neither"], 0, "A class is more specific than a tag."),
    ask("What does `nav a` pick?", ["Links inside a `nav` element", "All `nav` elements and all links", "Only the first link"], 0, "A space between selectors means inside."),
    ask("Which picks only the direct children?", ["`ul li`", "`ul > li`", "`ul, li`"], 1, "`>` means a direct child."),
  ],
};

export default lesson;
