import { ask } from "@/content/ask";

const lesson = {
  id: "tries",
  title: "Tries",
  minutes: 10,
  body: [
    { definition: "A trie, also called a prefix tree, is a tree that stores words one letter per step. Words that start the same way share the same path." },
    "When your phone suggests words as you type, it needs to find every word that starts with what you typed. Looking through the whole dictionary would be slow. A trie makes it fast.",
    "Each step down the tree is one letter. The path from the top to a node spells the start of a word. A flag on a node says that a whole word ends there.",

    { tree: ["root", ["c", ["a", "t", "r"]], ["d", ["o", "g"]]], mark: ["root"], caption: "A trie with `cat`, `car` and `dog`. `cat` and `car` share the path c, a." },
    { cells: ["c", "a", "t"], braces: [[0, 2, "word: cat"]], mark: [2], caption: "Follow one letter at a time. The last node is marked as the end of a word." },

    { heading: "How it works" },
    {
      list: [
        "The root is empty. It stands for the start of every word.",
        "To insert a word, walk down one letter at a time. If a child for the letter is missing, create it.",
        "After the last letter, mark that node as the end of a word.",
        "To search a word, walk down the same way. If a letter has no child, the word is not there. At the end, the node must be marked as a word end.",
        "To search a prefix, do the same walk, but the end mark is not needed.",
      ],
    },
    {
      compare: [
        { title: "Prefix of a word", tone: "plain", lines: ["Search `ca`", "The path exists", "But `ca` is not marked as a word"] },
        { title: "Whole word", tone: "good", lines: ["Search `cat`", "The path exists", "The last node is marked as a word"] },
      ],
      caption: "A path alone is not enough. The end mark tells a word from a prefix.",
    },

    {
      steps: {
        lanes: ["Level 1", "Level 2", "Level 3"],
        frames: [
          { lanes: [[], [], []], note: "An empty trie. The rows are the levels below the root: first letters, second letters, third letters." },
          { lanes: [["c"], ["a"], ["t"]], mark: ["t"], note: "Insert cat. Every letter is new, so we make three nodes. The last letter, t, is marked as the end of a word." },
          { lanes: [["c"], ["a"], ["t", "r"]], mark: ["r"], note: "Insert car. c and a already exist, so only r is new. r is the end of a word." },
          { lanes: [["c", "d"], ["a", "o"], ["t", "r", "g"]], mark: ["g"], note: "Insert dog. Every letter is new, so we make three nodes. The last letter, g, is marked as the end of a word." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: `const root = { children: {}, end: false };

function insert(word) {
  let node = root;
  for (const letter of word) {
    if (!node.children[letter]) node.children[letter] = { children: {}, end: false };
    node = node.children[letter];
  }
  node.end = true;
}` },
    {
      table: [
        ["Part", "What it means"],
        ["`children`", "An object that maps a letter to the next node"],
        ["`end`", "`true` when a word finishes at this node"],
        ["`node = node.children[letter]`", "Takes one step down the tree"],
      ],
    },

    { heading: "When to use a trie" },
    {
      list: [
        "Autocomplete and search suggestions.",
        "Spell checkers and word games.",
        "Finding all words with a given prefix.",
        "Matching routes or phone number prefixes.",
        "If you only look up whole words, a `Set` is simpler.",
      ],
    },

    { heading: "Examples" },
    "A small trie class with insert, search and a prefix check.",
    {
      code: `class Trie {
  constructor() {
    this.root = { children: {}, end: false };
  }

  insert(word) {
    let node = this.root;
    for (const letter of word) {
      if (!node.children[letter]) node.children[letter] = { children: {}, end: false };
      node = node.children[letter];
    }
    node.end = true;
  }

  find(prefix) {
    let node = this.root;
    for (const letter of prefix) {
      node = node.children[letter];
      if (!node) return null;
    }
    return node;
  }

  has(word) {
    const node = this.find(word);
    return node !== null && node.end;
  }

  startsWith(prefix) {
    return this.find(prefix) !== null;
  }
}

const trie = new Trie();
["cat", "car", "dog"].forEach((word) => trie.insert(word));

console.log(trie.has("cat"));
console.log(trie.has("ca"));
console.log(trie.startsWith("ca"));
console.log(trie.startsWith("cow"));`,
      output: `true
false
true
false`,
    },
    "For autocomplete, walk to the end of the prefix, then collect every word below that node.",
    {
      code: `function wordsWith(root, prefix) {
  let node = root;
  for (const letter of prefix) {
    node = node.children[letter];
    if (!node) return [];
  }

  const words = [];
  function collect(current, text) {
    if (current.end) words.push(text);
    for (const letter in current.children) collect(current.children[letter], text + letter);
  }
  collect(node, prefix);
  return words;
}

const root = { children: {}, end: false };
for (const word of ["cat", "car", "card", "dog"]) {
  let node = root;
  for (const letter of word) {
    if (!node.children[letter]) node.children[letter] = { children: {}, end: false };
    node = node.children[letter];
  }
  node.end = true;
}

console.log(wordsWith(root, "car"));
console.log(wordsWith(root, "c"));
console.log(wordsWith(root, "x"));`,
      output: `["car","card"]
["cat","car","card"]
[]`,
    },

    { heading: "Time and space complexity" },
    "`L` is the length of the word, and `N` is the number of words.",
    {
      table: [
        ["Operation", "Time"],
        ["Insert a word", "`O(L)`"],
        ["Search a word", "`O(L)`"],
        ["Check a prefix", "`O(L)`"],
        ["Collect all words with a prefix", "`O(L + size of the result)`"],
      ],
    },
    "The time depends on the length of the word, not on how many words are stored. The space can be large, up to the total number of letters in all words, `O(total letters)`, but shared starts are stored only once.",

    { heading: "Common mistakes" },
    {
      list: [
        "Forgetting the end mark. Then `ca` would look like a word when only `cat` was added.",
        "Creating a new node every time instead of reusing an existing one.",
        "Using `node.children[letter]` before checking that it exists.",
        "Storing every node's children as a long array when the alphabet is large. An object or `Map` saves space.",
      ],
    },
    { note: "The main idea is: words with the same beginning share the same path, so a prefix is found in one walk." },
  ],
  code: `const root = { children: {}, end: false };

function insert(word) {
  let node = root;
  for (const letter of word) {
    if (!node.children[letter]) node.children[letter] = { children: {}, end: false };
    node = node.children[letter];
  }
  node.end = true;
}

function has(word) {
  let node = root;
  for (const letter of word) {
    node = node.children[letter];
    if (!node) return false;
  }
  return node.end;
}

["cat", "car", "dog"].forEach(insert);
console.log("cat:", has("cat"));
console.log("ca:", has("ca"));
console.log("dog:", has("dog"));
console.log(JSON.stringify(root));`,
  quiz: [
    ask("What does each step down a trie stand for?", ["One letter", "One word", "One sentence"], 0, "The path spells a word letter by letter."),
    ask("What does the `end` flag show?", ["A word finishes at that node", "The tree is full", "The node is the root"], 0, "Without it you cannot tell `ca` from `cat`."),
    ask("What is the time to search a word of length `L`?", ["`O(L)`", "`O(N)`", "`O(L²)`"], 0, "You take one step for each letter."),
    ask("Which task is a trie especially good at?", ["Finding all words with a given prefix", "Sorting numbers", "Finding the shortest path"], 0, "All of them are below the same node."),
    ask("`cat` and `car` are stored. How many nodes are used for `c` and `a`?", ["2, they are shared", "4, one pair for each word", "1"], 0, "Words with the same start share their path."),
  ],
};

export default lesson;
