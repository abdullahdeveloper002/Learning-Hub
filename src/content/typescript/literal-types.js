import { ask } from "@/content/ask";

const lesson = {
  id: "literal-types",
  title: "Literal types",
  minutes: 7,
  body: [
    { definition: "A literal type is a type with exactly one value, such as `\"left\"` or `5`. Joined with `|`, literal types make a short list of allowed values." },
    "The type `string` accepts any text, also a spelling mistake. A union of literals accepts only the words you list. Use it when a value must be one of a few fixed choices.",
    {
      compare: [
        { title: "direction: string", tone: "bad", lines: ["`\"left\"` is accepted.", "`\"right\"` is accepted.", "`\"lfet\"` is accepted too."] },
        { title: "direction: \"left\" | \"right\"", tone: "good", lines: ["`\"left\"` is accepted.", "`\"right\"` is accepted.", "`\"lfet\"` is an error."] },
      ],
      caption: "A union of literals turns a spelling mistake into a type error.",
    },

    { heading: "Syntax" },
    { syntax: "\"valueA\" | \"valueB\" | \"valueC\"" },
    {
      code: `function move(direction: "left" | "right" | "up" | "down") {
  console.log("Moving", direction);
}

move("left");
move("up");`,
      output: "Moving left\nMoving up",
    },
    {
      code: `function move(direction: "left" | "right" | "up" | "down") {
  console.log("Moving", direction);
}

move("lfet");
// Error: Argument of type '"lfet"' is not assignable to parameter of type '"left" | "right" | "up" | "down"'.`,
    },
    "In VS Code, when you type the first quote inside `move()`, the editor offers the four allowed words.",

    { heading: "Numbers and booleans" },
    "Numbers can be literal types too. The type `boolean` is itself the union `true | false`.",
    {
      code: `let dice: 1 | 2 | 3 | 4 | 5 | 6 = 3;
dice = 6;

console.log(dice);`,
      output: "6",
    },

    { heading: "let, const and literals" },
    "Here is a surprise that every beginner meets. The value is correct, and it is still an error.",
    {
      code: `function move(direction: "left" | "right") {
  console.log("Moving", direction);
}

let choice = "left";
move(choice);
// Error: Argument of type 'string' is not assignable to parameter of type '"left" | "right"'.`,
    },
    "A `let` variable may change, so TypeScript inferred the wide type `string` for `choice`. A `string` could be any text. There are two ways to fix it: use `const`, or write the type on the variable.",
    {
      code: `function move(direction: "left" | "right") {
  console.log("Moving", direction);
}

const first = "left";
let second: "left" | "right" = "right";

move(first);
move(second);`,
      output: "Moving left\nMoving right",
    },

    { heading: "as const" },
    "The properties of an object can change, even when the object is a `const`. So TypeScript infers wide types for them: `{ theme: \"dark\" }` gets the type `{ theme: string }`. Add `as const` after the value to say: nothing in here will change. Then every property is `readonly` and keeps its exact value as its type.",
    {
      code: `function setTheme(theme: "light" | "dark") {
  console.log("Theme:", theme);
}

const settings = { theme: "dark", size: 16 } as const;
setTheme(settings.theme);

const sizes = ["small", "medium", "large"] as const;
console.log(sizes[1], sizes.length);`,
      output: "Theme: dark\nmedium 3",
    },
    {
      table: [
        ["You write", "TypeScript infers"],
        ["`let a = \"left\"`", "`string`"],
        ["`const b = \"left\"`", "`\"left\"`"],
        ["`const c = { side: \"left\" }`", "`{ side: string }`"],
        ["`const d = { side: \"left\" } as const`", "`{ readonly side: \"left\" }`"],
        ["`const e = [\"a\", \"b\"] as const`", "`readonly [\"a\", \"b\"]`"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Passing a `let` variable where a literal union is expected. Its type is `string`, not the exact word.",
        "Mixing up `const` and `as const`. `const` means the variable cannot get a new value. `as const` means nothing inside the value changes.",
        "Using another spelling of a word. `\"Left\"` with a capital letter is not `\"left\"`.",
        "Thinking `as const` freezes the object while the program runs. It is a check by TypeScript only.",
      ],
    },
    { note: "Writing the same union in many places is tiring. The next lesson gives a type a name, so you write it once." },
  ],
  code: `// Only three sizes are allowed.
// Try: ask for the price of "huge". It runs here, but a real editor marks it as an error.
function price(size: "small" | "medium" | "large"): number {
  if (size === "small") return 80;
  if (size === "medium") return 120;
  return 150;
}

const order = { drink: "tea", size: "medium" } as const;

console.log(order.drink, order.size, price(order.size));
console.log("large costs", price("large"));`,
  quiz: [
    ask("What does the type `\"left\" | \"right\"` accept?", ["Any string", "Only the two words `\"left\"` and `\"right\"`", "Any two strings"], 1, "It is a union of two literal types, so only those exact values fit."),
    ask("`let choice = \"left\";` What type does TypeScript infer for `choice`?", ["`string`", "`\"left\"`", "`\"left\" | \"right\"`"], 0, "A `let` variable may change, so the wide type is inferred."),
    ask("What does `as const` do to `{ theme: \"dark\" }`?", ["It makes the object a string", "It removes the property", "It makes `theme` readonly with the exact type `\"dark\"`"], 2, "`as const` keeps the exact values as the types and makes them readonly."),
    ask("`move` accepts `\"left\" | \"right\"`. Which call is an error?", ["`move(\"left\")`", "`move(\"Left\")`", "`move(\"right\")`"], 1, "The capital letter makes it a different value."),
  ],
};

export default lesson;
