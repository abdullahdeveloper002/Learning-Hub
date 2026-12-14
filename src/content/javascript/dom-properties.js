import { ask } from "@/content/ask";

const lesson = {
  id: "dom-properties",
  title: "Changing the page",
  minutes: 11,
  kind: "web",
  body: [
    { definition: "Every element on a page is an object. With its properties and methods you can read and change its text, HTML, attributes and classes, and add or remove elements." },
    "`console.log(element)` shows an element as HTML in the console. `console.dir(element)` shows it as an object, with all its properties.",

    "Watch the classes of a button change.",
    {
      steps: {
        lanes: ["Classes of the button"],
        frames: [
          { lanes: [["btn"]], note: "The button starts with one class: `btn`." },
          { lanes: [["btn", "active"]], mark: ["active"], note: "`button.classList.add(\"active\")` adds the class `active`." },
          { lanes: [["btn"]], note: "`button.classList.toggle(\"active\")` removes it, because it was there." },
          { lanes: [["btn", "active"]], mark: ["active"], note: "`toggle(\"active\")` again adds it, because it was not there. Each call flips it." },
        ],
      },
    },
    { heading: "Syntax" },
    { syntax: "element.textContent = \"text\";\nelement.setAttribute(\"name\", \"value\");\nelement.classList.toggle(\"name\");\n\nconst item = document.createElement(\"li\");\nparent.append(item);\nitem.remove();" },
    {
      table: [
        ["Part", "What it means"],
        ["`textContent`", "A property: read it or give it a new value"],
        ["`setAttribute`", "A method that writes an HTML attribute"],
        ["`classList`", "The element's classes, one by one"],
        ["`createElement`", "Makes a new element that is not on the page yet"],
        ["`append`", "Puts it on the page"],
        ["`remove`", "Takes it off the page"],
      ],
    },

    { heading: "Reading what is inside" },
    {
      table: [
        ["Property", "What it gives"],
        ["`tagName`", "The tag in capitals, for elements only"],
        ["`nodeName`", "A name for any node, such as `#text`"],
        ["`innerHTML`", "The HTML inside the element"],
        ["`outerHTML`", "The element itself and the HTML inside"],
        ["`textContent`", "Only the text, without any tags"],
        ["`nodeValue` or `data`", "The content of a text or comment node"],
        ["`hidden`", "`true` hides the element"],
      ],
    },
    {
      code: `<div id="box"><b>Hi</b> there</div>
<pre id="out"></pre>

<script>
  const box = document.querySelector("#box");

  document.querySelector("#out").textContent = [
    box.tagName,
    box.innerHTML,
    box.outerHTML,
    box.textContent,
  ].join("\\n");
</script>`,
    },
    "The `hidden` property works like the `hidden` attribute in HTML.",
    {
      code: `<p id="secret">Now you see me</p>
<button id="hide">Hide or show</button>

<script>
  const secret = document.querySelector("#secret");

  document.querySelector("#hide").addEventListener("click", () => {
    secret.hidden = !secret.hidden;
  });
</script>`,
    },

    { heading: "Attributes" },
    {
      table: [
        ["Write this", "What it does"],
        ["`el.hasAttribute(name)`", "Is the attribute there?"],
        ["`el.getAttribute(name)`", "Reads its value"],
        ["`el.setAttribute(name, value)`", "Writes it"],
        ["`el.removeAttribute(name)`", "Deletes it"],
        ["`el.attributes`", "A collection of all the attributes"],
        ["`el.dataset`", "All the `data-` attributes"],
      ],
    },
    "Attributes that start with `data-` are yours to use. `data-price` is read as `dataset.price`, and `data-user-id` as `dataset.userId`.",
    {
      code: `<a id="link" href="/pen" data-price="20">Pen</a>
<p id="out"></p>

<script>
  const link = document.querySelector("#link");
  link.setAttribute("title", "Buy a pen");

  document.querySelector("#out").textContent =
    "href: " + link.getAttribute("href") +
    ", has title: " + link.hasAttribute("title") +
    ", price: " + link.dataset.price;
</script>`,
    },

    { heading: "Adding and removing elements" },
    {
      table: [
        ["Method", "Where the new node goes"],
        ["`node.append(e)`", "Inside `node`, at the end"],
        ["`node.prepend(e)`", "Inside `node`, at the start"],
        ["`node.before(e)`", "Just before `node`"],
        ["`node.after(e)`", "Just after `node`"],
        ["`node.replaceWith(e)`", "In place of `node`"],
        ["`node.remove()`", "Nowhere: `node` is taken out"],
      ],
    },
    "`insertAdjacentHTML(position, html)` adds a piece of HTML text at one of four positions. Its relatives `insertAdjacentText` and `insertAdjacentElement` add plain text or an element.",
    { flow: ["beforebegin", "<div>", "afterbegin", "old content", "beforeend", "</div>", "afterend"], caption: "The four positions around and inside a div" },
    {
      code: `<div id="mid">Middle</div>

<script>
  const mid = document.querySelector("#mid");
  mid.insertAdjacentHTML("beforebegin", "<p>Hello</p>");
  mid.insertAdjacentHTML("afterend", "<p>Bye</p>");

  const note = document.createElement("p");
  note.className = "note";
  note.innerHTML = "<span>Added at the very end</span>";
  document.body.append(note);
</script>`,
    },

    { heading: "className and classList" },
    "Giving `className` a new value replaces all the classes at once. `classList` changes one class and keeps the rest.",
    {
      table: [
        ["Write this", "What it does"],
        ["`classList.add(name)`", "Adds a class"],
        ["`classList.remove(name)`", "Removes a class"],
        ["`classList.toggle(name)`", "Adds it if missing, removes it if present"],
        ["`classList.contains(name)`", "`true` or `false`"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Putting text typed by a user into `innerHTML` or `insertAdjacentHTML`. It can run harmful code. Use `textContent`.",
        "Using `className =` when you only want to add one class.",
        "Using `innerHTML +=` to add an item. It builds everything again and loses event listeners.",
        "Forgetting that `dataset` values are strings.",
      ],
    },
    { heading: "Practice" },
    {
      list: [
        "Try every insertion method on a page of your own.",
        "Make a button that hides and shows a paragraph.",
        "Store a price in a `data-` attribute and show it when the item is clicked.",
      ],
    },
    { note: "Use `createElement` and `textContent` for anything a user typed. Use HTML strings only for text that you wrote yourself." },
  ],
  code: `<style>
  .important { color: red; font-weight: bold; }
</style>

<ul id="list">
  <li>Rice</li>
</ul>
<button id="add">Add</button>
<button id="mark">Highlight first</button>
<button id="remove">Remove last</button>

<script>
  const list = document.querySelector("#list");
  let count = 1;

  document.querySelector("#add").addEventListener("click", () => {
    count += 1;
    const item = document.createElement("li");
    item.textContent = "Item " + count;
    item.dataset.number = count;
    list.append(item);
  });

  document.querySelector("#mark").addEventListener("click", () => {
    list.firstElementChild?.classList.toggle("important");
  });

  document.querySelector("#remove").addEventListener("click", () => {
    list.lastElementChild?.remove();
  });
</script>`,
  quiz: [
    ask("Which property gives only the text, without tags?", ["`innerHTML`", "`outerHTML`", "`textContent`"], 2, "The other two include HTML."),
    ask("Where does `node.prepend(e)` put `e`?", ["Inside `node`, at the start", "Just before `node`", "Inside `node`, at the end"], 0, "`before` puts it outside `node`."),
    ask("How do you read the attribute `data-one`?", ["`element.data.one`", "`element.dataset.one`", "`element.one`"], 1, "`dataset` holds all `data-` attributes."),
    ask("What does `classList.toggle(\"on\")` do when the class is already there?", ["Adds it again", "Removes it", "Nothing"], 1, "Toggle switches the class on and off."),
  ],
};

export default lesson;
