import { ask } from "@/content/ask";

const lesson = {
  id: "forms-js",
  title: "Handling forms",
  minutes: 7,
  kind: "web",
  body: [
    { definition: "Form handling means using JavaScript to read what a user entered, check it and decide what happens when the form is sent." },
    "To handle a form yourself, listen for `submit` and call `preventDefault()` so the page does not reload.",

    {
      sequence: {
        actors: ["User", "Form", "Your code"],
        steps: [
          ["User", "Form", "clicks Submit"],
          ["Form", "Your code", "submit event"],
          ["Your code", "Your code", "preventDefault()"],
          ["Your code", "Your code", "read values (strings)"],
        ],
      },
      caption: "Your code gets the `submit` event first. `preventDefault()` stops the page from reloading.",
    },
    "Everything you read from a text field is a string, even when the user typed a number.",

    "Watch a form submit without the page reloading.",
    {
      steps: {
        lanes: ["Form", "Your code", "Page"],
        frames: [
          { lanes: [["name: Ana"], [], []], note: "The user types Ana into the form." },
          { lanes: [["name: Ana"], ["submit"], []], mark: ["submit"], note: "Pressing Submit creates a `submit` event. Your listener receives it." },
          { lanes: [["name: Ana"], ["submit", "preventDefault()"], []], mark: ["preventDefault()"], note: "You call `event.preventDefault()`. This stops the browser from sending the form and reloading the page." },
          { lanes: [["name: Ana"], ["Ana"], []], mark: ["Ana"], note: "You read the field with `input.value`. It is \"Ana\"." },
          { lanes: [["name: Ana"], ["Ana"], ["Hello Ana"]], mark: ["Hello Ana"], note: "You show a message on the page. The page never reloaded." },
        ],
      },
    },
    { heading: "Syntax" },
    { syntax: "form.addEventListener(\"submit\", (event) => {\n  event.preventDefault();\n  const text = input.value.trim();\n  // check it, then use it\n});" },
    {
      table: [
        ["Part", "What it means"],
        ["`\"submit\"`", "The event that fires when the form is sent"],
        ["`preventDefault()`", "Stops the browser from loading a new page"],
        ["`input.value`", "The text in the field"],
        ["`trim()`", "Removes spaces at both ends"],
      ],
    },

    { heading: "When to handle a form with JavaScript" },
    {
      list: [
        "To show a helpful message without leaving the page.",
        "To check things HTML cannot, such as two passwords being the same.",
        "To send the data to a server and stay on the page.",
        "To update the page from what was typed, such as adding a task.",
      ],
    },

    { heading: "Examples" },
    "Convert number fields before you calculate with them.",
    {
      code: `<form id="tip">
  <input id="bill" type="number" required>
  <button>Calculate</button>
</form>
<p id="result"></p>

<script>
  const form = document.querySelector("#tip");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const bill = Number(document.querySelector("#bill").value);
    document.querySelector("#result").textContent = "Tip: " + bill * 0.1;
  });
</script>`,
    },
    "`FormData` collects every field that has a `name`.",
    {
      code: `<form id="signup">
  <input name="user" value="Muhammad Abdullah">
  <input name="city" value="London">
  <button>Send</button>
</form>

<script>
  const signup = document.querySelector("#signup");

  signup.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(signup));
    console.log(data.user, data.city);
  });
</script>`,
    },
    "A checkbox uses `checked`, not `value`, to say if it is ticked. `reset` clears the form.",
    {
      code: `<form id="terms">
  <label><input type="checkbox" id="agree"> I agree</label>
  <button>Continue</button>
</form>
<p id="note"></p>

<script>
  const terms = document.querySelector("#terms");
  const note = document.querySelector("#note");

  terms.addEventListener("submit", (event) => {
    event.preventDefault();
    const agreed = document.querySelector("#agree").checked;
    note.textContent = agreed ? "Thank you" : "Please tick the box";
    if (agreed) terms.reset();
  });
</script>`,
    },

    { heading: "Form reference" },
    {
      table: [
        ["Write this", "What it does"],
        ["`input.value`", "The text in a field"],
        ["`checkbox.checked`", "`true` when ticked"],
        ["`form.reset()`", "Puts the fields back to their starting values"],
        ["`input.focus()`", "Moves the cursor to the field"],
        ["`new FormData(form)`", "All named fields and their values"],
        ["`input.checkValidity()`", "`true` if the field passes its HTML rules"],
        ["`required`, `type=\"email\"`, `minlength`", "HTML rules the browser checks for you"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Forgetting `preventDefault`, so the page reloads and your message disappears.",
        "Listening for `click` on the button only. Listen for `submit` on the form.",
        "Reading `.value` once, outside the handler. You get the old value.",
        "Trusting only the checks in the browser. A server must check the data again.",
      ],
    },
    { note: "Show a clear message next to the problem, not just a popup." },
  ],
  code: `<form id="form">
  <input id="email" placeholder="Email">
  <button>Join</button>
</form>
<p id="msg"></p>

<script>
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    msg.textContent = email.value.includes("@")
      ? "Thanks, " + email.value
      : "Please enter a valid email.";
  });
</script>`,
  quiz: [
    ask("What does `preventDefault` do on submit?", ["Stops the page reload", "Clears the form"], 0, "It cancels the browser's own action."),
    ask("Which event fires when a form is sent?", ["`click`", "`submit`"], 1, "`submit` also covers pressing Enter."),
    ask("What type is `input.value` for a number field?", ["A number", "A boolean", "A string"], 2, "Use `Number()` before doing maths."),
    ask("How do you know if a checkbox is ticked?", ["`box.value`", "`box.checked`", "`box.ticked`"], 1, "`checked` is `true` or `false`."),
  ],
};

export default lesson;
