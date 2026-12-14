import { ask } from "@/content/ask";

const lesson = {
  id: "dialog-and-popover",
  title: "Dialog and popover",
  minutes: 8,
  body: [
    { definition: "A dialog is a box that appears on top of the page and asks for the visitor's attention. HTML has two built-in ways to make one: `<dialog>` and the `popover` attribute." },
    "Years ago, every pop-up box needed a pile of JavaScript and CSS. Today the browser does the hard parts for you: it puts the box on top of the page, handles the `Esc` key, and keeps focus inside the box.",
    "Use `<dialog>` when the visitor must answer before going on. Use `popover` for a small, light box, such as a menu or a hint, that closes when they click somewhere else.",

    {
      compare: [
        {
          title: "<dialog> opened with showModal()",
          tone: "plain",
          lines: [
            "Dims and blocks the rest of the page",
            "Closes with Esc or a close button",
            "Best for questions and forms"
          ]
        },
        {
          title: "popover attribute",
          tone: "good",
          lines: [
            "Does not block the page",
            "Closes when you click outside",
            "Best for menus and small hints"
          ]
        }
      ],
      caption: "Both appear in the top layer, above everything else on the page. A modal dialog blocks the page behind it. A popover does not."
    },

    "A modal dialog opens on top of the page. Step through what happens when it opens and closes.",
    {
      steps: {
        stack: true,
        frames: [
          { cells: ["page"], note: "You see the page. The `<dialog>` is closed, so it is hidden." },
          {
            cells: ["page", "backdrop", "dialog"],
            mark: ["dialog"],
            note: "`showModal()` opens the dialog on top of everything. A `::backdrop` dims the page behind it.",
          },
          {
            cells: ["page", "backdrop", "dialog"],
            mark: ["dialog"],
            note: "While it is open, you cannot click the page behind it, and the keyboard focus stays inside the dialog.",
          },
          {
            cells: ["page"],
            note: "`close()`, the Escape key, or a form with `method=\"dialog\"` closes it. The page is yours again.",
          },
        ],
      },
    },

    { heading: "Syntax" },
    {
      syntax: `<dialog id="box">
  <p>Hello!</p>
  <form method="dialog"><button>Close</button></form>
</dialog>

<button onclick="box.showModal()">Open</button>`,
    },
    {
      table: [
        ["Part", "What it means"],
        ["`<dialog>`", "The box. It stays hidden until you open it"],
        ["`showModal()`", "Opens it as a modal: the page behind is blocked and dimmed"],
        ["`show()`", "Opens it without blocking the page"],
        ["`close()`", "Closes it"],
        ["`method=\"dialog\"`", "A form with this method closes the dialog when its button is pressed. No JavaScript needed"],
        ["`::backdrop`", "The dimmed layer behind a modal. You can style it in CSS"],
      ],
    },

    { heading: "A popover with no JavaScript" },
    "Give an element the `popover` attribute, and give a button `popovertarget` with that element's `id`. The browser shows and hides it for you.",
    {
      flow: [
        ["Button", "popovertarget=\"tip\""],
        ["Click", "the browser toggles it"],
        ["Element", "popover, id=\"tip\""]
      ],
      via: ["points to", "shows"],
      caption: "The button names the popover by its `id`. One click opens it. A click outside, or the `Esc` key, closes it."
    },

    { heading: "When to use each" },
    {
      list: [
        "`<dialog>` with `showModal()`: confirm a delete, a login box, a form that must be finished.",
        "`popover`: a menu, a tooltip with more than one word, a list of choices.",
        "Neither: a message that is only for reading. Put it in the page.",
      ],
    },

    { heading: "Examples" },
    "A modal dialog. The close button sits inside a form with `method=\"dialog\"`, so it closes the box by itself.",
    {
      code: `<dialog id="confirm">
  <p>Delete this note?</p>
  <form method="dialog">
    <button value="no">Cancel</button>
    <button value="yes">Delete</button>
  </form>
</dialog>

<button id="open">Delete note</button>
<p id="result"></p>

<script>
  const dialog = document.getElementById("confirm");
  document.getElementById("open").addEventListener("click", () => dialog.showModal());
  dialog.addEventListener("close", () => {
    document.getElementById("result").textContent = "You pressed: " + dialog.returnValue;
  });
</script>`,
    },
    "A popover. There is no script at all.",
    {
      code: `<button popovertarget="tip">What is HTML?</button>
<div id="tip" popover>
  HTML is the language that gives a web page its structure.
</div>`,
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Using `show()` and expecting the page behind to be blocked. Only `showModal()` blocks it.",
        "Opening a dialog with the `open` attribute for a modal. It then has no backdrop and does not trap focus. Use `showModal()`.",
        "Using a popover where the visitor must decide something. A click outside closes it with no answer.",
        "Forgetting a way to close the dialog. Always add a button.",
      ],
    },
    { note: "Both are built into the browser, so focus, the `Esc` key and screen readers work without extra code. Write your own version only if you really need to." },
  ],
  code: `<dialog id="welcome">
  <h3>Welcome!</h3>
  <p>This is a modal dialog.</p>
  <form method="dialog"><button>Got it</button></form>
</dialog>

<button id="open">Open dialog</button>
<button popovertarget="tip">Show a hint</button>
<div id="tip" popover>This is a popover. Click outside to close it.</div>

<script>
  document.getElementById("open").addEventListener("click", () => {
    document.getElementById("welcome").showModal();
  });
</script>`,
  quiz: [
    ask("Which method opens a dialog and blocks the page behind it?", ["`show()`", "`showModal()`", "`open()`"], 1, "`showModal()` makes it modal. `show()` leaves the page usable."),
    ask("How does a button close a dialog without JavaScript?", ["It sits in a form with `method=\"dialog\"`", "It has the `close` class", "It has the `popover` attribute"], 0, "Submitting a dialog form closes the dialog."),
    ask("Which attribute connects a button to a popover?", ["`popovertarget`", "`href`", "`for`"], 0, "Its value is the `id` of the popover element."),
    ask("The visitor must confirm a delete. What fits best?", ["A popover", "A modal dialog", "A tooltip"], 1, "A modal makes them answer before going on."),
  ],
};

export default lesson;
