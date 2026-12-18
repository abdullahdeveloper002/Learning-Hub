import { ask } from "@/content/ask";

const lesson = {
  id: "discriminated-unions",
  title: "Discriminated unions",
  minutes: 8,
  body: [
    { definition: "A discriminated union is a union of object types that all share one property, and that property has a different literal value in each type. The shared property tells TypeScript which object it is looking at." },
    "Real data often comes in a few different shapes. A shape on a drawing can be a circle or a square. A request can be loading, finished or failed. Each shape has its own properties, and one label says which shape it is.",
    {
      tree: ["Shape", ["kind: \"circle\"", "radius"], ["kind: \"square\"", "side"]],
      caption: "Every member has `kind`. The value of `kind` decides which other properties exist.",
    },

    { heading: "Syntax" },
    { syntax: "type A = { kind: \"a\"; ...its own properties };\ntype B = { kind: \"b\"; ...its own properties };\ntype Both = A | B;" },
    {
      table: [
        ["Part", "What it means"],
        ["`kind`", "The shared property, called the discriminant. Any name works: `type` and `status` are common too"],
        ["`\"a\"`, `\"b\"`", "Literal types. Each member has its own value"],
        ["`A | B`", "The union of all the members"],
      ],
    },

    { heading: "Checking the kind" },
    "Check `shape.kind` and TypeScript narrows the whole object. Inside `case \"circle\"` it knows that `radius` exists.",
    {
      code: `type Circle = { kind: "circle"; radius: number };
type Square = { kind: "square"; side: number };
type Shape = Circle | Square;

function area(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      return Math.round(Math.PI * shape.radius * shape.radius);
    case "square":
      return shape.side * shape.side;
  }
}

console.log(area({ kind: "circle", radius: 10 }));
console.log(area({ kind: "square", side: 4 }));`,
      output: "314\n16",
    },
    "Reading a property from the wrong member is an error. This is the protection you get.",
    {
      code: `type Circle = { kind: "circle"; radius: number };
type Square = { kind: "square"; side: number };
type Shape = Circle | Square;

function width(shape: Shape): number {
  if (shape.kind === "circle") {
    return shape.side;
    // Error: Property 'side' does not exist on type 'Circle'.
  }
  return shape.side;
}`,
    },

    { heading: "A state with three shapes" },
    "The same idea describes something that changes over time. Only the `done` state has `items`. Only the `failed` state has `message`. You cannot read the items while it is still loading.",
    {
      code: `type LoadState =
  | { status: "loading" }
  | { status: "done"; items: string[] }
  | { status: "failed"; message: string };

function label(state: LoadState): string {
  switch (state.status) {
    case "loading":
      return "Please wait";
    case "done":
      return state.items.length + " items";
    case "failed":
      return "Problem: " + state.message;
  }
}

console.log(label({ status: "loading" }));
console.log(label({ status: "done", items: ["pen", "book"] }));
console.log(label({ status: "failed", message: "no internet" }));`,
      output: "Please wait\n2 items\nProblem: no internet",
    },

    { heading: "Making sure every case is handled" },
    "When every case is handled, nothing is left for `default`. TypeScript gives the leftover the type `never`, the type with no values. So assigning the value to a `never` variable is allowed.",
    {
      code: `type Circle = { kind: "circle"; radius: number };
type Square = { kind: "square"; side: number };
type Shape = Circle | Square;

function sides(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      return 0;
    case "square":
      return 4;
    default: {
      const missed: never = shape;
      return missed;
    }
  }
}

console.log(sides({ kind: "square", side: 4 }));`,
      output: "4",
    },
    "Now someone adds a `Triangle` to the union and forgets the `switch`. In `default`, the shape can be a triangle, and a triangle is not `never`. TypeScript points at the exact line.",
    {
      code: `type Circle = { kind: "circle"; radius: number };
type Square = { kind: "square"; side: number };
type Triangle = { kind: "triangle"; base: number; height: number };
type Shape = Circle | Square | Triangle;

function sides(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      return 0;
    case "square":
      return 4;
    default: {
      const missed: never = shape;
      // Error: Type 'Triangle' is not assignable to type 'never'.
      return missed;
    }
  }
}`,
    },
    {
      flow: [["Add a member", "Triangle"], ["default branch", "can be a Triangle"], ["never check", "shows an error"], ["Add the case", "error is gone"]],
      caption: "The `never` check turns a forgotten case into an error you see while writing.",
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Typing the shared property as `string`. Then every member looks the same and nothing is narrowed. Use literal values such as `\"circle\"`.",
        "Giving the members different property names, such as `kind` in one and `type` in another. The property must be the same in all of them.",
        "Using optional properties for everything, such as `{ radius?: number; side?: number }`. This allows a shape with both or with none.",
        "Leaving out the `never` check. A new member is then skipped without any warning.",
      ],
    },
  ],
  code: `type Cash = { kind: "cash"; amount: number };
type Card = { kind: "card"; amount: number; lastDigits: string };
type Payment = Cash | Card;

// Try: add a third type, Bank, with a bankName. Then add its case.
function receipt(payment: Payment): string {
  switch (payment.kind) {
    case "cash":
      return "Cash: Rs " + payment.amount;
    case "card":
      return "Card ending " + payment.lastDigits + ": Rs " + payment.amount;
    default: {
      const missed: never = payment;
      return missed;
    }
  }
}

console.log(receipt({ kind: "cash", amount: 500 }));
console.log(receipt({ kind: "card", amount: 1200, lastDigits: "4821" }));`,
  quiz: [
    ask("What is `const missed: never = shape;` in the `default` branch for?", ["It makes the code faster", "It deletes the shape", "It gives an error when a case is missing"], 2, "If a member is not handled, it reaches `default`, and it cannot be assigned to `never`."),
    ask("What do all members of a discriminated union share?", ["The same number of properties", "A property with the same name and a different literal value", "A method called `kind()`"], 1, "The shared property with a literal value is what TypeScript checks to narrow."),
    ask("Why does `kind: string` not work as the shared property?", ["Every member would have the same type for it, so a check tells nothing", "Strings cannot be used in a `switch`", "`kind` is a reserved word"], 0, "Narrowing needs a different literal type in each member."),
  ],
};

export default lesson;
