import { ask } from "@/content/ask";

const lesson = {
  id: "combinators",
  title: "Combinators",
  minutes: 7,
  body: [
    { definition: "A combinator is a sign between two selectors that says how the two elements must be related in the HTML." },
    "HTML elements sit inside each other like a family tree. An element inside another is its child or descendant. Elements with the same parent are siblings. Combinators use these family links, so you can style an element because of where it is, without adding a class to it.",
    {
      tree: ["ul.menu", ["li", ["ul", ["li sub"]]], ["li"]],
      mark: ["li"],
      caption: "`.menu > li` picks only the two top items (green). `.menu li` would also pick the inner `li sub`.",
    },

    { heading: "Syntax" },
    { syntax: "first combinator second {\n  property: value;\n}" },
    { table: [
        ["Part", "What it means"],
        ["`first`", "The element to start from. It is not styled by this rule"],
        ["`combinator`", "A space, `>`, `+` or `~`"],
        ["`second`", "The element that gets the style"],
        ["`property: value;`", "The style for the second element"],
    ] },

    { heading: "When to use combinators" },
    { list: [
        "To style links in a menu differently from links in the text.",
        "To reach only the top level of a list that has lists inside it.",
        "To change the paragraph that comes right after a heading.",
        "To add space between items, but not before the first one.",
    ] },

    { heading: "Examples" },
    "A space means anywhere inside. The `>` sign means only one level down. The border goes on the top items, not on the items of a list inside them.",
    { code: ".menu li {\n  padding: 4px;\n}\n.menu > li {\n  border-bottom: 1px solid gray;\n}" },
    "`+` picks the very next sibling. Only the first paragraph after each `h2` gets bigger text.",
    { code: "h2 + p {\n  font-size: 1.2rem;\n}" },
    "`li + li` means an item that comes after another item. So every item except the first gets space above it.",
    { code: "li + li {\n  margin-top: 8px;\n}" },

    { heading: "The four combinators" },
    { table: [
        ["Combinator", "Name", "What it picks"],
        ["`a b`", "Descendant", "Every `b` inside an `a`, at any depth"],
        ["`a > b`", "Child", "Every `b` that is directly inside an `a`"],
        ["`a + b`", "Next sibling", "The `b` that comes immediately after an `a`"],
        ["`a ~ b`", "Later sibling", "Every `b` that comes after an `a`, in the same parent"],
    ] },
    "The two sibling combinators only look forward. To style an element because of what comes after it, use `:has()`. For example, `h2:has(+ p)` picks an `h2` that has a paragraph right after it.",

    { heading: "Common mistakes" },
    { list: [
        "Using `>` and skipping a level. `ul > a` finds nothing when each link is inside an `li`.",
        "Writing `table > tr`. The browser puts a `tbody` between them, even when you did not type it.",
        "Expecting `h2 + p` to work when something else, such as an image, is between the two.",
        "Setting `color` with `>` and seeing deeper text change too. Children inherit the colour from their parent.",
        "Writing long chains such as `div > ul > li > a`. They break when the HTML changes. A class is often better.",
    ] },
    { note: "The combinator itself adds no strength to a rule. `ul > li` and `ul li` have the same specificity." },
  ],
  code: `<style>
  h3, p { margin: 4px 0; }
  .card > p { background: #e8f1ec; }
  h3 + p { font-weight: bold; }
  h3 ~ p { color: #2e8b57; }
</style>

<div class="card">
  <p>A child of the card.</p>
  <div><p>A grandchild: no background.</p></div>
</div>
<h3>Notes</h3>
<p>Right after the heading.</p>
<p>A later sibling.</p>`,
  quiz: [
    ask("Which picks only the direct children of a `div`?", ["`div p`", "`div ~ p`", "`div > p`"], 2, "`>` goes down exactly one level."),
    ask("What does `h2 + p` pick?", ["The paragraph immediately after an `h2`", "Every paragraph after an `h2`", "A paragraph inside an `h2`"], 0, "`+` means the very next sibling."),
    ask("Which picks all later sibling paragraphs after an `h2`?", ["`h2 + p`", "`h2 ~ p`", "`h2 > p`"], 1, "`~` reaches every following sibling with the same parent."),
    ask("What does `nav a` pick?", ["Only links that are direct children of `nav`", "Every `nav` and every link", "Every link inside a `nav`, at any depth"], 2, "A space is the descendant combinator."),
  ],
};

export default lesson;
