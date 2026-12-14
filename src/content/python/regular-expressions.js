import { ask } from "@/content/ask";

const lesson = {
  id: "regular-expressions",
  title: "Regular expressions",
  minutes: 9,
  body: [
    { definition: "A regular expression, or regex, is a pattern that describes text. You use it to find, check or replace parts of a string." },
    "In Python the `re` module does this work. For simple jobs, string tools such as `in` and `replace()` are easier. Use a regex when the text follows a pattern.",

    "Watch the pattern `[cb]at` look at four words. (Python really checks letter by letter. Here each word is one box.)",
    {
      steps: {
        indexes: false,
        frames: [
          { cells: ["cat", "dog", "bat", "cow"], note: "`re.findall(r\"[cb]at\", text)` looks for a `c` or a `b`, followed by `at`." },
          { cells: ["cat", "dog", "bat", "cow"], mark: ["cat"], note: "`cat`: `c` fits `[cb]`, then `at`. It is a match." },
          { cells: ["cat", "dog", "bat", "cow"], done: ["cat"], mark: ["dog"], note: "`dog`: `d` is not `c` or `b`. No match." },
          { cells: ["cat", "dog", "bat", "cow"], done: ["cat"], mark: ["bat"], note: "`bat`: `b` fits `[cb]`, then `at`. It is a match." },
          { cells: ["cat", "dog", "bat", "cow"], done: ["cat", "bat"], mark: ["cow"], note: "`cow`: `c` fits, but `o` is not `a`. No match." },
          { cells: ["cat", "dog", "bat", "cow"], done: ["cat", "bat"], note: "`findall` gives back the matches: `['cat', 'bat']`." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: "import re\n\nre.search(r\"pattern\", text)\nre.findall(r\"pattern\", text)\nre.sub(r\"pattern\", replacement, text)" },
    {
      table: [
        ["Part", "What it means"],
        ["`r\"...\"`", "A raw string: backslashes are kept as they are"],
        ["`pattern`", "The description of what to look for"],
        ["`text`", "The string to search in"],
        ["`replacement`", "What to put in place of each match"],
      ],
    },

    { heading: "When to use a regex" },
    {
      list: [
        "To pull all numbers or codes out of a long text.",
        "To check that a value has the right shape.",
        "To replace many different things that follow one rule.",
      ],
    },

    { heading: "Examples" },
    "`findall` returns every match as a list. `\\d+` means one or more digits.",
    {
      code: `import re

order = "2 apples, 15 plums and 4 pears"
print(re.findall(r"\\d+", order))`,
      output: "['2', '15', '4']",
    },
    "`search` returns a match object for the first match, or `None` if there is none.",
    {
      code: `import re

found = re.search(r"\\d{4}", "Opened in 1998 by two friends")

if found:
    print(found.group())`,
      output: "1998",
    },
    "Round brackets make groups, so you can take a match apart.",
    {
      code: `import re

found = re.search(r"(\\w+)@(\\w+)\\.com", "Write to abdullah@example.com today")
print(found.group(1))
print(found.group(2))`,
      output: "abdullah\nexample",
    },
    {
      cells: ["abdullah", "@", "example", ".com"],
      under: ["(\\w+)", "@", "(\\w+)", "\\.com"],
      labels: { 0: "group 1", 2: "group 2" },
      mark: [0, 2],
      caption: "The pattern `(\\w+)@(\\w+)\\.com` matches the address and keeps two parts: `group(1)` is `abdullah` and `group(2)` is `example`.",
    },
    "`fullmatch` checks the whole string. `sub` replaces matches.",
    {
      code: `import re

print(bool(re.fullmatch(r"[A-Z]{2}\\d{3}", "AB123")))
print(bool(re.fullmatch(r"[A-Z]{2}\\d{3}", "AB12")))
print(re.sub(r"\\s+", " ", "too    many     spaces"))`,
      output: "True\nFalse\ntoo many spaces",
    },

    { heading: "Pattern signs" },
    {
      table: [
        ["Sign", "Matches"],
        ["`.`", "Any one character except a new line"],
        ["`\\d`", "A digit"],
        ["`\\w`", "A letter, digit or `_`"],
        ["`\\s`", "A space, tab or new line"],
        ["`[abc]`", "One of `a`, `b` or `c`"],
        ["`[a-z]`", "One letter from `a` to `z`"],
        ["`+`", "One or more of the thing before"],
        ["`*`", "Zero or more of the thing before"],
        ["`?`", "Zero or one of the thing before"],
        ["`{3}`", "Exactly three of the thing before"],
        ["`^` and `$`", "The start and the end"],
        ["`\\.`", "A real full stop"],
      ],
    },

    { heading: "Functions of the re module" },
    {
      table: [
        ["Function", "What it gives"],
        ["`re.search`", "The first match anywhere, or `None`"],
        ["`re.match`", "A match only at the start, or `None`"],
        ["`re.fullmatch`", "A match only if the whole string fits"],
        ["`re.findall`", "A list of all matches"],
        ["`re.sub`", "A new string with matches replaced"],
        ["`re.split`", "A list, cut at each match"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Leaving out the `r` before the pattern. Backslashes may then be read by Python first.",
        "Calling `.group()` when `search` found nothing. `None` has no `group`, so you get an `AttributeError`.",
        "Using `.` to mean a full stop. It means any character. Write `\\.` instead.",
      ],
    },
    { note: "Build a pattern in small steps and test it after each one. A very long pattern is hard to read later." },
  ],
  code: `import re

message = "Call 555-0134 or 555-0188. Room B12 is open."

print(re.findall(r"\\d{3}-\\d{4}", message))
print(re.findall(r"[A-Z]\\d+", message))
print(re.sub(r"\\d", "#", message))
print(re.split(r"[.] ?", message))`,
  quiz: [
    ask("What does `\\d` match?", ["A digit", "The letter d", "A space"], 0, "`\\d` stands for any digit."),
    ask("What does `re.findall(r\"a+\", \"caaat a\")` give?", ["`['a', 'a', 'a', 'a']`", "`['caaat']`", "`['aaa', 'a']`"], 2, "`+` takes as many `a` letters in a row as it can."),
    ask("What does `re.search` return when nothing matches?", ["An empty string", "`None`", "`-1`"], 1, "Check the result before using it."),
    ask("Why write `r` before a pattern?", ["To make the search faster", "To search from the right", "To keep backslashes as they are"], 2, "A raw string does not treat `\\` as special."),
  ],
};

export default lesson;
