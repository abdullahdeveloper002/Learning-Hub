import { ask } from "@/content/ask";

const lesson = {
  id: "json",
  title: "JSON",
  minutes: 6,
  body: [
    { definition: "JSON (JavaScript Object Notation) is a way to write data as text. The text looks like a JavaScript object or array, and many programming languages can read it." },
    "JSON is a text format for data. Servers and apps use it to talk to each other.",
    "`JSON.stringify` turns a value into text. `JSON.parse` turns text back into a value.",

    {
      sequence: {
        actors: ["Server", "Browser"],
        steps: [
          ["Server", "Server", "JSON.stringify(user)"],
          ["Server", "Browser", "text: {\"name\":\"Ada\"}", "reply"],
          ["Browser", "Browser", "JSON.parse(text)"],
        ],
      },
      caption: "Only text travels between the two. Each side turns its value into text and back.",
    },

    "Watch a value become text and then become a value again.",
    {
      steps: {
        lanes: ["JavaScript value", "JSON text"],
        frames: [
          { lanes: [["{ name: \"Ana\" }"], []], note: "`user` is a JavaScript object." },
          { lanes: [["{ name: \"Ana\" }"], ["{\"name\":\"Ana\"}"]], mark: ["{\"name\":\"Ana\"}"], note: "`JSON.stringify(user)` makes text. The object itself stays as it is." },
          { lanes: [["{ name: \"Ana\" }", "{ name: \"Ana\" }"], ["{\"name\":\"Ana\"}"]], note: "`JSON.parse(text)` builds a new object from the text. It looks the same, but it is a separate copy." },
        ],
      },
    },
    { heading: "Syntax" },
    { syntax: "const text = JSON.stringify(value, null, spaces);\nconst value = JSON.parse(text);" },
    {
      table: [
        ["Part", "What it means"],
        ["`value`", "An object, array or other data"],
        ["`text`", "A string in JSON format"],
        ["`null`", "No filter: keep everything. Needed only if you give `spaces`"],
        ["`spaces`", "Optional. How many spaces to indent each level"],
      ],
    },

    { heading: "When to use JSON" },
    {
      list: [
        "To send data to a server, or read the data it sends back.",
        "To save an object in the browser with `localStorage`, which stores only text.",
        "To write settings files, such as `package.json`.",
      ],
    },

    { heading: "Examples" },
    "The result of `stringify` is a string, not an object.",
    {
      code: `const text = JSON.stringify({ name: "Kai", level: 2 });
console.log(text);
console.log(typeof text);
console.log(text.name);`,
      output: `{"name":"Kai","level":2}\nstring\nundefined`,
    },
    "Functions and `undefined` values are left out of objects. A date is turned into a string.",
    {
      code: `const data = {
  id: 1,
  nickname: undefined,
  run() {},
  created: new Date(Date.UTC(2026, 0, 15)),
};
console.log(JSON.stringify(data));`,
      output: `{"id":1,"created":"2026-01-15T00:00:00.000Z"}`,
    },
    "`JSON.parse` throws an error when the text is not valid, so use `try` for text you do not control.",
    {
      code: `try {
  JSON.parse("{ name: 'Kai' }");
} catch (error) {
  console.log(error.name);
}`,
      output: "SyntaxError",
    },

    { heading: "What JSON allows" },
    {
      table: [
        ["Item", "Rule"],
        ["Strings", "Double quotes only"],
        ["Keys", "Always strings in double quotes"],
        ["Numbers", "Allowed, but not `NaN` or `Infinity`"],
        ["`true`, `false`, `null`", "Allowed"],
        ["Objects and arrays", "Allowed, and can be inside each other"],
        ["Functions and `undefined`", "Not allowed"],
        ["Comments and trailing commas", "Not allowed"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Using single quotes or keys without quotes in JSON text.",
        "Leaving a comma after the last item.",
        "Parsing a value that is already an object. `JSON.parse` expects text.",
        "Expecting a date to come back as a `Date`. It stays a string.",
      ],
    },
    { note: "JSON keys always use double quotes, and functions cannot be stored." },
  ],
  code: `const order = { id: 7, items: ["pen", "pad"], paid: true };
const text = JSON.stringify(order);
console.log(text);

const back = JSON.parse(text);
console.log(back.items[1]);
console.log(JSON.stringify(order, null, 2));`,
  quiz: [
    ask("Which turns text into an object?", ["`JSON.parse`", "`JSON.stringify`"], 0, "`parse` reads, `stringify` writes."),
    ask("Is JSON text or code?", ["Text", "A running program"], 0, "It is only a way to write data."),
    ask("Which is valid JSON?", ["`{ name: \"Bo\" }`", "`{ 'name': 'Bo' }`", "`{ \"name\": \"Bo\" }`"], 2, "Keys and strings need double quotes."),
    ask("What type does `JSON.stringify` return?", ["An object", "A string", "An array"], 1, "It writes the data as text."),
  ],
};

export default lesson;
