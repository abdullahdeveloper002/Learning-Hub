import { ask } from "@/content/ask";

const lesson = {
  id: "events",
  title: "Events",
  minutes: 11,
  kind: "web",
  body: [
    { definition: "An event is a signal from the browser that something happened. An event listener is a function that runs when that signal arrives." },
    "An event is something that happens, like a click or typing. `addEventListener` runs your function when it does.",
    "The browser gives your function an event object with details about what happened.",

    "Watch a click travel up from the button. Each of the three has a click handler.",
    {
      steps: {
        indexes: false,
        frames: [
          { cells: ["button", "div", "body"], labels: { click: 0 }, mark: ["button"], note: "You click the button. The event starts there, and the button's handler runs first." },
          { cells: ["button", "div", "body"], labels: { click: 1 }, mark: ["div"], done: ["button"], note: "Then the event bubbles up to the `div`, and the `div` handler runs." },
          { cells: ["button", "div", "body"], labels: { click: 2 }, mark: ["body"], done: ["button", "div"], note: "Then it reaches `body`. Every parent that has a click handler runs, from the inside out." },
          { cells: ["button", "div", "body"], labels: { click: 1 }, mark: ["div"], done: ["button"], note: "If the `div` handler calls `event.stopPropagation()`, the event stops here. The `body` handler never runs." },
        ],
      },
    },
    { heading: "Syntax" },
    { syntax: "element.addEventListener(\"type\", (event) => {\n  // react here\n});\n\nelement.removeEventListener(\"type\", handler);" },
    {
      table: [
        ["Part", "What it means"],
        ["`element`", "What you want to watch"],
        ["`\"type\"`", "The event name, such as `\"click\"`"],
        ["`(event) => { }`", "The function that runs, called a handler"],
        ["`event`", "An object with details about the event"],
        ["`removeEventListener`", "Stops listening. It needs the same function you added"],
      ],
    },

    { flow: ["button", "li", "ul", "body", "document"], caption: "Bubbling: a click moves up from the element to its parents" },

    { heading: "Three ways to handle an event" },
    {
      table: [
        ["Way", "Example", "Good to know"],
        ["HTML attribute", "`<button onclick=\"save()\">`", "Mixes code into the HTML"],
        ["Property", "`button.onclick = save;`", "Only one: a new value replaces the old one"],
        ["Listener", "`button.addEventListener(\"click\", save);`", "As many as you like. Use this one"],
      ],
    },
    {
      code: `<button onclick="alert('From the attribute')">One</button>
<button id="two">Two</button>
<button id="three">Three</button>

<script>
  document.querySelector("#two").onclick = () => alert("From the property");

  const three = document.querySelector("#three");
  three.addEventListener("click", () => alert("First listener"));
  three.addEventListener("click", () => alert("Second listener"));
</script>`,
    },
    "To remove a listener, give `removeEventListener` the very same function that you added. So keep it in a variable.",
    {
      code: `<button id="once">Works one time</button>

<script>
  const button = document.querySelector("#once");

  function hello() {
    button.textContent = "Done";
    button.removeEventListener("click", hello);
  }

  button.addEventListener("click", hello);
</script>`,
    },

    { heading: "The event object" },
    {
      table: [
        ["Property", "What it tells you"],
        ["`event.type`", "The event name, such as `\"click\"`"],
        ["`event.target`", "The element where it started"],
        ["`event.currentTarget`", "The element whose listener is running"],
        ["`event.clientX`, `event.clientY`", "Where the pointer is in the window"],
        ["`event.key`", "The key that was pressed"],
        ["`event.preventDefault()`", "Stops the browser's normal action"],
        ["`event.stopPropagation()`", "Stops the event from moving up to parents"],
      ],
    },

    { heading: "When to use events" },
    {
      list: [
        "To react to buttons and links.",
        "To update the page while someone types.",
        "To add keyboard shortcuts.",
        "To check a form when it is sent.",
      ],
    },

    { heading: "Examples" },
    "A keyboard event tells you which key was pressed.",
    {
      code: `<p id="out">Press a key</p>

<script>
  const out = document.querySelector("#out");

  document.addEventListener("keydown", (event) => {
    out.textContent = "You pressed " + event.key;
  });
</script>`,
    },
    "Events move up from an element to its parents. One listener on a list can handle all its buttons. This is called event delegation.",
    {
      code: `<ul id="menu">
  <li><button>Home</button></li>
  <li><button>About</button></li>
</ul>

<script>
  document.querySelector("#menu").addEventListener("click", (event) => {
    if (event.target.matches("button")) {
      console.log(event.target.textContent);
    }
  });
</script>`,
    },
    "`preventDefault` stops the browser's normal action, such as following a link.",
    {
      code: `<a href="https://example.com" id="link">Open</a>

<script>
  document.querySelector("#link").addEventListener("click", (event) => {
    event.preventDefault();
    console.log("Link clicked, but the page stays");
  });
</script>`,
    },

    { heading: "Common events" },
    {
      table: [
        ["Event", "When"],
        ["`click`", "An element is clicked"],
        ["`input`", "The value of a field changes, for example at each key typed"],
        ["`change`", "A change to a field is finished"],
        ["`keydown`", "A key is pressed"],
        ["`submit`", "A form is sent"],
        ["`focus` / `blur`", "An element gets or loses focus"],
        ["`mouseenter` / `mouseleave`", "The pointer moves onto or off an element"],
        ["`DOMContentLoaded`", "The HTML has been read and the elements exist"],
        ["`contextmenu`", "The right mouse button is clicked"],
        ["`mouseover` / `mouseout`", "Like enter and leave, but also fires for child elements"],
        ["`mousedown` / `mouseup`", "A mouse button goes down or comes back up"],
        ["`mousemove`", "The pointer moves"],
        ["`keyup`", "A key is let go"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Writing `addEventListener(\"click\", save())`. This runs `save` at once. Write `save` without `()`.",
        "Writing `\"onclick\"` as the event name. With `addEventListener` it is just `\"click\"`.",
        "Adding the same kind of listener again inside another handler, so it runs many times.",
      ],
    },
    { heading: "Practice" },
    {
      list: [
        "Make several buttons, each showing a different alert.",
        "Make a bookmarks page that lists your favourite websites as links.",
        "Improve it: add new bookmarks from a form, using event listeners.",
        "Make a light bulb that starts and stops glowing with `classList.toggle`.",
      ],
    },
    { note: "The example below uses an element's `id` directly as a variable, such as `btn`. Browsers allow this, but in real code `document.querySelector(\"#btn\")` is clearer and safer." },
  ],
  code: `<button id="btn">Clicked 0 times</button>
<input id="box" placeholder="Type here">
<p id="echo"></p>

<script>
  let clicks = 0;
  btn.addEventListener("click", () => {
    clicks += 1;
    btn.textContent = "Clicked " + clicks + " times";
  });
  box.addEventListener("input", (event) => {
    echo.textContent = event.target.value;
  });
</script>`,
  quiz: [
    ask("Which adds a listener?", ["`addEventListener`", "`onListen`"], 0, "It takes the event name and a function."),
    ask("What is `event.target`?", ["The element the event happened on", "The next page"], 0, "It lets you read that element."),
    ask("What is event delegation?", ["Removing every listener", "Running events later", "One listener on a parent that handles its children"], 2, "Events move up from the child to the parent."),
    ask("Which property tells you the key on `keydown`?", ["`event.letter`", "`event.key`", "`event.text`"], 1, "`event.key` is a string such as `\"a\"` or `\"Enter\"`."),
  ],
};

export default lesson;
