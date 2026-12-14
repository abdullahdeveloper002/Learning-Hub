import { ask } from "@/content/ask";

const lesson = {
  id: "backtracking",
  title: "Backtracking",
  minutes: 9,
  body: [
    { definition: "Backtracking is a way of searching for answers by building them one choice at a time and undoing a choice before trying the next one." },
    "Backtracking builds an answer step by step. When a choice cannot lead further, it undoes it and tries another.",
    "It is used for puzzles, permutations and combinations.",
    "You can picture the choices as a tree. Backtracking is a depth-first search of that tree.",

    { tree: ["[ ]", ["[1]", ["[1, 2]", "[1, 2, 3]"], "[1, 3]"], ["[2]", "[2, 3]"], "[3]"], mark: ["[1, 2, 3]"], caption: "Every subset of `[1, 2, 3]`. Each step down adds one item. At a dead end the search goes back up and tries the next choice." },
    { flow: [["Choose", "add an item"], ["Explore", "call the function again"], ["Un-choose", "remove the item"]], mark: [2], caption: "The three moves for every choice. Un-choosing puts the answer back as it was." },

    { heading: "How it works" },
    {
      list: [
        "If the current answer is complete, save a copy of it.",
        "Otherwise, look at each choice that is allowed now.",
        "Choose: add it to the current answer.",
        "Explore: call the function again.",
        "Un-choose: remove it, so the next choice starts from the same state.",
        "Skip a branch early when it cannot lead to an answer. This is called pruning.",
      ],
    },

    {
      steps: {
        lanes: ["Current answer", "Saved subsets"],
        stack: [0],
        frames: [
          { lanes: [[], []], note: "Find every subset of 1, 2, 3. The left lane is the answer being built. The right lane holds the saved subsets." },
          { lanes: [[], ["[ ]"]], note: "Start with an empty answer. Save it: [] is a subset too." },
          { lanes: [["1"], ["[ ]"]], mark: ["1"], note: "Choose 1. Add it to the answer." },
          { lanes: [["1"], ["[ ]", "[1]"]], mark: ["[1]"], note: "Save a copy of the answer: [1]." },
          { lanes: [["1", "2"], ["[ ]", "[1]"]], mark: ["2"], note: "Choose 2. Add it to the answer." },
          { lanes: [["1", "2"], ["[ ]", "[1]", "[1,2]"]], mark: ["[1,2]"], note: "Save a copy of the answer: [1,2]." },
          { lanes: [["1", "2", "3"], ["[ ]", "[1]", "[1,2]"]], mark: ["3"], note: "Choose 3. Add it to the answer." },
          { lanes: [["1", "2", "3"], ["[ ]", "[1]", "[1,2]", "[1,2,3]"]], mark: ["[1,2,3]"], note: "Save a copy of the answer: [1,2,3]." },
          { lanes: [["1", "2"], ["[ ]", "[1]", "[1,2]", "[1,2,3]"]], note: "Un-choose 3. Remove it, so the next choice starts from the same answer." },
          { lanes: [["1"], ["[ ]", "[1]", "[1,2]", "[1,2,3]"]], note: "Un-choose 2. Remove it, so the next choice starts from the same answer." },
          { lanes: [["1", "3"], ["[ ]", "[1]", "[1,2]", "[1,2,3]"]], mark: ["3"], note: "Choose 3. Add it to the answer." },
          { lanes: [["1", "3"], ["[ ]", "[1]", "[1,2]", "[1,2,3]", "[1,3]"]], mark: ["[1,3]"], note: "Save a copy of the answer: [1,3]." },
          { lanes: [["1"], ["[ ]", "[1]", "[1,2]", "[1,2,3]", "[1,3]"]], note: "Un-choose 3. Remove it, so the next choice starts from the same answer." },
          { lanes: [[], ["[ ]", "[1]", "[1,2]", "[1,2,3]", "[1,3]"]], note: "Un-choose 1. Remove it, so the next choice starts from the same answer." },
          { lanes: [["2"], ["[ ]", "[1]", "[1,2]", "[1,2,3]", "[1,3]"]], mark: ["2"], note: "Choose 2. Add it to the answer." },
          { lanes: [["2"], ["[ ]", "[1]", "[1,2]", "[1,2,3]", "[1,3]", "[2]"]], mark: ["[2]"], note: "Save a copy of the answer: [2]." },
          { lanes: [["2", "3"], ["[ ]", "[1]", "[1,2]", "[1,2,3]", "[1,3]", "[2]"]], mark: ["3"], note: "Choose 3. Add it to the answer." },
          { lanes: [["2", "3"], ["[ ]", "[1]", "[1,2]", "[1,2,3]", "[1,3]", "[2]", "[2,3]"]], mark: ["[2,3]"], note: "Save a copy of the answer: [2,3]." },
          { lanes: [["2"], ["[ ]", "[1]", "[1,2]", "[1,2,3]", "[1,3]", "[2]", "[2,3]"]], note: "Un-choose 3. Remove it, so the next choice starts from the same answer." },
          { lanes: [[], ["[ ]", "[1]", "[1,2]", "[1,2,3]", "[1,3]", "[2]", "[2,3]"]], note: "Un-choose 2. Remove it, so the next choice starts from the same answer." },
          { lanes: [["3"], ["[ ]", "[1]", "[1,2]", "[1,2,3]", "[1,3]", "[2]", "[2,3]"]], mark: ["3"], note: "Choose 3. Add it to the answer." },
          { lanes: [["3"], ["[ ]", "[1]", "[1,2]", "[1,2,3]", "[1,3]", "[2]", "[2,3]", "[3]"]], mark: ["[3]"], note: "Save a copy of the answer: [3]." },
          { lanes: [[], ["[ ]", "[1]", "[1,2]", "[1,2,3]", "[1,3]", "[2]", "[2,3]", "[3]"]], note: "Un-choose 3. Remove it, so the next choice starts from the same answer." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: `function solve(picked) {
  if (isComplete(picked)) {
    results.push([...picked]);   // save a copy
    return;
  }
  for (const choice of choices(picked)) {
    picked.push(choice);         // choose
    solve(picked);               // explore
    picked.pop();                // un-choose
  }
}` },
    {
      table: [
        ["Part", "What it means"],
        ["`picked`", "The answer being built"],
        ["`isComplete`", "Decides when an answer is finished"],
        ["`choices`", "The options allowed at this point"],
        ["`[...picked]`", "A copy that later changes do not affect"],
        ["`pop`", "Undoes the last choice"],
      ],
    },

    { heading: "When to use backtracking" },
    {
      list: [
        "You need all possible answers, such as every order or every group.",
        "You solve a puzzle with rules, such as Sudoku or placing queens on a chess board.",
        "You search for a route through a maze.",
        "The input is small, because the number of choices grows very fast.",
      ],
    },

    { heading: "Examples" },
    "Every subset: save the current group, then try adding each later item.",
    {
      code: `function subsets(items, start = 0, picked = [], out = []) {
  out.push([...picked]);
  for (let i = start; i < items.length; i++) {
    picked.push(items[i]);
    subsets(items, i + 1, picked, out);
    picked.pop();
  }
  return out;
}

console.log(subsets([1, 2, 3]));`,
      output: "[[],[1],[1,2],[1,2,3],[1,3],[2],[2,3],[3]]",
    },
    "To make a target sum, stop a branch as soon as a number is too big. Numbers may be used again.",
    {
      code: `const numbers = [2, 3, 5];
const found = [];

function search(left, start, picked) {
  if (left === 0) {
    found.push([...picked]);
    return;
  }
  for (let i = start; i < numbers.length; i++) {
    if (numbers[i] > left) break; // pruning
    picked.push(numbers[i]);
    search(left - numbers[i], i, picked);
    picked.pop();
  }
}

search(8, 0, []);
console.log(found);`,
      output: "[[2,2,2,2],[2,3,3],[3,5]]",
    },
    "Build valid bracket strings by adding only brackets that can still be matched.",
    {
      code: `function brackets(n, text = "", open = 0, close = 0, out = []) {
  if (text.length === 2 * n) {
    out.push(text);
    return out;
  }
  if (open < n) brackets(n, text + "(", open + 1, close, out);
  if (close < open) brackets(n, text + ")", open, close + 1, out);
  return out;
}

console.log(brackets(3));`,
      output: `["((()))","(()())","(())()","()(())","()()()"]`,
    },

    { heading: "Time and space complexity" },
    "The cost depends on how many answers and partial answers there are. These are the usual costs, including copying each answer.",
    {
      table: [
        ["Problem", "Time", "Extra space, not counting results"],
        ["All subsets", "`O(n × 2^n)`", "`O(n)`"],
        ["All permutations, with a used list", "`O(n × n!)`", "`O(n)`"],
      ],
    },
    "The editor code checks `picked.includes(item)`, which is simple but adds up to another factor of `n`. Pruning saves a lot of time in practice, but the worst case often stays exponential.",

    { heading: "Common mistakes" },
    {
      list: [
        "Forgetting to undo a choice, so it leaks into other branches.",
        "Saving `picked` itself instead of a copy. All saved answers then change together.",
        "Checking `includes` to find used items when the input has repeated values.",
        "Not pruning branches that clearly cannot work.",
      ],
    },
    { note: "Remember the three steps: choose, explore, un-choose." },
  ],
  code: `function permutations(items, picked = [], out = []) {
  if (picked.length === items.length) {
    out.push(picked.join(""));
    return out;
  }
  for (const item of items) {
    if (picked.includes(item)) continue;
    picked.push(item);
    permutations(items, picked, out);
    picked.pop(); // undo the choice
  }
  return out;
}

console.log(permutations(["A", "B", "C"]));`,
  quiz: [
    ask("What does `picked.pop()` do here?", ["Undoes the last choice", "Ends the program"], 0, "Then another choice can be tried."),
    ask("How many orders do 3 letters have?", ["3", "6"], 1, "3 × 2 × 1."),
    ask("Why save `[...picked]` instead of `picked`?", ["It sorts the items", "It is a copy, so later changes do not affect it", "It runs the next choice"], 1, "`picked` keeps changing while the search goes on."),
    ask("What is pruning?", ["Sorting the answers", "Saving every answer twice", "Stopping a branch early when it cannot lead to an answer"], 2, "Less of the choice tree has to be searched."),
  ],
};

export default lesson;
