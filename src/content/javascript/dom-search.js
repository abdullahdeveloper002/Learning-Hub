import { ask } from "@/content/ask";

const lesson = {
  id: "dom-search",
  title: "Searching the DOM",
  minutes: 8,
  kind: "web",
  body: [
    { definition: "Searching the DOM means finding elements anywhere on the page, by id, class, tag, name or CSS selector." },
    "Walking the tree is handy for elements that are close together. For anything further away, ask the browser to search for it.",

    "Watch which elements each search finds.",
    {
      steps: {
        indexes: false,
        frames: [
          { cells: ["h1", "p.intro", "p", "a"], note: "The page has four elements: an `h1`, a `p` with the class `intro`, a plain `p` and an `a`." },
          { cells: ["h1", "p.intro", "p", "a"], mark: ["p.intro"], note: "`document.querySelector(\"p\")` returns only the first match: `p.intro`." },
          { cells: ["h1", "p.intro", "p", "a"], mark: ["p.intro", "p"], note: "`document.querySelectorAll(\"p\")` returns every match, here a list of two." },
          { cells: ["h1", "p.intro", "p", "a"], mark: ["p.intro"], note: "`document.querySelector(\".intro\")` finds the element with the class `intro`." },
          { cells: ["h1", "p.intro", "p", "a"], note: "`document.querySelector(\"h2\")` finds nothing, because the page has no `h2`. The answer is `null`." },
        ],
      },
    },
    { heading: "Syntax" },
    { syntax: "document.getElementById(\"id\");\ndocument.querySelector(\"css\");\ndocument.querySelectorAll(\"css\");\n\nelement.matches(\"css\");\nelement.closest(\"css\");\nelementA.contains(elementB);" },
    {
      table: [
        ["Part", "What it means"],
        ["`\"id\"`", "The id alone, without `#`"],
        ["`\"css\"`", "A CSS selector, such as `.done` or `ul li`"],
        ["`element`", "You can also search inside one element, not only the whole page"],
      ],
    },

    { heading: "Which method to use" },
    {
      table: [
        ["Method", "Finds", "Gives back"],
        ["`getElementById(id)`", "The element with that id", "One element or `null`"],
        ["`querySelector(css)`", "The first match", "One element or `null`"],
        ["`querySelectorAll(css)`", "Every match", "A fixed list"],
        ["`getElementsByTagName(tag)`", "Every element with that tag", "A live collection"],
        ["`getElementsByClassName(name)`", "Every element with that class", "A live collection"],
        ["`getElementsByName(name)`", "Every element with that `name` attribute", "A live list"],
      ],
    },
    "A live collection updates itself when the page changes. The list from `querySelectorAll` stays as it was when you asked.",

    { heading: "Examples" },
    {
      code: `<p id="title">Shopping</p>
<ul>
  <li class="food">Rice</li>
  <li class="food">Dates</li>
  <li>Soap</li>
</ul>

<script>
  document.getElementById("title").style.color = "red";

  for (const item of document.getElementsByClassName("food")) {
    item.style.background = "cyan";
  }
</script>`,
    },
    "`matches` tests one element, `closest` climbs upwards, and `contains` checks whether one element is inside another.",
    { tree: ["ul", ["li", "button"], "li"], mark: ["ul", "button"], caption: "button.closest(\"ul\") climbs from the button up to the ul" },
    {
      code: `<ul id="list">
  <li class="done"><button>Read</button></li>
</ul>
<pre id="out"></pre>

<script>
  const list = document.querySelector("#list");
  const button = document.querySelector("button");

  document.querySelector("#out").textContent = [
    "Is a button: " + button.matches("button"),
    "Nearest li class: " + button.closest("li").className,
    "Inside the list: " + list.contains(button),
  ].join("\\n");
</script>`,
    },
    "`closest` checks the element itself first, then its parent, and so on, and returns the nearest match. `contains` also gives `true` when both are the same element.",

    { heading: "Common mistakes" },
    {
      list: [
        "Writing `getElementById(\"#title\")`. Leave the `#` out.",
        "Writing `getElementClassName`. It is `getElementsByClassName`, with an `s` after `Element`.",
        "Setting `.style` on a whole collection. Loop over it and style each element.",
        "Expecting `closest` to look downwards. It only looks at the element and its ancestors.",
      ],
    },
    { heading: "Practice" },
    {
      list: [
        "Give every `<li>` on a page a cyan background.",
        "Find one element by its id and change its colour.",
        "No built-in method finds the farthest ancestor that matches a selector. Write a loop over `parentElement` that does.",
      ],
    },
    { note: "`querySelector` and `querySelectorAll` cover most cases, because any CSS selector works with them." },
  ],
  code: `<ul id="list">
  <li class="done">Read</li>
  <li>Practise</li>
  <li class="done">Quiz</li>
</ul>
<button id="go">Colour all items</button>
<p id="out"></p>

<script>
  const list = document.getElementById("list");
  const done = document.getElementsByClassName("done");
  const first = document.querySelector("li");

  document.querySelector("#go").addEventListener("click", () => {
    for (const item of document.querySelectorAll("li")) {
      item.style.background = "cyan";
    }
  });

  document.querySelector("#out").textContent =
    "Done items: " + done.length +
    ". First item is done: " + first.matches(".done") +
    ". Its list: " + first.closest("ul").id +
    ". Inside the list: " + list.contains(first);
</script>`,
  quiz: [
    ask("Which finds the nearest ancestor that matches a selector?", ["`matches`", "`contains`", "`closest`"], 2, "It checks the element itself first, then moves up."),
    ask("What does `getElementById` need?", ["The id without `#`", "A CSS selector", "The tag name"], 0, "Only `querySelector` needs the `#`."),
    ask("Which result updates itself when the page changes?", ["`querySelectorAll`", "`getElementsByClassName`", "`querySelector`"], 1, "The `getElementsBy...` methods give live collections."),
    ask("What does `element.matches(\".box\")` give?", ["The matching element", "`true` or `false`", "A list"], 1, "It only tests the element."),
  ],
};

export default lesson;
