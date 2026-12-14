import { ask } from "@/content/ask";

const lesson = {
  id: "forms",
  title: "Forms",
  minutes: 10,
  body: [
    { definition: "A form is a part of a page where visitors type or choose information and send it." },
    "Forms collect information, such as a sign-up or a search. The fields go inside a `<form>` element. An `<input>` is a field, and its `type` changes how it behaves: `text`, `email`, `password`, `number` and more.",
    "Give every field a `<label>`. Matching the label's `for` with the input's `id` lets people click the label to focus the field. Screen readers also read the label out.",
    "A field also needs a `name` if its value should be sent. The name travels with the value, so the server knows which is which.",

    { flow: ["Visitor fills in", "Presses Send", "Data goes to server", "Server answers"], caption: "The life of a form." },

    { heading: "Syntax" },
    {
      syntax: `<form action="/signup" method="post">
  <label for="email">Email</label>
  <input id="email" name="email" type="email">
  <button type="submit">Send</button>
</form>`,
    },
    {
      table: [
        ["Part", "What it means"],
        ["`action`", "The address that receives the data"],
        ["`method`", "How to send it: `get` or `post`"],
        ["`for` and `id`", "Connect the label to its field"],
        ["`name`", "The name the value is sent under"],
        ["`type=\"submit\"`", "A button that sends the form"],
      ],
    },

    "Watch what happens when someone sends a form. The browser turns each field that has a `name` into a name and a value, sends them, and shows the answer.",
    {
      steps: {
        lanes: ["Your form", "The request", "The server"],
        frames: [
          {
            lanes: [["name: Sam", "email: sam@mail.com"], [], []],
            note: "You fill in the form. Every field that has a `name` will be sent.",
          },
          {
            lanes: [["name: Sam", "email: sam@mail.com"], [], []],
            mark: ["name: Sam", "email: sam@mail.com"],
            note: "You press the submit button.",
          },
          {
            lanes: [["name: Sam", "email: sam@mail.com"], ["name=Sam", "email=sam@mail.com"], []],
            mark: ["name=Sam", "email=sam@mail.com"],
            note: "The browser builds a request from the names and values, and sends it to the address in `action`.",
          },
          {
            lanes: [["name: Sam", "email: sam@mail.com"], [], ["name=Sam", "email=sam@mail.com"]],
            mark: ["name=Sam", "email=sam@mail.com"],
            note: "The server reads the values and does its work, for example it saves the person.",
          },
          {
            lanes: [[], [], ["Thanks, Sam!"]],
            mark: ["Thanks, Sam!"],
            note: "The server answers with a new page. The browser shows it in place of the form.",
          },
        ],
      },
    },

    { heading: "get or post" },
    {
      table: [
        ["Method", "Where the data goes", "Use it for"],
        ["`get`", "Into the web address, after `?`", "Searches and filters"],
        ["`post`", "Inside the request, not in the address", "Sign-ups, passwords and changes"],
      ],
    },
    "`get` is used when you do not write a method. `post` keeps data out of the address, but only `https` protects it on the way.",

    { heading: "When to use forms" },
    {
      list: [
        "To let people sign up or log in.",
        "To search or filter content.",
        "To collect messages, orders and answers.",
      ],
    },

    { heading: "Examples" },
    "A search form. Sending the word `shoes` opens an address ending in `/search?q=shoes`.",
    {
      code: `<form action="/search">
  <label for="q">Search</label>
  <input id="q" name="q" type="search">
  <button>Go</button>
</form>`,
    },
    "`<textarea>` is a box for long text and `<select>` is a drop-down list.",
    {
      code: `<label for="message">Message</label>
<textarea id="message" name="message" rows="4"></textarea>

<label for="city">City</label>
<select id="city" name="city">
  <option value="cairo">Cairo</option>
  <option value="lima">Lima</option>
</select>`,
    },
    "`rows` and `cols` set the starting size of a `<textarea>`: the number of lines, and about how many letters wide.",
    { code: `<textarea rows="3" cols="30"></textarea>` },
    "`<fieldset>` groups related fields and `<legend>` gives the group a title. The browser draws a box around them.",
    {
      code: `<fieldset>
  <legend>Delivery</legend>
  <label><input type="radio" name="delivery" value="home"> Home</label>
  <label><input type="radio" name="delivery" value="shop"> Shop</label>
</fieldset>`,
    },

    { heading: "Form elements" },
    {
      table: [
        ["Element", "What it does"],
        ["`<form>`", "Wraps the fields that are sent together"],
        ["`<input>`", "A field. Its `type` decides what kind"],
        ["`<label>`", "The text that names a field"],
        ["`<textarea>`", "Several lines of text"],
        ["`<select>`", "A drop-down list"],
        ["`<option>`", "One choice in a `<select>`"],
        ["`<button>`", "A button"],
        ["`<fieldset>`", "A group of fields"],
        ["`<legend>`", "The title of a `<fieldset>`"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Leaving out `name`. The value is then not sent.",
        "A `for` that does not match any `id`.",
        "Using a `placeholder` instead of a label. It disappears when you start typing.",
        "Forgetting that a `<button>` in a form sends it. For other jobs, write `type=\"button\"`.",
        "Putting a form inside another form. HTML does not allow it.",
      ],
    },
    { heading: "Practice" },
    {
      list: [
        "Make a form with a text field, a checkbox, two radio buttons, a drop-down list and a send button.",
        "Then try the holiday booking form in the Projects section.",
      ],
    },
    { note: "The practice form below does not send data anywhere. Its `onsubmit` code stops that and shows a message, so its fields have no `name`." },
  ],
  code: `<form onsubmit="event.preventDefault(); alert('Thanks!')">
  <p>
    <label for="name">Name</label><br>
    <input id="name" required>
  </p>
  <p>
    <label for="email">Email</label><br>
    <input id="email" type="email" required>
  </p>
  <button>Send</button>
</form>
<p>Press Send with the fields empty and see what happens.</p>`,
  quiz: [
    ask("What connects a label to its input?", ["The same class", "`for` on the label, `id` on the input", "The order they appear in"], 1, "`for` and `id` must hold the same value."),
    ask("Which type checks for an email address?", ["`type=\"email\"`", "`type=\"text\"`", "`type=\"mail\"`"], 0, "The browser checks the shape of the address for you."),
    ask("Which attribute must a field have for its value to be sent?", ["`class`", "`placeholder`", "`name`"], 2, "The value is sent under the field's `name`."),
    ask("Which method puts the form data in the web address?", ["`get`", "`post`", "`submit`"], 0, "`get` adds the data after a `?` in the address."),
  ],
};

export default lesson;
