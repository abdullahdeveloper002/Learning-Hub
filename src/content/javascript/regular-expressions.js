import { ask } from "@/content/ask";

const lesson = {
  id: "regular-expressions",
  title: "Regular expressions",
  minutes: 9,
  body: [
    { definition: "A regular expression is a pattern that describes text. You use it to check, find or replace parts of a string." },
    "A normal search looks for exact text, such as `\"cat\"`. A regular expression can describe a shape, such as \"three digits\" or \"a word at the start\". The short name is regex.",
    "You write a regex between two slashes. Letters after the last slash are flags, which change how it searches.",

    {
      flow: [["^", "start of text"], ["\\d{3}", "three digits"], ["-", "a dash"], ["\\d{4}", "four digits"], ["$", "end of text"]],
      mark: [1, 3],
      caption: "The pattern `^\\d{3}-\\d{4}$` read one piece at a time. It matches `555-1234`.",
    },

    "Watch `/\\d+/` look for digits in the text `ab12c`.",
    {
      steps: {
        indexes: false,
        frames: [
          { cells: ["a", "b", "1", "2", "c"], labels: { try: 0 }, mark: ["a"], note: "The engine tries to match at each position, from left to right. `a` is not a digit, so there is no match here." },
          { cells: ["a", "b", "1", "2", "c"], labels: { try: 1 }, mark: ["b"], note: "`b` is not a digit either. It moves on." },
          { cells: ["a", "b", "1", "2", "c"], labels: { try: 2 }, mark: ["1"], note: "`1` is a digit, so `\\d` matches and a match starts here." },
          { cells: ["a", "b", "1", "2", "c"], labels: { try: 3 }, mark: ["1", "2"], note: "`+` means one or more, so the match takes `2` as well." },
          { cells: ["a", "b", "1", "2", "c"], labels: { try: 4 }, mark: ["1", "2"], done: ["a", "b"], note: "`c` is not a digit, so the match ends. The result is \"12\", found at index 2." },
        ],
      },
    },
    { heading: "Syntax" },
    { syntax: "const pattern = /abc/flags;\nconst other = new RegExp(\"abc\", \"flags\");\n\npattern.test(text)\ntext.match(pattern)\ntext.replace(pattern, newText)" },
    {
      table: [
        ["Part", "What it means"],
        ["`/abc/`", "The pattern. Here it matches the letters `abc` next to each other"],
        ["`flags`", "Options, such as `i` to ignore capital letters"],
        ["`new RegExp(...)`", "Builds a pattern from a string. Useful when part of it is in a variable"],
        ["`test(text)`", "Gives `true` if the pattern is found"],
        ["`match(pattern)`", "Gives what was found, or `null`"],
        ["`replace(pattern, newText)`", "Gives a new string with the match replaced"],
      ],
    },

    { heading: "When to use regular expressions" },
    {
      list: [
        "To check the shape of input, such as a postcode or a username.",
        "To pull numbers or words out of a longer text.",
        "To clean text, for example by removing extra spaces.",
        "For a fixed piece of text, `includes` is simpler. Use that instead.",
      ],
    },

    { heading: "Examples" },
    "`^` means the start of the text and `$` means the end. With both, the whole text must fit the pattern.",
    {
      code: String.raw`const fourDigits = /^\d{4}$/;

console.log(fourDigits.test("2048"));
console.log(fourDigits.test("20480"));
console.log(fourDigits.test("20a8"));`,
      output: "true\nfalse\nfalse",
    },
    "The `g` flag finds every match, not just the first. If nothing matches, `match` gives `null`.",
    {
      code: String.raw`const text = "We sold 15 apples and 4 pears";

console.log(text.match(/\d+/g));
console.log(text.match(/kiwi/g));`,
      output: `["15","4"]\nnull`,
    },
    "Round brackets make a group. In `replace`, `$1` is the text of the first group, `$2` of the second, and so on.",
    {
      code: String.raw`const date = "2026-03-15";
console.log(date.replace(/(\d{4})-(\d{2})-(\d{2})/, "$3/$2/$1"));

const messy = "too    many     spaces";
console.log(messy.replace(/\s+/g, " "));`,
      output: "15/03/2026\ntoo many spaces",
    },

    { heading: "Pattern characters" },
    {
      table: [
        ["Pattern", "What it matches"],
        ["`.`", "Any one character, except a line break"],
        ["`\\d`", "A digit from `0` to `9`"],
        ["`\\w`", "A letter from A to Z (big or small), a digit or `_`"],
        ["`\\s`", "A space, tab or line break"],
        ["`[abc]`", "One of `a`, `b` or `c`"],
        ["`[^abc]`", "Any character except those"],
        ["`[a-z]`", "One small letter from `a` to `z`"],
        ["`x*`", "`x` zero or more times"],
        ["`x+`", "`x` one or more times"],
        ["`x?`", "`x` zero or one time"],
        ["`x{2,4}`", "`x` from 2 to 4 times"],
        ["`^` and `$`", "The start and the end of the text"],
        ["`cat|dog`", "`cat` or `dog`"],
        ["`\\.`", "A real dot. A backslash removes the special meaning"],
      ],
    },

    { heading: "Flags" },
    {
      table: [
        ["Flag", "What it does"],
        ["`g`", "Finds all matches"],
        ["`i`", "Ignores the difference between capital and small letters"],
        ["`m`", "Makes `^` and `$` work at the start and end of every line"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Leaving out `^` and `$` when checking input. `/\\d{4}/` also accepts `\"abc12345\"`.",
        "Forgetting to escape a dot. `/3.5/` also matches `\"345\"`.",
        "Using `test` again and again with a `g` pattern. It remembers where it stopped, so the answers can change.",
        "Using a result of `match` without checking for `null` first.",
        "Writing one backslash inside a string for `new RegExp`. Write two: `new RegExp(\"\\\\d+\")`.",
      ],
    },
    { note: "Build a pattern in small steps and test it with text that should match and text that should not." },
  ],
  code: String.raw`const username = /^[a-z0-9_]{3,10}$/i;

console.log(username.test("Mia_07"));
console.log(username.test("a b"));

const message = "Call 555-0134 or 555-0188";
console.log(message.match(/\d{3}-\d{4}/g));

console.log("Colour and COLOUR".replace(/colour/gi, "color"));`,
  quiz: [
    ask("What does `\\d+` match?", ["The letter `d`", "One or more digits", "Exactly one digit"], 1, "`\\d` is a digit and `+` means one or more."),
    ask("Which flag ignores capital letters?", ["`i`", "`g`", "`m`"], 0, "`i` stands for ignore case."),
    ask("What does `match` give when nothing is found?", ["An empty string", "`false`", "`null`"], 2, "Check for `null` before you use the result."),
    ask("Which pattern matches only the exact text `yes`?", ["`/yes/`", "`/[yes]/`", "`/^yes$/`"], 2, "`^` and `$` tie the pattern to the start and the end."),
    ask("How do you match a real dot?", ["`.`", "`\\.`", "`[^.]`"], 1, "Without the backslash, a dot matches almost any character."),
  ],
};

export default lesson;
