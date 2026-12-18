import { ask } from "@/content/ask";

const lesson = {
  id: "type-assertions",
  title: "Type assertions",
  minutes: 8,
  body: [
    { definition: "A type assertion tells TypeScript to treat a value as the type you name. It does not check the value and it does not change the value." },
    "Sometimes you know more than TypeScript does. You know that an element on the page is a text input, or that a search will find something. An assertion lets you say so. But TypeScript now trusts you, and if you are wrong it cannot help.",
    {
      compare: [
        { title: "Narrowing", tone: "good", lines: ["Your code checks the value", "TypeScript proves the type", "A wrong value is caught"] },
        { title: "Assertion", tone: "bad", lines: ["Nothing is checked", "TypeScript believes you", "A wrong value gets through"] },
      ],
      caption: "Narrow when you can. Assert only when you are sure.",
    },

    { syntax: "value as Type\nvalue!\nvalue satisfies Type" },
    {
      table: [
        ["Part", "What it means"],
        ["`value as Type`", "Treat this value as `Type`"],
        ["`value!`", "This value is not `null` and not `undefined`"],
        ["`value satisfies Type`", "Check that the value fits `Type`, and keep its own exact type"],
      ],
    },

    { heading: "as" },
    "A common use is the page. `getElementById` returns `HTMLElement | null`, because TypeScript cannot see your HTML. You know the element is an input, so you say so.",
    {
      code: `const field = document.getElementById("email") as HTMLInputElement;
console.log(field.value);`,
    },

    { heading: "Why an assertion is a risk" },
    "An assertion is removed when the code is turned into JavaScript. Nothing is converted. Here the value is really the string `\"42\"`. TypeScript believes it is a number, so it allows `+ 1`. The result is wrong, and there was no error.",
    {
      code: `const input: unknown = "42";

const count = input as number;
console.log(count + 1);
console.log(typeof count);`,
      output: "421\nstring",
    },
    "TypeScript refuses an assertion only when the two types have nothing in common. To really turn a string into a number, write code that does it: `Number(\"500\")`.",
    {
      code: `const price = "500" as number;
// Error: Conversion of type 'string' to type 'number' may be a mistake
// because neither type sufficiently overlaps with the other.`,
    },

    { heading: "The non-null !" },
    "`find` returns `string | undefined`, because it may find nothing. A `!` after the value removes `null` and `undefined` from its type.",
    {
      code: `const cities = ["Lahore", "Karachi"];

const found = cities.find((city) => city.startsWith("K"));
console.log(found!.toUpperCase());`,
      output: "KARACHI",
    },
    "If the search finds nothing, `found` is `undefined` and the program stops with an error on that line. An `if (found)` check is safer and costs one line.",

    { heading: "satisfies" },
    "`satisfies` is the safe one. It checks the value against a type, like an annotation does. But the variable keeps the exact type of what you wrote.",
    {
      code: `type Settings = { size: number | string; dark: boolean };

const settings = { size: 16, dark: true } satisfies Settings;

// size is known to be a number, not number | string
console.log(settings.size.toFixed(1));`,
      output: "16.0",
    },
    "With an annotation, `const settings: Settings = ...`, the type of `size` would be `number | string` and `toFixed` would be an error. And a wrong value is still caught:",
    {
      code: `type Settings = { size: number | string; dark: boolean };

const settings = { size: 16, dark: "yes" } satisfies Settings;
// Error: Type 'string' is not assignable to type 'boolean'.`,
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Thinking `as number` converts a value. It converts nothing. Use `Number(value)` or `String(value)`.",
        "Adding `as` to make an error go away. The error usually points at a real problem.",
        "Writing `value as unknown as Type` to force any assertion through. This turns off checking for that value.",
        "Using `!` on a value that can really be missing, such as the result of `find`.",
      ],
    },
    { note: "You may see `<Type>value` in old code. It means the same as `value as Type`. Use `as`, because the old form does not work in `.tsx` files." },
  ],
  code: `type Product = { title: string; price: number | string };

// satisfies checks the shape and keeps the exact types.
const pen = { title: "Pen", price: 50 } satisfies Product;
console.log(pen.price.toFixed(2));

// find may return undefined. A check is safer than "!".
// Try: search for "Bag" instead of "Book".
const titles = ["Pen", "Book", "Ruler"];
const match = titles.find((title) => title === "Book");

if (match) {
  console.log("Found " + match.toLowerCase());
} else {
  console.log("Not found");
}`,
  quiz: [
    ask("What does the `!` in `found!.length` tell TypeScript?", ["`found` is not `null` or `undefined`", "`found` is `false`", "Skip this line"], 0, "It removes `null` and `undefined` from the type, without checking."),
    ask("How is `satisfies` different from `as`?", ["It converts the value", "It works only on numbers", "It checks the value against the type"], 2, "`satisfies` reports a value that does not fit. `as` believes you."),
    ask("What does `value as number` do when the program runs?", ["It converts the value to a number", "Nothing. It is removed from the JavaScript", "It throws an error if the value is not a number"], 1, "An assertion only changes what TypeScript believes. The value is not touched."),
    ask("`input` is `unknown` and holds `\"42\"`. What does `(input as number) + 1` give?", ["`43`", "`\"421\"`", "A type error"], 1, "The value is still a string, so `+` joins the two as text."),
  ],
};

export default lesson;
