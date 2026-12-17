import { ask } from "@/content/ask";

const lesson = {
  id: "introduction",
  title: "Introduction to CSS",
  minutes: 10,
  body: [
    { definition: "CSS (Cascading Style Sheets) is the language that describes how the content of a web page looks." },
    "HTML says what is on a page, and CSS says how it looks: colours, fonts, spacing and layout.",
    "The same HTML can look completely different with different CSS. You can change the look of a whole website by editing one CSS file.",

    { heading: "HTML first, then CSS" },
    "HTML is a set of tags that builds the skeleton of a page: headings, paragraphs, pictures and links. CSS adds the design. A page works without CSS, but it looks very plain.",
    { flow: ["HTML: structure", "CSS: design", "Styled page"], caption: "HTML builds the page and CSS makes it look good." },
    "You should know a little HTML before you start. If tags such as `<h1>`, `<p>` and `<div>` are new to you, read the first lessons of the HTML course.",
    "CSS is one of the main skills of web development. When you know it, you can make a website look exactly the way you want, on a phone and on a large screen.",
    { heading: "Syntax" },
    "CSS is a list of rules. Each rule picks some elements and says how they should look.",
    { syntax: "selector {\n  property: value;\n  property: value;\n}" },
    { table: [
        ["Part", "Example", "What it means"],
        ["Selector", "`h1`", "Which elements to style"],
        ["Property", "`color`", "What you want to change"],
        ["Value", "`darkorange`", "What to change it to"],
        ["Declaration", "`color: darkorange;`", "One property with its value"],
    ] },
    "Declarations go inside curly braces `{ }`. Put a colon between the property and the value, and a semicolon at the end.",

    { heading: "When to use CSS" },
    { list: [
        "To choose colours and fonts.",
        "To control the space inside and around elements.",
        "To place things side by side, in columns or in a grid.",
        "To make one page work on both phones and large screens.",
        "To add movement, such as a button that changes colour smoothly.",
    ] },

    { heading: "Examples" },
    "This rule makes every `h1` on the page dark orange and large.",
    { code: "h1 {\n  color: darkorange;\n  font-size: 32px;\n}" },
    "A comma lets one rule style several kinds of element. Here all `h1`, `h2` and `h3` headings get the same font.",
    { code: "h1, h2, h3 {\n  font-family: Georgia, serif;\n}" },
    "A rule on `body` gives the whole page a soft background and dark text. The text inside the page takes the colour from `body`.",
    { code: "body {\n  background-color: #f1f4f2;\n  color: #222222;\n}" },

    { heading: "Where to write CSS" },
    { list: [
        "In a separate `.css` file. Best for real websites, because many pages can share it.",
        "Inside a `<style>` tag in the page. Good for practice, and what the playground uses.",
        "In a `style` attribute on one element. Use it rarely, because it is hard to change later.",
    ] },
    "A separate file is connected with this line inside `<head>`:",
    { code: "<link rel=\"stylesheet\" href=\"style.css\">" },

    { heading: "Your first line of CSS" },
    "You can practise right here with the editor below. To work on your own computer, use a code editor such as Visual Studio Code. It is free, powerful and easy to change to your liking.",
    { list: [
        "Install Visual Studio Code and open a new, empty folder in it.",
        "Create a file named `index.html` and a file named `style.css` in that folder.",
        "Link the CSS file inside the `<head>` of the HTML file.",
        "Write the rule below in `style.css`, save both files and open `index.html` in your browser.",
    ] },
    { code: "/* style.css */\nbody {\n  background-color: red;\n}" },
    "The whole page now has a red background. If it does not, check that both files are saved and that the name in `href` is spelled correctly.",
    { heading: "Why is it called cascading?" },
    "Sometimes two rules style the same element, and the browser has to choose. The more exact selector wins. If both are equally exact, the rule written later wins. This way of choosing is called the cascade.",
    "Some properties, such as `color` and `font-family`, are also passed down from an element to the elements inside it. This is called inheritance.",

    { heading: "Common properties" },
    { table: [
        ["Property", "What it changes", "Example value"],
        ["`color`", "Text colour", "`navy`"],
        ["`background-color`", "Colour behind the content", "`#f1f4f2`"],
        ["`font-size`", "Size of the text", "`1.25rem`"],
        ["`font-family`", "Which font is used", "`Georgia, serif`"],
        ["`padding`", "Space inside the border", "`16px`"],
        ["`margin`", "Space outside the border", "`16px`"],
        ["`border`", "A line around the box", "`1px solid gray`"],
        ["`width`", "How wide the box is", "`300px`"],
    ] },

    { heading: "Common mistakes" },
    { list: [
        "Missing a semicolon between two declarations. The browser then ignores both of them.",
        "Writing `color = red` instead of `color: red;`.",
        "Forgetting the closing `}`, which can stop the rules after it from working.",
        "Adding a space between a number and its unit. Write `20px`, not `20 px`.",
        "Writing `colour`. CSS uses the American spelling `color`.",
    ] },
    { heading: "Practice" },
    { list: [
        "Make `index.html` and `style.css`, link them and give the page a red background.",
        "Change the background to another colour name, such as `lightblue` or `beige`.",
        "Open the CSS reference on MDN (the Mozilla developer website), pick three properties and try a few values for each.",
    ] },
    { note: "Below, change `darkorange` to `blue` and press Run." },
  ],
  code: `<style>
  h1 {
    color: darkorange;
    font-family: system-ui, sans-serif;
  }
  p {
    font-size: 18px;
  }
</style>

<h1>Styled heading</h1>
<p>Try changing the colour above.</p>`,
  quiz: [
    ask("What does a selector do?", ["Picks which elements to style", "Saves the file", "Adds new HTML"], 0, "`h1 { ... }` picks every `h1`."),
    ask("Which is a CSS declaration?", ["`color = red`", "`color: red;`", "`<color>red</color>`"], 1, "Property, colon, value, semicolon."),
    ask("What does CSS control?", ["How a page looks", "Where data is stored", "How the server runs"], 0, "HTML gives the content and CSS gives the look."),
    ask("Which character ends a declaration?", ["`:`", "`,`", "`;`"], 2, "A colon separates property and value; a semicolon ends the declaration."),
  ],
};

export default lesson;
