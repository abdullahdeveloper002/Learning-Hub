import { ask } from "@/content/ask";

const lesson = {
  id: "jsx",
  title: "JSX",
  minutes: 8,
  body: [
    { definition: "JSX is a syntax that lets you write markup, which looks like HTML, inside JavaScript. A tool turns it into normal JavaScript before the browser runs it." },
    "JSX looks like HTML, but it follows stricter rules. Inside curly braces you can use any JavaScript expression. An expression is code that gives back a value.",

    {
      flow: [
        ["JSX", "what you write"],
        ["JavaScript", "made by a build tool"],
        ["React elements", "plain objects"],
        ["The page", "what React draws"]
      ],
      via: ["is compiled to", "runs and makes", "is drawn as"],
      caption: "The browser never sees JSX. A tool turns it into JavaScript first."
    },

    {
      steps: {
        lanes: ["You write (JSX)", "React element", "The page"],
        frames: [
          { lanes: [["<h1>Hi</h1>"], [], []], mark: ["<h1>Hi</h1>"], note: "You write JSX. It looks like HTML, but it lives inside JavaScript." },
          { lanes: [["<h1>Hi</h1>"], ["h1 + Hi"], []], mark: ["h1 + Hi"], note: "A build tool turns the JSX into JavaScript. Running it makes a plain object, a React element. It says: an h1 with the text Hi." },
          { lanes: [["<h1>Hi</h1>"], ["h1 + Hi"], ["<h1>Hi</h1>"]], mark: ["<h1>Hi</h1>"], note: "React reads the element and makes the real h1 on the page. The browser never sees the JSX." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: "const element = (\n  <div className=\"box\">\n    <p>{expression}</p>\n  </div>\n);" },
    {
      table: [
        ["Part", "What it means"],
        ["`<div>` and `</div>`", "The opening and closing tags of an element"],
        ["`className`", "How you set a CSS class in JSX"],
        ["`{expression}`", "A JavaScript value placed into the markup"],
        ["`( )`", "Round brackets let the markup go over several lines"],
      ],
    },

    { heading: "When to use curly braces" },
    {
      list: [
        "To show a variable: `{name}`.",
        "To show a calculation or a function result: `{price * 2}` or `{name.toUpperCase()}`.",
        "To set an attribute from a value: `src={photoUrl}`.",
        "Use quotes, not braces, for fixed text: `alt=\"A red kite\"`.",
      ],
    },

    { heading: "Examples" },
    "Braces calculate a value. This shows `Total: 12` and, under it, the name in capital letters, `MUHAMMAD ABDULLAH`.",
    {
      code: `function App() {
  const name = "Muhammad Abdullah";
  return (
    <div>
      <p>Total: {4 * 3}</p>
      <p>{name.toUpperCase()}</p>
    </div>
  );
}`,
    },
    "A component must return one outer element. A fragment, `<>` and `</>`, groups elements without adding a `div`. This shows a title with a paragraph under it.",
    {
      code: `function App() {
  return (
    <>
      <h1>Garden</h1>
      <p>Water the plants every morning.</p>
    </>
  );
}`,
    },
    "A style is an object, so it has two pairs of braces. This shows white text on a green background.",
    {
      code: `function App() {
  return (
    <p style={{ backgroundColor: "#2f7d5b", color: "white", padding: 12 }}>
      Saved
    </p>
  );
}`,
    },

    { heading: "HTML and JSX compared" },
    {
      table: [
        ["In HTML", "In JSX", "Why it differs"],
        ["`class`", "`className`", "`class` is a JavaScript keyword"],
        ["`for`", "`htmlFor`", "`for` is a JavaScript keyword"],
        ["`onclick`", "`onClick`", "Names use camelCase"],
        ["`tabindex`", "`tabIndex`", "Names use camelCase"],
        ["`<br>`", "`<br />`", "Every tag must be closed"],
        ["`style=\"color: red\"`", "`style={{ color: \"red\" }}`", "A style is an object"],
        ["`<!-- comment -->`", "`{/* comment */}`", "Comments are JavaScript comments"],
      ],
    },
    "Names that start with `aria-` or `data-` keep their dashes, just like in HTML.",

    { heading: "What braces show" },
    {
      table: [
        ["Value", "What appears"],
        ["Text or number", "The value, including `0`"],
        ["`true`, `false`, `null`, `undefined`", "Nothing"],
        ["An array", "Each item, one after another"],
        ["A plain object", "An error"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Returning two elements side by side. Wrap them in a fragment or a `div`.",
        "Writing `if` or `for` inside braces. Braces take expressions only.",
        "Putting quotes around braces: `src=\"{url}\"` is just text. Write `src={url}`.",
        "Showing a whole object, such as `{user}`. Show one value, such as `{user.name}`.",
        "Writing `return` alone on a line, with the markup below it. Open the bracket on the `return` line.",
      ],
    },
    { note: "Text that comes from braces is always shown as plain text. A user cannot sneak HTML into your page this way." },
  ],
  code: `import { createRoot } from "react-dom/client";

function App() {
  const product = { name: "Notebook", price: 3, inStock: true };
  const quantity = 4;

  return (
    <>
      <h1>{product.name}</h1>
      <p>Price: \${product.price}</p>
      <p>Total for {quantity}: \${product.price * quantity}</p>
      <p style={{ color: "#2f7d5b", fontWeight: 600 }}>
        {product.inStock ? "In stock" : "Sold out"}
      </p>
      {/* This is a comment. It does not appear on the page. */}
      <label htmlFor="note">Note </label>
      <input id="note" placeholder="Write here" />
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);`,
  quiz: [
    ask("How do you set a CSS class in JSX?", ["`class-name`", "`cssClass`", "`className`"], 2, "`class` is already a word in JavaScript, so JSX uses `className`."),
    ask("What does `<p>{2 + 3}</p>` show?", ["`{2 + 3}`", "`5`", "`23`"], 1, "Braces run the JavaScript and show the result."),
    ask("What does `<>...</>` do?", ["Groups elements without adding an extra element to the page", "Makes the text bold", "Adds a comment"], 0, "It is called a fragment."),
    ask("Which tag is written correctly in JSX?", ["`<img src=\"a.png\">`", "`<br>`", "`<input />`"], 2, "Every tag must be closed. A tag with no content ends with `/>`."),
    ask("What happens with `<p>{false}</p>`?", ["It shows the word false", "The paragraph is empty", "It stops with an error"], 1, "`true`, `false`, `null` and `undefined` show nothing."),
  ],
};

export default lesson;
