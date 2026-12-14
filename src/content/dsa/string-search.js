import { ask } from "@/content/ask";

const lesson = {
  id: "string-search",
  title: "String search and KMP",
  minutes: 11,
  body: [
    { definition: "String searching finds where a short pattern appears inside a longer text. The KMP algorithm does it without ever stepping back in the text." },
    "When you press Ctrl + F, the browser looks for a pattern in a page of text. The simple way is to try every position. That works, but it repeats a lot of work.",
    "The Knuth-Morris-Pratt algorithm, called KMP, remembers what it has already matched. When a letter does not match, it slides the pattern forward by the right amount, and it never moves back in the text.",

    { cells: ["a", "b", "a", "b", "a", "b", "c"], braces: [[0, 3, "pattern abab"]], mark: [0, 1, 2, 3], caption: "The pattern `abab` matches at position 0 of the text `abababc`." },

    { heading: "How it works" },
    "The simple way, called naive search, tries each start position. At each one it compares letter by letter, and on a mismatch it starts again from the next position.",
    "KMP first studies the pattern. For each position it finds the longest part at the start that is also a part at the end, called a prefix that is also a suffix. This list is the `lps` table (longest proper prefix which is also a suffix).",
    { cells: [0, 0, 1, 2, 3, 0, 1], under: ["a", "b", "a", "b", "a", "c", "a"], caption: "The `lps` table of `ababaca`. At the fifth letter the value is 3: `aba` starts the pattern and also ends the part we matched." },
    {
      list: [
        "Build the `lps` table of the pattern.",
        "Go through the text with one pointer, `i`, that never goes back.",
        "Keep `j`, the number of pattern letters matched so far.",
        "On a match, move `j` forward. When `j` equals the pattern length, you found it.",
        "On a mismatch, set `j` to `lps[j - 1]` and try again. The text pointer stays where it is.",
      ],
    },
    {
      compare: [
        { title: "Naive search", tone: "bad", lines: ["Text `aaaaaaab`, pattern `aaab`", "Compares up to 4 letters at each start", "Worst case `O(n × m)`"] },
        { title: "KMP", tone: "good", lines: ["Reuses what already matched", "The text pointer never goes back", "Always `O(n + m)`"] },
      ],
      caption: "`n` is the length of the text and `m` is the length of the pattern.",
    },

    { heading: "Syntax" },
    { syntax: `function buildLps(pattern) {
  const lps = [0];
  let len = 0;
  let i = 1;
  while (i < pattern.length) {
    if (pattern[i] === pattern[len]) {
      len++;
      lps[i] = len;
      i++;
    } else if (len > 0) {
      len = lps[len - 1];
    } else {
      lps[i] = 0;
      i++;
    }
  }
  return lps;
}` },
    {
      table: [
        ["Part", "What it means"],
        ["`lps[i]`", "The length of the longest prefix of the pattern that also ends at position `i`"],
        ["`len`", "The length of the current matching prefix"],
        ["`len = lps[len - 1]`", "Fall back to a shorter prefix that may still match, without moving `i`"],
      ],
    },

    { heading: "When to use KMP" },
    {
      list: [
        "Searching a long text for a pattern, again and again.",
        "Finding every position of a pattern, even where matches overlap.",
        "Checking if one string is a rotation of another, by searching in the string joined to itself.",
        "For everyday work, JavaScript's `indexOf` and `includes` are already fast enough.",
      ],
    },

    { heading: "Examples" },
    "The naive version is short and fine for small texts.",
    {
      code: `function naiveSearch(text, pattern) {
  const found = [];
  for (let start = 0; start + pattern.length <= text.length; start++) {
    let i = 0;
    while (i < pattern.length && text[start + i] === pattern[i]) i++;
    if (i === pattern.length) found.push(start);
  }
  return found;
}

console.log(naiveSearch("abababca", "abab"));`,
      output: `[0,2]`,
    },
    "The KMP version builds the `lps` table, then scans the text once.",
    {
      code: `function buildLps(pattern) {
  const lps = [0];
  let len = 0;
  let i = 1;
  while (i < pattern.length) {
    if (pattern[i] === pattern[len]) {
      len++;
      lps[i] = len;
      i++;
    } else if (len > 0) {
      len = lps[len - 1];
    } else {
      lps[i] = 0;
      i++;
    }
  }
  return lps;
}

function kmp(text, pattern) {
  if (pattern === "") return [];
  const lps = buildLps(pattern);
  const found = [];
  let j = 0;

  for (let i = 0; i < text.length; i++) {
    while (j > 0 && text[i] !== pattern[j]) j = lps[j - 1];
    if (text[i] === pattern[j]) j++;
    if (j === pattern.length) {
      found.push(i - j + 1);
      j = lps[j - 1];
    }
  }
  return found;
}

console.log(buildLps("ababaca"));
console.log(kmp("abababca", "abab"));
console.log(kmp("aaaaaab", "aaab"));`,
      output: `[0,0,1,2,3,0,1]
[0,2]
[3]`,
    },

    { heading: "Time and space complexity" },
    "`n` is the length of the text and `m` is the length of the pattern.",
    {
      table: [
        ["Method", "Time", "Extra space"],
        ["Naive search", "`O(n × m)` worst case", "`O(1)`"],
        ["KMP", "`O(n + m)`", "`O(m)` for the `lps` table"],
      ],
    },
    "Why `O(n + m)`? The pointer `i` only moves forward, and `j` can only go back as far as it has gone forward. So the total work is a few times `n`.",

    { heading: "Common mistakes" },
    {
      list: [
        "Moving `i` back when a letter does not match. KMP only changes `j`.",
        "Forgetting `j = lps[j - 1]` after a full match, which loses overlapping matches.",
        "Using `lps[j]` in place of `lps[j - 1]` when falling back.",
        "Not handling an empty pattern.",
      ],
    },
    { note: "The main idea is: when a match fails, the pattern itself tells you how much of it you can still trust." },
  ],
  code: `function naiveSearch(text, pattern) {
  const found = [];
  for (let start = 0; start + pattern.length <= text.length; start++) {
    let i = 0;
    while (i < pattern.length && text[start + i] === pattern[i]) i++;
    if (i === pattern.length) found.push(start);
  }
  return found;
}

console.log(naiveSearch("abababca", "abab"));
console.log(naiveSearch("hello world", "o"));
console.log("built in:", "abababca".indexOf("abab"));`,
  quiz: [
    ask("What is the worst case time of naive search?", ["`O(n + m)`", "`O(n × m)`", "`O(log n)`"], 1, "At each of `n` starts it may compare up to `m` letters."),
    ask("What does KMP never do to the text pointer?", ["Move it forward", "Move it back", "Read it"], 1, "On a mismatch only the pattern pointer falls back."),
    ask("What does `lps[i]` store?", ["The length of the longest prefix that is also a suffix at position `i`", "The position of the first match", "The number of letters in the text"], 0, "It tells KMP how much it can reuse."),
    ask("What is the time of KMP?", ["`O(n + m)`", "`O(n²)`", "`O(m²)`"], 0, "One pass over the text and one over the pattern."),
    ask("After a full match, what should `j` become?", ["`0`", "`lps[j - 1]`", "`-1`"], 1, "That keeps overlapping matches."),
  ],
};

export default lesson;
