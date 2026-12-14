import { ask } from "@/content/ask";

const lesson = {
  id: "stack-applications",
  title: "Stack uses: brackets and postfix",
  minutes: 10,
  body: [
    { definition: "Postfix is a way of writing maths in which the operator comes after its two numbers, as in `3 4 +`. A computer can work it out with one stack." },
    "Stacks help whenever the newest unfinished thing must be dealt with first. Three classic uses are function calls, matching brackets and rewriting maths.",
    "In function calls, the computer keeps a call stack. The newest call is on top and returns first.",

    { heading: "Matching brackets" },
    {
      list: [
        "Read the text one character at a time.",
        "Push every opening bracket.",
        "For a closing bracket, pop. The popped bracket must be its partner.",
        "At the end the stack must be empty.",
      ],
    },
    {
      cells: ["(", "[", "{"],
      vertical: true,
      under: ["", "", "bottom"],
      labels: { 0: "top" },
      mark: [0],
      caption: "After reading `{[(`. The next closing bracket must be `)`.",
    },

    {
      steps: {
        lanes: ["Text left to read", "Stack"],
        stack: [1],
        frames: [
          { lanes: [["{", "[", "(", ")", "]", "}"], []], note: "Check that the brackets in { [ ( ) ] } match. The stack is empty at the start." },
          { lanes: [["[", "(", ")", "]", "}"], ["{"]], mark: ["{"], note: "Read {. It is an opening bracket, so push it on the stack." },
          { lanes: [["(", ")", "]", "}"], ["{", "["]], mark: ["["], note: "Read [. It is an opening bracket, so push it on the stack." },
          { lanes: [[")", "]", "}"], ["{", "[", "("]], mark: ["("], note: "Read (. It is an opening bracket, so push it on the stack." },
          { lanes: [["]", "}"], ["{", "["]], note: "Read ). It is a closing bracket. The top of the stack is (, its partner, so pop it. They match." },
          { lanes: [["}"], ["{"]], note: "Read ]. It is a closing bracket. The top of the stack is [, its partner, so pop it. They match." },
          { lanes: [[], []], note: "Read }. It is a closing bracket. The top of the stack is {, its partner, so pop it. They match. The text is finished and the stack is empty, so every bracket matched." },
        ],
      },
    },

    { heading: "Infix, prefix and postfix" },
    {
      table: [
        ["Style", "Operator goes", "Example"],
        ["Infix", "Between the values", "`(a + b) * c`"],
        ["Prefix", "Before the values", "`* + a b c`"],
        ["Postfix", "After the values", "`a b + c *`"],
      ],
    },
    "Postfix needs no brackets. The order of the symbols already says what happens first.",

    { heading: "How to turn infix into postfix" },
    {
      list: [
        "Read from left to right. Write each value to the result at once.",
        "Push `(` on the stack.",
        "On `)`, pop operators to the result until you reach `(`, and throw both brackets away.",
        "On an operator, first pop operators on top that are as strong or stronger. Then push the new one. `*` and `/` are stronger than `+` and `-`.",
        "At the end, pop everything that is left to the result.",
      ],
    },
    { flow: ["a + b * c", "Hold + and *", "a b c * +"], caption: "`*` is stronger, so it leaves the stack first." },

    { heading: "Syntax" },
    { syntax: `// working out postfix
if (token is a number) stack.push(token);
else {
  const b = stack.pop();   // second value
  const a = stack.pop();   // first value
  stack.push(a operator b);
}` },
    {
      table: [
        ["Part", "What it means"],
        ["A number", "Wait on the stack"],
        ["An operator", "Take the two newest numbers"],
        ["The order `a`, `b`", "The value popped first is the second one. This matters for `-` and `/`"],
        ["The last item", "The answer"],
      ],
    },

    { heading: "Examples" },
    "This reports where the brackets go wrong.",
    {
      code: `function check(text) {
  const stack = [];
  const open = { ")": "(", "]": "[", "}": "{" };
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if ("([{".includes(char)) stack.push(char);
    else if (char in open && stack.pop() !== open[char]) return "wrong at index " + i;
  }
  return stack.length ? "something was not closed" : "balanced";
}

console.log(check("{a * (b + c)}"));
console.log(check("([)]"));
console.log(check("(1 + 2"));`,
      output: "balanced\nwrong at index 2\nsomething was not closed",
    },
    "Working out `3 4 + 5 *`, which means `(3 + 4) * 5`.",
    {
      code: `function evaluate(text) {
  const stack = [];
  for (const token of text.split(" ")) {
    if (!Number.isNaN(Number(token))) {
      stack.push(Number(token));
      continue;
    }
    const b = stack.pop();
    const a = stack.pop();
    if (token === "+") stack.push(a + b);
    if (token === "-") stack.push(a - b);
    if (token === "*") stack.push(a * b);
    if (token === "/") stack.push(a / b);
  }
  return stack.pop();
}

console.log(evaluate("3 4 + 5 *"));
console.log(evaluate("10 2 8 * - 3 +"));`,
      output: "35\n-3",
    },
    "Turning infix into postfix, for single letters.",
    {
      code: `function toPostfix(text) {
  const rank = { "+": 1, "-": 1, "*": 2, "/": 2 };
  const stack = [];
  let result = "";

  for (const char of text) {
    if (char === "(") stack.push(char);
    else if (char === ")") {
      while (stack.at(-1) !== "(") result += stack.pop();
      stack.pop();
    } else if (char in rank) {
      while (rank[stack.at(-1)] >= rank[char]) result += stack.pop();
      stack.push(char);
    } else result += char;
  }
  return result + stack.reverse().join("");
}

console.log(toPostfix("a+b*c"));
console.log(toPostfix("(a+b)*c"));
console.log(toPostfix("a-b+c"));`,
      output: "abc*+\nab+c*\nab-c+",
    },

    { heading: "Time and space complexity" },
    {
      table: [
        ["Task", "Time", "Extra space"],
        ["Matching brackets", "`O(n)`", "`O(n)`"],
        ["Working out postfix", "`O(n)`", "`O(n)`"],
        ["Infix to postfix", "`O(n)`", "`O(n)`"],
      ],
    },
    "Each character is pushed and popped at most once, so the work grows in step with the length.",

    { heading: "Common mistakes" },
    {
      list: [
        "Popping the two numbers in the wrong order for `-` and `/`.",
        "Only counting brackets. `([)]` has the right counts but the wrong order.",
        "Forgetting to empty the stack at the end of a conversion.",
        "Popping `(` into the result. Brackets never appear in postfix.",
      ],
    },

    { heading: "Practice" },
    {
      list: [
        "Convert `a * (b + c)` to postfix by hand, then check with the code.",
        "Work out `6 2 / 4 +` with a stack on paper.",
        "Make the bracket checker also accept `<` and `>`.",
      ],
    },
    "Answers for the first two: `abc+*` and `7`.",
    { note: "These examples assume the input is written correctly. A real program should also report bad input." },
  ],
  code: `const stack = [];

for (const token of "8 2 3 * - 4 +".split(" ")) {
  if (token === "+") stack.push(stack.pop() + stack.pop());
  else if (token === "*") stack.push(stack.pop() * stack.pop());
  else if (token === "-") {
    const b = stack.pop();
    stack.push(stack.pop() - b);
  } else stack.push(Number(token));

  console.log(token, "stack:", stack);
}`,
  quiz: [
    ask("What is `a + b` in postfix?", ["`a b +`", "`+ a b`", "`a + b`"], 0, "The operator comes after the two values."),
    ask("What does `2 3 4 * +` give?", ["`20`", "`14`", "`24`"], 1, "`3 * 4` is 12, then `2 + 12` is 14."),
    ask("In bracket matching, what do you do with an opening bracket?", ["Pop the stack", "Ignore it", "Push it"], 2, "It waits for its partner."),
    ask("Why is `([)]` not balanced?", ["`)` arrives while `[` is on top", "It has too few brackets", "It starts with `(`"], 0, "The newest opening bracket must close first."),
  ],
};

export default lesson;
