import { ask } from "@/content/ask";

const lesson = {
  id: "dom",
  title: "The DOM",
  minutes: 8,
  kind: "web",
  body: [
    { definition: "The DOM (Document Object Model) is a set of objects that represents a web page. JavaScript uses it to read and change what you see." },
    "The DOM is the page as JavaScript sees it: a tree of elements you can read and change.",
    "The browser builds this tree from your HTML. The `document` object is the starting point.",

    { tree: ["document", ["html", ["head", "title"], ["body", "h1", "p"]]], mark: ["document"], caption: "The page as a tree of objects" },

    "Watch a new element go from memory into the page.",
    {
      steps: {
        lanes: ["Made in memory", "In the page"],
        frames: [
          { lanes: [[], ["ul"]], note: "The page has an empty `ul`." },
          { lanes: [["li"], ["ul"]], mark: ["li"], note: "`document.createElement(\"li\")` makes a new element. It only exists in memory, so you cannot see it yet." },
          { lanes: [["li"], ["ul"]], mark: ["li"], note: "`li.textContent = \"New\"` gives it some text. It is still not in the page." },
          { lanes: [[], ["ul", "li"]], mark: ["li"], note: "`ul.append(li)` puts it inside the `ul`. Now it shows on the page." },
        ],
      },
    },
    { heading: "Syntax" },
    { syntax: "const element = document.querySelector(\"selector\");\n\nelement.textContent = \"new text\";\nelement.classList.add(\"name\");\nelement.addEventListener(\"click\", handler);" },
    {
      table: [
        ["Part", "What it means"],
        ["`document`", "The whole page"],
        ["`querySelector`", "Finds the first element that matches"],
        ["`\"selector\"`", "A CSS selector, such as `#id`, `.class` or `p`"],
        ["`textContent`", "The text inside the element"],
        ["`classList`", "The element's CSS classes"],
        ["`addEventListener`", "Runs a function when something happens"],
      ],
    },

    { heading: "When to use the DOM" },
    {
      list: [
        "To change text, colours or classes after the page has loaded.",
        "To add items to a list, or remove them.",
        "To show or hide parts of a page.",
        "To read what a user typed into a field.",
      ],
    },

    { heading: "Examples" },
    "Find an element, then change its text and class.",
    {
      code: `<p id="status">Waiting...</p>

<script>
  const message = document.querySelector("#status");
  message.textContent = "Ready!";
  message.classList.add("done");
</script>`,
    },
    "`createElement` makes a new element, and `append` puts it on the page.",
    {
      code: `<ul id="list"></ul>

<script>
  const list = document.querySelector("#list");

  for (const name of ["Tea", "Milk"]) {
    const item = document.createElement("li");
    item.textContent = name;
    list.append(item);
  }
</script>`,
    },
    "`querySelectorAll` finds every match. You can loop through the result.",
    {
      code: `<p class="note">One</p>
<p class="note">Two</p>

<script>
  document.querySelectorAll(".note").forEach((p) => {
    p.style.color = "green";
  });
</script>`,
    },

    { heading: "DOM reference" },
    {
      table: [
        ["Write this", "What it does"],
        ["`document.querySelector(css)`", "First matching element, or `null`"],
        ["`document.querySelectorAll(css)`", "All matching elements"],
        ["`document.getElementById(id)`", "The element with that id"],
        ["`element.textContent`", "Read or set the text"],
        ["`element.innerHTML`", "Read or set the HTML inside"],
        ["`element.value`", "The value of a form field"],
        ["`element.classList.toggle(name)`", "Add the class, or remove it if present"],
        ["`element.setAttribute(name, value)`", "Set an attribute"],
        ["`element.style.color`", "Set one style directly"],
        ["`parent.append(child)`", "Add at the end of the parent"],
        ["`element.remove()`", "Remove the element"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Running the script before the element exists. Put the script at the end of `<body>`, or use `defer` on a script file.",
        "Forgetting `#` or `.` in the selector.",
        "Putting a user's text into `innerHTML`. It can run harmful code. Use `textContent`.",
        "Treating the result of `querySelectorAll` as one element. Loop through it.",
      ],
    },
    { note: "If you see an error saying that something is `null`, your selector did not find anything." },
  ],
  code: `<h2 id="title">You clicked 0 times</h2>
<button id="more">Click me</button>

<script>
  let count = 0;
  const title = document.querySelector("#title");

  document.querySelector("#more").addEventListener("click", () => {
    count++;
    title.textContent = "You clicked " + count + " times";
  });
</script>`,
  quiz: [
    ask("Which finds an element by CSS selector?", ["`document.find()`", "`document.querySelector()`", "`document.select()`"], 1, "It returns the first match."),
    ask("How do you react to a click?", ["`addEventListener(\"click\", fn)`", "`onPress(fn)`", "`click = fn`"], 0, "You pass the function to run."),
    ask("What does `querySelector` return when nothing matches?", ["An empty string", "`undefined`", "`null`"], 2, "Check the selector when you get `null`."),
    ask("Which is the safe way to show text typed by a user?", ["`innerHTML`", "`textContent`", "`outerHTML`"], 1, "`textContent` never treats the text as HTML."),
  ],
};

export default lesson;
