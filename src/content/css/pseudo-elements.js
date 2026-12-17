import { ask } from "@/content/ask";

const lesson = {
  id: "pseudo-elements",
  title: "Pseudo-elements",
  minutes: 6,
  body: [
    { definition: "A pseudo-element is a keyword added to a selector to style one part of an element, or to create an extra piece that is not in the HTML." },
    "A pseudo-element starts with two colons.",
    {
      cells: ["::before", "the content", "::after"],
      under: ["added by CSS", "from the HTML", "added by CSS"],
      mark: [0, 2],
      caption: "`::before` and `::after` add a piece before and after the content of an element. They exist only in the CSS.",
    },
    "`::before` and `::after` need a `content` value to appear.",

    { heading: "Syntax" },
    { syntax: "selector::pseudo-element {\n  content: \"text\";\n  property: value;\n}" },
    { table: [
        ["Part", "What it means"],
        ["`selector`", "The element the piece belongs to"],
        ["`::`", "Two colons mark a pseudo-element"],
        ["`pseudo-element`", "The part, such as `before` or `first-line`"],
        ["`content`", "Used with `::before` and `::after`. It can be an empty `\"\"`"],
    ] },

    { heading: "When to use pseudo-elements" },
    { list: [
        "To add small decorations, such as an arrow, a line or an icon.",
        "To style the first letter or first line of a text.",
        "To change the look of list bullets or field hints.",
        "To avoid adding empty elements to the HTML just for style.",
    ] },

    { heading: "Examples" },
    "An arrow appears after every link with the class `more`.",
    { code: ".more::after {\n  content: \" →\";\n}" },
    "An empty `content` makes a short coloured bar under each `h2`.",
    { code: "h2::after {\n  content: \"\";\n  display: block;\n  width: 48px;\n  height: 4px;\n  background: #2f6b4f;\n}" },
    "The list numbers or bullets turn green, while the text stays as it was.",
    { code: "li::marker {\n  color: #2f6b4f;\n}" },

    { heading: "List of pseudo-elements" },
    { table: [
        ["Pseudo-element", "What it styles"],
        ["`::before`", "A new piece at the start, inside the element"],
        ["`::after`", "A new piece at the end, inside the element"],
        ["`::first-letter`", "The first letter of a block, including one added by `::before`"],
        ["`::first-line`", "The first line as it appears on screen"],
        ["`::marker`", "The bullet or number of a list item"],
        ["`::placeholder`", "The hint text in an empty field"],
        ["`::selection`", "Text the user has selected"],
    ] },

    { heading: "Common mistakes" },
    { list: [
        "Leaving out `content`. `::before` and `::after` then do not appear.",
        "Using `::before` on `img` or `input`. It does not work on them.",
        "Setting `width` on `::after` without changing `display`. It is `inline` by default.",
        "Putting important information in `content`. It is not part of the real page text.",
    ] },
    { note: "You may see `:before` with one colon in old code. It still works, but use two colons." },
  ],
  code: `<style>
  .tip::before { content: "Tip: "; font-weight: bold; color: #2f6b4f; }
  p::first-letter { font-size: 1.6em; }
  ::selection { background: #ffe9a8; }
</style>

<p class="tip">Select some of this text.</p>
<p>The first letter here is bigger.</p>`,
  quiz: [
    ask("What must `::before` have to show?", ["`content`", "`display: none`"], 0, "Without content it is not created."),
    ask("How many colons do pseudo-elements use?", ["One", "Two"], 1, "Two colons tell them apart from states."),
    ask("Which styles the bullet of a list item?", ["`::marker`", "`::before-list`", "`:bullet`"], 0, "`::marker` covers bullets and numbers."),
    ask("Where does `::after` add its content?", ["After the whole page", "Before the element", "At the end, inside the element"], 2, "It acts like a last child of the element."),
  ],
};

export default lesson;
