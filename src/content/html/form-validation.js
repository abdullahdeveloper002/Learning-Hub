import { ask } from "@/content/ask";

const lesson = {
  id: "form-validation",
  title: "Form validation",
  minutes: 7,
  body: [
    { definition: "Form validation is checking that the information in a form is complete and in the right shape before it is used." },
    "The browser can check a form before it is sent, without any JavaScript. You add attributes to the fields.",
    "If a field fails the check, the browser stops the form and shows a message next to the field.",

    {
      sequence: {
        actors: [
          "Visitor",
          "Browser",
          "Server"
        ],
        steps: [
          [
            "Visitor",
            "Browser",
            "Click Send"
          ],
          [
            "Browser",
            "Browser",
            "Check required, type, pattern"
          ],
          [
            "Browser",
            "Visitor",
            "Show a message on a failure",
            "reply"
          ],
          [
            "Browser",
            "Server",
            "Send the form when all pass"
          ]
        ]
      },
      caption: "The browser checks first. The form goes to the server only if every field passes."
    },

    { heading: "Syntax" },
    { syntax: "<input type=\"text\" required minlength=\"2\" maxlength=\"20\" pattern=\"shape\" title=\"hint\">" },
    {
      table: [
        ["Part", "What it means"],
        ["`required`", "The field cannot be empty"],
        ["`minlength`", "The fewest characters allowed"],
        ["`maxlength`", "The most characters allowed"],
        ["`pattern`", "A regular expression that the whole value must match"],
        ["`title`", "A hint about the pattern. Browsers can add it to the error message"],
      ],
    },

    { heading: "When to use validation" },
    {
      list: [
        "To catch simple mistakes at once, such as an empty field or a missing `@`.",
        "To say what shape you expect, such as a number from 1 to 10.",
        "Not as your only protection. Check again on the server.",
      ],
    },

    "Here is what the browser does for a field that is `required` and has `type=\"email\"`. It checks the value before anything is sent.",
    {
      steps: {
        lanes: ["Field", "The browser", "Result"],
        frames: [
          {
            lanes: [["email: sam@"], [], []],
            note: "You type `sam@` in a field that is `required` and has `type=\"email\"`.",
          },
          {
            lanes: [["email: sam@"], ["check"], []],
            mark: ["check"],
            note: "You press submit. The browser checks the field first.",
          },
          {
            lanes: [["email: sam@"], [], ["Please enter a valid email."]],
            mark: ["Please enter a valid email."],
            note: "`sam@` is not a full email, so the browser stops and shows a message. Nothing is sent.",
          },
          { lanes: [["email: sam@mail.com"], [], []], note: "You fix the value and type a full email." },
          {
            lanes: [["email: sam@mail.com"], ["check"], []],
            mark: ["check"],
            note: "You press submit again. The browser checks again.",
          },
          {
            lanes: [["email: sam@mail.com"], [], ["Sent to the server"]],
            done: ["Sent to the server"],
            note: "The value is valid, so the form is sent.",
          },
        ],
      },
    },

    { heading: "Examples" },
    "The browser blocks an empty field and text that is not shaped like an email address.",
    {
      code: `<form>
  <label>Email <input type="email" name="email" required></label>
  <button>Join</button>
</form>`,
    },
    "`min` and `max` set limits for numbers. A value of 150 is refused.",
    {
      code: `<form>
  <label>Age <input type="number" name="age" min="13" max="120"></label>
  <button>Next</button>
</form>`,
    },
    "A pattern: 3 to 12 small letters or digits. Always explain the rule in words too.",
    {
      code: `<form>
  <label>Username
    <input name="user" required pattern="[a-z0-9]{3,12}"
      title="3 to 12 small letters or digits">
  </label>
  <button>Save</button>
</form>`,
    },

    { heading: "Validation attributes" },
    {
      table: [
        ["Name", "What it checks"],
        ["`required`", "Something is filled in or chosen"],
        ["`minlength`, `maxlength`", "The length of text"],
        ["`min`, `max`", "The smallest and largest number or date"],
        ["`step`", "The size of the allowed steps"],
        ["`pattern`", "The shape of the text"],
        ["`type=\"email\"`, `type=\"url\"`", "The shape of an address"],
        ["`novalidate`", "On `<form>`: turns the checks off"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Expecting `pattern` or `minlength` to stop an empty field. Add `required` as well.",
        "Using `min` and `max` on a text field. They do nothing there.",
        "Adding `/` around a pattern. Write only the expression.",
        "Thinking `type=\"email\"` proves the address exists. It only checks the shape.",
      ],
    },
    { note: "Always check again on the server. Browser checks can be skipped." },
  ],
  code: `<form onsubmit="alert('Looks good!'); return false">
  <p><label>Name <input required minlength="2"></label></p>
  <p><label>Pin <input pattern="[0-9]{4}" title="4 digits"></label></p>
  <button>Send</button>
</form>`,
  quiz: [
    ask("Which attribute stops an empty field?", ["`required`", "`pattern`"], 0, "`required` must be filled in."),
    ask("Is checking in the browser enough?", ["Yes", "No, check on the server too"], 1, "Someone can send data without your page."),
    ask("Which attributes limit a number to between 1 and 10?", ["`minlength` and `maxlength`", "`min` and `max`", "`pattern` and `title`"], 1, "`minlength` and `maxlength` count characters, not values."),
    ask("What does `novalidate` do on a form?", ["Stops the form from being sent", "Makes every field required", "Turns off the browser checks"], 2, "The form is then sent without the built-in checks."),
  ],
};

export default lesson;
