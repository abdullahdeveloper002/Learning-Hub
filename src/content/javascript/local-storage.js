import { ask } from "@/content/ask";

const lesson = {
  id: "local-storage",
  title: "Local storage",
  minutes: 7,
  body: [
    { definition: "Local storage is a small store in the browser where a website can save text. The text is still there after the page reloads or the browser is closed." },
    "Data is saved in pairs: a key (a name) and a value. Both are strings. Each website has its own store and cannot read the store of another website.",
    "The data stays on that one browser and device. It stays until your code or the user removes it. In a private window, it is removed when you close the window.",

    {
      sequence: {
        actors: ["Your code", "localStorage"],
        steps: [
          ["Your code", "localStorage", "setItem(\"theme\", \"dark\")"],
          ["localStorage", "localStorage", "kept after a reload"],
          ["Your code", "localStorage", "getItem(\"theme\")"],
          ["localStorage", "Your code", "\"dark\"", "reply"],
        ],
      },
      caption: "You save a value once. On a later visit you ask for it by its key.",
    },
    "The playground on this page runs in a sandbox that has no `localStorage`. So its code makes a small stand-in with the same method names. The stand-in forgets everything after each run.",

    "Watch data survive a page reload.",
    {
      steps: {
        lanes: ["Your variables", "localStorage"],
        frames: [
          { lanes: [[], []], note: "`localStorage` starts empty for this website." },
          { lanes: [[], ["theme: dark"]], mark: ["theme: dark"], note: "`localStorage.setItem(\"theme\", \"dark\")` saves a key and a value." },
          { lanes: [[], ["theme: dark", "lang: en"]], mark: ["lang: en"], note: "`setItem(\"lang\", \"en\")` saves a second pair." },
          { lanes: [["dark"], ["theme: dark", "lang: en"]], mark: ["dark"], note: "`getItem(\"theme\")` gives back \"dark\". You can keep it in a variable." },
          { lanes: [[], ["theme: dark", "lang: en"]], note: "The page reloads. Your variables are gone, but the saved pairs are still in `localStorage`." },
          { lanes: [[], ["lang: en"]], note: "`removeItem(\"theme\")` deletes one pair." },
        ],
      },
    },
    { heading: "Syntax" },
    { syntax: "localStorage.setItem(key, value);\nlocalStorage.getItem(key);\nlocalStorage.removeItem(key);\nlocalStorage.clear();" },
    {
      table: [
        ["Part", "What it means"],
        ["`key`", "The name you save the value under"],
        ["`value`", "What you save. It is turned into a string"],
        ["`setItem`", "Saves a value, replacing any old one with the same key"],
        ["`getItem`", "Gives the saved string, or `null` if there is none"],
        ["`removeItem`", "Deletes one key"],
        ["`clear`", "Deletes every key of this website"],
      ],
    },

    { heading: "When to use local storage" },
    {
      list: [
        "To remember a setting, such as a dark theme.",
        "To keep a draft, so a reload does not lose it.",
        "To save small progress in a game or a lesson.",
        "Not for passwords or other secrets. Any script on the page can read the store.",
      ],
    },

    { heading: "Examples" },
    "In a web page, you save a value once and read it on a later visit.",
    {
      code: `localStorage.setItem("theme", "dark");

const theme = localStorage.getItem("theme"); // "dark"
const font = localStorage.getItem("font");   // null, never saved`,
    },
    "Everything is saved as a string. This code shows what happens to an object and to `false` when they become strings.",
    {
      code: `const user = { name: "Mia" };
console.log(String(user));
console.log(JSON.stringify(user));

const saved = String(false);
console.log(saved, Boolean(saved));`,
      output: `[object Object]\n{"name":"Mia"}\nfalse true`,
    },
    "So use `JSON.stringify` to save an object or an array, and `JSON.parse` to get it back. Check for `null` for the first visit.",
    {
      code: `const tasks = ["Read", "Practise"];
localStorage.setItem("tasks", JSON.stringify(tasks));

const text = localStorage.getItem("tasks");
const restored = text === null ? [] : JSON.parse(text);`,
    },

    { heading: "Storage reference" },
    {
      table: [
        ["Name", "What it does"],
        ["`setItem(key, value)`", "Saves a value"],
        ["`getItem(key)`", "Reads a value, or `null`"],
        ["`removeItem(key)`", "Deletes one value"],
        ["`clear()`", "Deletes all values of the site"],
        ["`length`", "How many keys are saved"],
        ["`key(index)`", "The name of the key at that position"],
        ["`sessionStorage`", "Same methods, but the data lasts only while the tab is open"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Saving an object without `JSON.stringify`. You get the text `[object Object]`.",
        "Treating a saved `\"false\"` as `false`. It is a string, and a string that is not empty counts as true.",
        "Adding to a saved number without converting it. Use `Number()` first.",
        "Assuming a value is there. The user may be new or may have cleared the browser data.",
        "Assuming saving always works. The space is limited, usually to a few megabytes, and the user can block storage. Both cases throw an error.",
      ],
    },
    { note: "Wrap reading and saving in small functions of your own. Then the JSON work and the `try` block are written in one place." },
  ],
  code: `// The playground has no localStorage. This stand-in has the same method
// names, but keeps text in memory only. A web page does not need these lines.
const items = new Map();
const localStorage = {
  setItem: (key, value) => items.set(key, String(value)),
  getItem: (key) => (items.has(key) ? items.get(key) : null),
  removeItem: (key) => items.delete(key),
  clear: () => items.clear(),
};

localStorage.setItem("visits", 1);
const visits = Number(localStorage.getItem("visits"));
localStorage.setItem("visits", visits + 1);
console.log(localStorage.getItem("visits"));

localStorage.setItem("cart", JSON.stringify(["pen", "book"]));
const cart = JSON.parse(localStorage.getItem("cart"));
console.log(cart.length, cart);

localStorage.removeItem("cart");
console.log(localStorage.getItem("cart"));`,
  quiz: [
    ask("What type are the values in local storage?", ["Any type", "Strings", "Numbers"], 1, "Other values are turned into strings when saved."),
    ask("What does `getItem` give for a key that was never saved?", ["`null`", "`\"\"`", "An error"], 0, "Check for `null` before you use the value."),
    ask("How do you save an array?", ["`setItem(\"list\", list)`", "`setItem(list)`", "`setItem(\"list\", JSON.stringify(list))`"], 2, "`JSON.stringify` keeps the structure as text."),
    ask("What happens to local storage when the browser is closed, outside a private window?", ["It is erased", "Only numbers are kept", "It is kept"], 2, "It stays until code or the user removes it."),
    ask("Which of these should you not save there?", ["A theme choice", "A password", "A text draft"], 1, "Any script on the page can read local storage."),
  ],
};

export default lesson;
