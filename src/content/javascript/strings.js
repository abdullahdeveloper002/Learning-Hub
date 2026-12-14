import { ask } from "@/content/ask";

const lesson = {
  id: "strings",
  title: "Strings",
  minutes: 10,
  body: [
    { definition: "A string is a value that holds text: letters, digits, spaces and symbols in order." },
    "A string is text. Put it in quotes, or use backticks to insert values with `${...}`.",
    "Each character has a position, called its index. The first one is at index 0. Strings cannot be changed: string methods give you a new string and leave the old one as it was.",

    "Watch how positions work in the string `\"world\"`.",
    {
      steps: {
        frames: [
          { cells: ["w", "o", "r", "l", "d"], labels: { "[0]": 0 }, mark: ["w"], note: "`word[0]` is \"w\". Counting starts at 0, not at 1." },
          { cells: ["w", "o", "r", "l", "d"], labels: { "[4]": 4 }, mark: ["d"], note: "`word[4]` is \"d\", the last letter. The last index is the length minus one." },
          { cells: ["w", "o", "r", "l", "d"], labels: { start: 1, stop: 4 }, mark: ["o", "r", "l"], note: "`word.slice(1, 4)` gives \"orl\". It starts at index 1 and stops before index 4." },
          { cells: ["w", "o", "r", "l", "d"], done: ["w", "o", "r", "l", "d"], note: "`word.length` is 5, because there are five letters. The indexes run from 0 to 4." },
        ],
      },
    },
    { heading: "Syntax" },
    { syntax: "const a = \"double quotes\";\nconst b = 'single quotes';\nconst c = `text with ${value}`;\n\ntext.length\ntext[0]\ntext.method()" },
    {
      table: [
        ["Part", "What it means"],
        ["Quotes", "Mark where the text starts and ends. Use the same kind on both sides"],
        ["`${value}`", "Inserts a value. Works only inside backtick quotes"],
        ["`.length`", "The number of characters"],
        ["`[0]`", "The character at that index"],
        ["`.method()`", "An action you can run on the string"],
      ],
    },

    { cells: ["S", "c", "r", "i", "p", "t"], mark: [1, 2, 3], caption: "Indexes start at 0. slice(1, 4) takes the marked letters: cri" },

    { heading: "When to use strings" },
    {
      list: [
        "To store names, messages and addresses.",
        "To build a sentence from several values.",
        "To search or clean up text that a user typed.",
        "To split a line of text into parts.",
      ],
    },

    { heading: "Examples" },
    "`trim` removes spaces at both ends. It is useful for form input.",
    {
      code: `const input = "  Abdullah@Example.com  ";
const email = input.trim().toLowerCase();
console.log(email);
console.log(input.length, email.length);`,
      output: "abdullah@example.com\n24 20",
    },
    "`slice` takes a part of a string. The end index is not included.",
    {
      code: `const word = "JavaScript";
console.log(word.slice(0, 4));
console.log(word.slice(4));
console.log(word.slice(-6));
console.log(word[0], word.at(-1));`,
      output: "Java\nScript\nScript\nJ t",
    },
    "`split` turns text into an array, and `join` puts an array back together.",
    {
      code: `const date = "2026-03-15";
const parts = date.split("-");
console.log(parts);
console.log(parts.join("/"));`,
      output: `["2026","03","15"]\n2026/03/15`,
    },

    "Strings cannot be changed in place. `concat` and `replace` give you a new string, and writing to one position does nothing. (In strict code, such as a module or a class, it throws an error.)",
    {
      code: `const first = "Muhammad";
const full = first.concat(" ", "Abdullah");
console.log(full);
console.log(full.replace("Abdullah", "A."));
console.log(full);

let word = "cat";
word[0] = "b";
console.log(word);`,
      output: "Muhammad Abdullah\nMuhammad A.\nMuhammad Abdullah\ncat",
    },

    { heading: "Escape characters" },
    "A backslash gives the next character a special meaning. Use it to put a quote inside the same kind of quotes, or to start a new line.",
    {
      code: `console.log('It\\'s here');
console.log("She said \\"hi\\"");
console.log("Line one\\nLine two");
console.log("ab\\"".length);`,
      output: "It's here\nShe said \"hi\"\nLine one\nLine two\n3",
    },
    {
      table: [
        ["You write", "You get"],
        ["`\\'`", "A single quote"],
        ["`\\\"`", "A double quote"],
        ["`\\n`", "A new line"],
        ["`\\t`", "A tab"],
        ["`\\r`", "A carriage return (back to the start of the line)"],
        ["`\\\\`", "One backslash"],
      ],
    },

    { heading: "String properties and methods" },
    {
      table: [
        ["Name", "What it gives"],
        ["`length`", "Number of characters"],
        ["`toUpperCase()` / `toLowerCase()`", "The text in capital or small letters"],
        ["`includes(text)`", "`true` if the text is inside"],
        ["`startsWith(text)` / `endsWith(text)`", "`true` if it starts or ends that way"],
        ["`indexOf(text)`", "Where the text first appears, or `-1`"],
        ["`slice(start, end)`", "A part of the string"],
        ["`split(separator)`", "An array of the pieces"],
        ["`trim()`", "The text without spaces at the ends"],
        ["`replace(old, new)`", "Replaces the first match"],
        ["`replaceAll(old, new)`", "Replaces every match"],
        ["`padStart(length, text)`", "Adds text at the start until it is long enough"],
        ["`repeat(count)`", "The text repeated"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Using `${...}` inside normal quotes. It is printed as it is.",
        "Expecting `name.toUpperCase()` to change `name`. Save the result: `name = name.toUpperCase()`.",
        "Comparing text with different capital letters. `\"Yes\"` and `\"yes\"` are not equal.",
      ],
    },
    { heading: "Practice" },
    {
      list: [
        "What does `console.log(\"sun\\\"\".length)` print? Decide first, then run it.",
        "Try `includes`, `startsWith` and `endsWith` on a sentence.",
        "Turn a given string into small letters.",
        "Get only the number out of `\"The ticket costs Rs 750\"`.",
        "Try to change the 4th character of a string. Did it work? Why not?",
      ],
    },
    { note: "To put a quote inside a string, use the other kind of quote, as in `\"It's fine\"`, or put a backslash before it." },
  ],
  code: `const name = "Muhammad Abdullah";
console.log(name.length);
console.log(name.toUpperCase());
console.log(name.includes("Abdu"));
console.log(name.slice(0, 3));
console.log(name.split(" "));
console.log(\`Hello, \${name}!\`);`,
  quiz: [
    ask("Which quotes allow `${name}`?", ["Double quotes", "Backticks"], 1, "These are called template literals."),
    ask("What does `\"cat\".slice(1)` give?", ["`\"at\"`", "`\"ca\"`"], 0, "It starts at index 1 and goes to the end."),
    ask("What does `\"hello\".includes(\"ell\")` give?", ["`1`", "`true`", "`\"ell\"`"], 1, "`includes` answers true or false."),
    ask("What does `const a = \"hi\"; a.toUpperCase();` leave in `a`?", ["`\"HI\"`", "`undefined`", "`\"hi\"`"], 2, "Strings never change. The method returns a new string."),
  ],
};

export default lesson;
