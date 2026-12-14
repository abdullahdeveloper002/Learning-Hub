import { ask } from "@/content/ask";

const lesson = {
  id: "scope",
  title: "Scope",
  minutes: 6,
  body: [
    { definition: "Scope is the part of a program where a name, such as a variable or function name, can be used." },
    "Scope is where a name can be used. `let` and `const` live inside the nearest `{ }` block.",
    "Inner code can see outer names, but outer code cannot see inner ones.",

    "Watch the scopes open and close while `g + a + b` is worked out.",
    {
      steps: {
        lanes: ["Global", "Function f", "Block if"],
        frames: [
          { lanes: [["g", "f"], [], []], note: "Names declared outside everything are global: `g` and `f`." },
          { lanes: [["g", "f"], ["a"], []], note: "`f()` runs. Its own scope holds `a`." },
          { lanes: [["g", "f"], ["a"], ["b"]], note: "The `if` block has its own scope, and it holds `b`." },
          { lanes: [["g", "f"], ["a"], ["b"]], mark: ["b", "a", "g"], note: "`g + a + b` looks for each name, starting in the nearest scope and going outwards. It finds `b` here, `a` one level out and `g` outside. The result is 6." },
          { lanes: [["g", "f"], ["a"], []], note: "The block ends and `b` is gone. Code outside the block cannot use `b`." },
          { lanes: [["g", "f"], [], []], note: "The function ends and `a` is gone too. Only the global names are left." },
        ],
      },
    },
    { heading: "Syntax" },
    { syntax: "const globalName = 1;\n\nfunction example() {\n  const functionName = 2;\n\n  if (true) {\n    const blockName = 3;\n  }\n}" },
    {
      table: [
        ["Part", "What it means"],
        ["`globalName`", "Declared outside every block. The whole script can use it"],
        ["`functionName`", "Usable only inside `example`"],
        ["`blockName`", "Usable only inside the `if` braces"],
        ["`{ }`", "A block. It starts a new scope for `let` and `const`"],
      ],
    },

    { layers: ["Global scope: the whole script", "Function scope: inside a function", "Block scope: inside { }"], caption: "Inner code can look outwards, never inwards" },

    { heading: "When scope matters" },
    {
      list: [
        "To keep helper variables from mixing with the rest of the program.",
        "To use the same short name, such as `i`, in different places safely.",
        "To understand a `ReferenceError`, which often means the name is not in scope.",
      ],
    },

    { heading: "Examples" },
    "A function can read and change variables from outside it.",
    {
      code: `let total = 0;

function add(amount) {
  total += amount;
}

add(5);
add(3);
console.log(total);`,
      output: "8",
    },
    "An inner variable with the same name hides the outer one. This is called shadowing.",
    {
      code: `const color = "blue";

function paint() {
  const color = "red";
  console.log(color);
}

paint();
console.log(color);`,
      output: "red\nblue",
    },
    "A `let` variable ends with its block, but an old `var` variable stays until the function ends.",
    {
      code: `function test() {
  if (true) {
    let a = 1;
    var b = 2;
  }
  console.log(typeof a);
  console.log(b);
}

test();`,
      output: "undefined\n2",
    },

    { heading: "Kinds of scope" },
    {
      table: [
        ["Scope", "Where the name works"],
        ["Global", "Everywhere in the program"],
        ["Module", "Only in that file, when the file is a module"],
        ["Function", "Anywhere inside that function"],
        ["Block", "Inside one pair of `{ }`, for `let`, `const` and `class`"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Declaring a value inside `if { }` and using it after the closing brace.",
        "Using a `let` or `const` name before its line. This throws a `ReferenceError`.",
        "Assigning to a name you never declared. Outside strict mode, this silently creates a global variable.",
        "Making everything global, so one part of the program changes data used by another.",
      ],
    },
    { note: "Declare each variable in the smallest scope that works. It makes mistakes easier to find." },
  ],
  code: `const outer = "visible everywhere here";

function show() {
  const inside = "only inside show";
  if (true) {
    const block = "only inside this block";
    console.log(outer, "|", inside, "|", block);
  }
}
show();

console.log(typeof inside);`,
  quiz: [
    ask("Can outer code read a variable made in a function?", ["Yes", "No"], 1, "The variable stays in the function."),
    ask("Where does a `const` in an `if` block live?", ["In that block", "In the whole file"], 0, "`let` and `const` are block scoped."),
    ask("What is shadowing?", ["Deleting a global variable", "Copying a function", "An inner name hiding an outer one with the same name"], 2, "The inner scope uses its own variable."),
    ask("Which keyword ignores block scope?", ["`let`", "`var`", "`const`"], 1, "`var` belongs to the whole function."),
  ],
};

export default lesson;
