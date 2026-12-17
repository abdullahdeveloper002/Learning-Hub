import { ask } from "@/content/ask";

const lesson = {
  id: "pseudo-classes",
  title: "Pseudo-classes",
  minutes: 7,
  body: [
    { definition: "A pseudo-class is a keyword added to a selector to pick an element in a certain state or position." },
    "A pseudo-class starts with one colon. You do not need to add anything to the HTML.",
    {
      cells: ["1", "2", "3", "4"],
      under: ["li", "li", "li", "li"],
      labels: { 0: ":first-child", 3: ":last-child" },
      braces: [[1, 1, ":nth-child(2)"]],
      mark: [0, 3],
      caption: "Pseudo-classes can pick an item by where it sits in its list.",
    },

    { heading: "Syntax" },
    { syntax: "selector:pseudo-class {\n  property: value;\n}" },
    { table: [
        ["Part", "What it means"],
        ["`selector`", "The element you are looking at"],
        ["`:`", "One colon, with no space before or after it"],
        ["`pseudo-class`", "The state or position, such as `hover`"],
    ] },

    { heading: "When to use pseudo-classes" },
    { list: [
        "To show that a button or link reacts to the mouse or keyboard.",
        "To show the state of a form field, such as checked or disabled.",
        "To give rows of a table or list alternate colours.",
        "To remove a line or margin from the first or last item.",
    ] },

    { heading: "Examples" },
    "The link changes colour on hover, and gets a clear outline when someone reaches it with the keyboard.",
    { code: "a:hover { color: #2f6b4f; }\na:focus-visible { outline: 2px solid #2f6b4f; }" },
    "Every list item has a line under it, except the last one.",
    { code: "li { border-bottom: 1px solid #ccd5cf; }\nli:last-child { border-bottom: none; }" },
    "`:has()` picks an element because of what is inside it. Here a label turns bold when the checkbox inside it is ticked.",
    { code: "label:has(input:checked) {\n  font-weight: bold;\n}" },

    { heading: "Common pseudo-classes" },
    { table: [
        ["Pseudo-class", "Matches"],
        ["`:hover`", "While the pointer is over the element"],
        ["`:focus-visible`", "Focus that should be shown, such as from the keyboard"],
        ["`:first-child` / `:last-child`", "The first / last child of its parent"],
        ["`:nth-child(odd)`", "The 1st, 3rd, 5th child and so on"],
        ["`:disabled`", "A control that is switched off"],
        ["`:active`", "While the element is being pressed"],
        ["`:focus`", "The element that has focus"],
        ["`:focus-within`", "An element with focus inside it"],
        ["`:link` / `:visited`", "Links not yet visited / already visited"],
        ["`:checked`", "A ticked checkbox or selected radio button"],
        ["`:required`", "A field that must be filled in"],
        ["`:user-invalid`", "A field with a wrong value, after the user has used it"],
        ["`:nth-child(3)`", "The third child. `3n` means every third one"],
        ["`:not(.done)`", "Elements that do not have the class `done`"],
        ["`:root`", "The `html` element"],
    ] },

    { heading: "Common mistakes" },
    { list: [
        "Adding a space. `li :first-child` means the first child inside an `li`, not the first `li`.",
        "Expecting `p:first-child` to pick the first paragraph. It matches only when that paragraph is the first child of its parent.",
        "Relying only on `:hover`. Touch screens and keyboards cannot hover in the usual way.",
        "Forgetting that a disabled button can still match `:hover`. Use `button:hover:not(:disabled)`.",
    ] },
    { note: "For links, write the states in this order: `:link`, `:visited`, `:hover`, `:active`. A later rule would otherwise hide an earlier one." },
  ],
  code: `<style>
  li:nth-child(odd) { background: #e8f1ec; }
  button:hover { background: #2f6b4f; color: white; }
  button:disabled { opacity: 0.4; }
</style>

<ul><li>One</li><li>Two</li><li>Three</li></ul>
<button>Hover me</button>
<button disabled>Disabled</button>`,
  quiz: [
    ask("Which styles a hovered link?", ["`a:hover`", "`a::hover`"], 0, "States use a single colon."),
    ask("What does `:nth-child(odd)` match?", ["Only the first", "Items 1, 3, 5..."], 1, "Odd positions among siblings."),
    ask("Which matches a ticked checkbox?", ["`:active`", "`:checked`", "`:focus`"], 1, "`:checked` is for ticked checkboxes and selected radio buttons."),
    ask("What does `li:last-child` match?", ["An `li` that is the last child of its parent", "The last element inside every `li`", "Every `li` except the first"], 0, "The selector checks the position of the `li` itself."),
  ],
};

export default lesson;
