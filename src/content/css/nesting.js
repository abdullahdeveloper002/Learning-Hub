import { ask } from "@/content/ask";

const lesson = {
  id: "nesting",
  title: "CSS nesting",
  minutes: 7,
  body: [
    { definition: "CSS nesting lets you write one rule inside another, so the styles for a part of a page sit together with the styles for the whole." },
    "Without nesting, you repeat the same parent name again and again. With nesting, you write it once, and put the rules for what is inside it between its curly brackets. This works in all current browsers, with no extra tool.",
    {
      compare: [
        { title: "Flat rules", lines: [".card { ... }", ".card h2 { ... }", ".card p { ... }", ".card:hover { ... }", "`.card` is written four times."] },
        { title: "Nested rules", tone: "good", lines: [".card {", "  h2 { ... }", "  p { ... }", "  &:hover { ... }", "}", "`.card` is written once."] },
      ],
      caption: "Both versions give the same result. The nested one keeps everything about .card in one place.",
    },

    { heading: "Syntax" },
    { syntax: "parent {\n  property: value;\n\n  child { property: value; }\n  &:state { property: value; }\n  &.extra { property: value; }\n  .outside & { property: value; }\n}" },
    { table: [
        ["Part", "What it means"],
        ["`parent`", "The outer rule. Its selector is the starting point"],
        ["`child`", "A rule inside. It matches elements inside the parent"],
        ["`&`", "A stand-in for the parent selector"],
        ["`&:state`", "The parent itself, in a state such as `:hover`"],
        ["`&.extra`", "The parent that also has another class"],
    ] },

    { heading: "When to use nesting" },
    { list: [
        "To keep the styles of one component together.",
        "To style hover and focus states next to the normal rule.",
        "To put a media query inside the rule it changes.",
        "To avoid long repeated selector names.",
    ] },

    { heading: "Examples" },
    "A rule inside another one matches the elements inside the parent. This is the same as writing `.card h2` and `.card p`.",
    { code: ".card {\n  padding: 16px;\n\n  h2 { margin: 0 0 8px; }\n  p  { color: gray; }\n}" },
    "The `&` sign stands for the parent. Use it when the child is the parent itself, in another state, or with another class.",
    { code: ".button {\n  background: green;\n\n  &:hover { background: darkgreen; }\n  &.danger { background: brown; }\n}" },
    "Put `&` after the child to ask where the parent sits. Here the rule means: a `.card` that is inside `.dark`.",
    { code: ".card {\n  background: white;\n\n  .dark & {\n    background: #222222;\n  }\n}" },
    "A media query can sit inside the rule it changes. You no longer need to repeat the selector in a separate block.",
    { code: ".card {\n  padding: 12px;\n\n  @media (min-width: 600px) {\n    padding: 24px;\n  }\n}" },
    {
      tree: [".card", ["h2"], ["p"], ["&:hover"], ["@media"]],
      mark: ["&:hover"],
      caption: "The nested rule for .card as a tree. Each branch is a rule that belongs to the card.",
    },

    { heading: "Ways to write nesting" },
    { table: [
        ["Written inside `.card`", "Same as"],
        ["`h2 { }`", "`.card h2 { }`"],
        ["`& h2 { }`", "`.card h2 { }`"],
        ["`&:hover { }`", "`.card:hover { }`"],
        ["`&.big { }`", "`.card.big { }`"],
        ["`> p { }`", "`.card > p { }`"],
        ["`.dark & { }`", "`.dark .card { }`"],
    ] },

    { heading: "Common mistakes" },
    { list: [
        "Forgetting `&` for hover. `:hover { }` alone means a child that is hovered, not the card.",
        "Nesting too deep. After three levels, the selector gets hard to read and hard to override.",
        "Building a name from the parent, such as `&-title`. This does not work in plain CSS.",
        "Putting plain declarations after a nested rule in older browsers. Write the declarations first.",
    ] },
    { note: "If you read a long nested block and cannot say what it matches, it is nested too deep. Flatten it." },
  ],
  code: `<style>
  .card {
    font-family: system-ui, sans-serif;
    max-width: 260px;
    padding: 16px;
    border: 1px solid #cccccc;
    border-radius: 10px;

    h2 { margin: 0 0 6px; font-size: 1.1rem; }
    p  { margin: 0; color: gray; }

    &:hover { border-color: #2f6b4f; }
    &.featured { background: #eef6f1; }

    @media (min-width: 500px) {
      padding: 28px;
    }
  }
</style>

<div class="card">
  <h2>Normal card</h2>
  <p>Hover over me.</p>
</div>
<br>
<div class="card featured">
  <h2>Featured card</h2>
  <p>I have two classes.</p>
</div>`,
  quiz: [
    ask("What does `&` mean inside a nested rule?", ["The parent selector", "Both of two classes", "A comment"], 0, "It stands in for the selector of the outer rule."),
    ask("Which nested rule styles the card when the mouse is over it?", ["`:hover { }`", "`&:hover { }`", "`hover { }`"], 1, "Without `&`, the rule would be about a hovered child."),
    ask("Where can a media query go with nesting?", ["Only at the top of the file", "Inside the rule it changes", "It cannot be nested"], 1, "Then the changes sit next to the normal styles."),
    ask("What does `.dark & { }` inside `.card` match?", ["A `.card` that is inside `.dark`", "A `.dark` inside a `.card`", "Both classes on one element"], 0, "`&` is the card, and `.dark` comes before it."),
  ],
};

export default lesson;
