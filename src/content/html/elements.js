import { ask } from "@/content/ask";

const lesson = {
  id: "elements",
  title: "HTML elements",
  minutes: 8,
  body: [
    { definition: "An element is one piece of a page, such as a paragraph, a link or a picture. It usually has an opening tag, some content and a closing tag." },
    "Elements can sit inside other elements. This is called nesting. The browser reads the whole page as a tree: one element at the top, with other elements inside it.",
    "Some elements have no content, so they have no closing tag. They are called void elements, for example `<br>`, `<hr>`, `<img>` and `<input>`.",

    { heading: "Syntax" },
    { syntax: "<tagname>content</tagname>\n<tagname>" },
    "The first line is a normal element. The second line is a void element.",
    {
      table: [
        ["Part", "What it means"],
        ["`<tagname>`", "The opening tag. The name says which kind of element it is"],
        ["`content`", "Text, other elements, or both"],
        ["`</tagname>`", "The closing tag. Void elements do not have one"],
      ],
    },

    "In short, an element is the start tag, the content and the end tag together.",
    { cells: ["<p>", "Hello", "</p>"], mark: [1], under: ["start tag", "content", "end tag"], caption: "One element has three parts." },

    { heading: "Capital letters" },
    "HTML does not care about capital letters in tag names, so `<H1>` and `<h1>` mean the same. Write small letters anyway, because that is the usual style.",
    "File names are different. On many servers `Photo.jpg` and `photo.jpg` are two files, and the values of `id` and `class` also care about capitals.",

    { heading: "When to use which element" },
    {
      list: [
        "Choose the element by what the content is, not by how it looks.",
        "Use `<p>` for a paragraph, `<h1>` to `<h6>` for headings and `<ul>` for a list.",
        "Use `<div>` to group several elements when no more exact element fits.",
      ],
    },

    { heading: "Examples" },
    "A normal element with text inside. The browser shows the sentence as a paragraph.",
    { code: `<p>The shop opens at nine.</p>` },
    "Nested elements. The heading and the paragraph are inside the `<div>`, and `<strong>` is inside the paragraph, so the word \"free\" looks bold.",
    {
      code: `<div>
  <h2>Offer</h2>
  <p>Delivery is <strong>free</strong> today.</p>
</div>`,
    },
    { tree: ["div", "h2", ["p", "strong"]], caption: "The div is the parent. The h2 and the p are its children." },
    "The browser reads the page from the top and keeps a pile of the elements that are open. A start tag puts an element on the pile. An end tag takes the newest one off. That is why elements must close in the opposite order they opened.",
    {
      steps: {
        lanes: ["Open elements"],
        stack: true,
        frames: [
          { cells: [], note: "The browser starts reading. Nothing is open yet." },
          { cells: ["div"], mark: ["div"], note: "It reads <div>. The div is open." },
          { cells: ["div", "p"], mark: ["p"], note: "It reads <p>. The p opens inside the div." },
          { cells: ["div", "p", "strong"], mark: ["strong"], note: "It reads <strong>. The strong opens inside the p." },
          { cells: ["div", "p"], note: "It reads </strong>. The newest open element closes first." },
          { cells: ["div"], note: "It reads </p>. Now the p closes." },
          { cells: [], note: "It reads </div>. Everything is closed. The elements closed in the opposite order they opened." },
        ],
      },
    },
    "Void elements stand alone. `<br>` starts a new line and `<hr>` draws a dividing line.",
    {
      code: `<p>Line one<br>Line two</p>
<hr>
<p>A new part starts here.</p>`,
    },

    { heading: "Common elements" },
    {
      table: [
        ["Element", "Used for", "Closing tag"],
        ["`<h1>` to `<h6>`", "Headings", "Yes"],
        ["`<p>`", "A paragraph", "Yes"],
        ["`<a>`", "A link", "Yes"],
        ["`<ul>`, `<li>`", "A list and its items", "Yes"],
        ["`<div>`", "A group of elements", "Yes"],
        ["`<span>`", "A few words inside a line", "Yes"],
        ["`<img>`", "An image", "No"],
        ["`<input>`", "A form field", "No"],
        ["`<br>`", "A line break", "No"],
        ["`<hr>`", "A break between topics", "No"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Crossing tags, as in `<b><i>Hi</b></i>`. Write `<b><i>Hi</i></b>`.",
        "Adding a closing tag to a void element. There is no `</img>` or `</input>`.",
        "Writing `<div />` to make an empty box. The browser ignores the slash and treats it as an opening tag. Write `<div></div>`.",
        "Trusting the page because it still shows. The browser guesses how to fix broken tags, and its guess may not be what you meant.",
      ],
    },
    { note: "Close the inner element before the outer one. Indent nested elements so you can see what is inside what." },
  ],
  code: `<div>
  <h2>A box</h2>
  <p>This paragraph is <strong>inside</strong> the box.</p>
  <hr>
  <p>The line above is an element with no closing tag.</p>
</div>`,
  quiz: [
    ask("Which element has no closing tag?", ["`<br>`", "`<p>`", "`<div>`"], 0, "`<br>` only starts a new line, so there is nothing to close."),
    ask("What is correct nesting?", ["`<b><i>Hi</b></i>`", "`<b><i>Hi</i></b>`"], 1, "The tag opened last is closed first."),
    ask("What do we call an element with no content and no closing tag?", ["A block element", "A void element", "A nested element"], 1, "`<br>` and `<img>` are void elements."),
    ask("How do you write an empty `div`?", ["`<div />`", "`<div>`", "`<div></div>`"], 2, "A `div` always needs its closing tag."),
  ],
};

export default lesson;
