import { ask } from "@/content/ask";

const lesson = {
  id: "dom-id-class",
  title: "The DOM, id and class",
  minutes: 7,
  body: [
    { definition: "The DOM (Document Object Model) is the tree of objects that the browser builds from your HTML, and CSS styles the elements of that tree." },
    "When a page loads, the browser reads the HTML and builds the DOM. An element written inside another becomes its child, so the whole page forms a family tree that starts at `html`.",
    { code: "<html>\n  <head>\n    <title>My page</title>\n  </head>\n  <body>\n    <h1>Hello</h1>\n    <div>\n      <p>First</p>\n      <p>Second</p>\n    </div>\n  </body>\n</html>" },
    { tree: ["html", ["head", "title"], ["body", "h1", ["div", "p", "p"]]], mark: ["div"], caption: "The DOM of the page above. The marked div is a child of body and the parent of two p elements." },
    "To style one part of this tree, you often give elements an `id` or a `class` in the HTML.",

    { heading: "Syntax" },
    { syntax: "<div id=\"unique-name\" class=\"group-one group-two\">\n  ...\n</div>\n\n#unique-name { property: value; }\n.group-one   { property: value; }" },
    { table: [
        ["Part", "What it means"],
        ["`id`", "A name for one element only. In CSS it starts with `#`"],
        ["`class`", "A group name that many elements can share. In CSS it starts with a dot"],
        ["Spaces in `class`", "They separate several classes on one element"],
    ] },

    { heading: "id or class?" },
    { table: [
        ["Question", "`id`", "`class`"],
        ["How many elements can use the same name?", "One", "Any number"],
        ["How many can one element have?", "One", "Several"],
        ["Best for", "One special part of the page", "A style you want to reuse"],
    ] },

    { heading: "Examples" },
    "Two elements share the class `note`, so one rule styles both.",
    { code: "<p class=\"note\">Save your file.</p>\n<div class=\"note\">Then refresh the page.</div>\n\n<style>\n  .note { color: teal; }\n</style>" },
    "One element can have several classes. It gets the rules of all of them.",
    { code: "<div id=\"first\" class=\"big green boxed\">Hello</div>\n\n<style>\n  #first { padding: 16px; }\n  .big   { font-size: 2rem; }\n  .green { color: green; }\n  .boxed { border: 2px solid gray; }\n</style>" },

    { heading: "Common mistakes" },
    { list: [
        "Using the same `id` on two elements. Each id must appear only once on a page.",
        "Separating classes with commas. Use spaces: `class=\"big green\"`.",
        "Writing `#` or `.` in the HTML. They belong only in the CSS.",
        "Putting spaces inside one name. `class=\"main title\"` is two classes. Write `main-title` for one.",
    ] },

    { heading: "Practice" },
    { list: [
        "Make a class called `one`, give it to three different elements and check that all three change.",
        "Make three classes and put all of them on one element. Check that every rule works.",
        "Draw the tree of a page that you have written yourself.",
    ] },
    { note: "Choose names that say what the thing is, such as `warning` or `main-menu`, not how it looks today." },
  ],
  code: `<style>
  #first { background: #e8f1ec; padding: 12px; }
  .big { font-size: 1.5rem; }
  .green { color: #2e8b57; }
  .bold { font-weight: bold; }
</style>

<div id="first" class="big green">One id and two classes</div>
<p class="green">Same class, another element.</p>
<p class="green bold">Two classes together.</p>`,
  quiz: [
    ask("What does DOM stand for?", ["Document Object Model", "Data Output Method", "Digital Order of Markup"], 0, "It is the tree of objects the browser builds from the HTML."),
    ask("How many elements on a page may share one `id`?", ["Any number", "Only one", "Two"], 1, "An id identifies a single element."),
    ask("How do you give an element two classes?", ["`class=\"a, b\"`", "`class=\"a\" class=\"b\"`", "`class=\"a b\"`"], 2, "Class names are separated by spaces."),
    ask("Which CSS rule picks the element with `id=\"first\"`?", ["`.first`", "`#first`", "`first`"], 1, "`#` means id."),
  ],
};

export default lesson;
