import { ask } from "@/content/ask";

const lesson = {
  id: "enums",
  title: "Enums",
  minutes: 8,
  body: [
    { definition: "An enum is a named set of constants. Each member has a name and a value, and you use it as `Name.Member`." },
    "Use an enum when a value must be one of a small fixed set: the status of an order, a direction, the role of a user. The code then shows a name such as `OrderStatus.Shipped`, not a bare `1` that nobody can explain a month later.",
    {
      cells: ["Pending", "Shipped", "Delivered"],
      under: ["0", "1", "2"],
      caption: "A numeric enum gives its members the numbers 0, 1, 2 and so on.",
    },

    { heading: "Syntax" },
    { syntax: "enum Name {\n  MemberA,\n  MemberB,\n}\n\nenum Name {\n  MemberA = \"A\",\n  MemberB = \"B\",\n}" },

    { heading: "Numeric enums" },
    "Without values, the members are numbered from 0. A numeric enum also works the other way: `OrderStatus[1]` gives the name of member 1.",
    {
      code: `enum OrderStatus {
  Pending,
  Shipped,
  Delivered,
}

const current: OrderStatus = OrderStatus.Shipped;

console.log(current);
console.log(current === OrderStatus.Shipped);
console.log(OrderStatus[1]);`,
      output: "1\ntrue\nShipped",
    },
    "You can choose the first number. The members after it count up from there.",
    {
      code: `enum Level {
  Low = 1,
  Medium,
  High,
}

console.log(Level.Low, Level.Medium, Level.High);`,
      output: "1 2 3",
    },

    { heading: "String enums" },
    "In a string enum every member gets a text value. The value is readable when you print it or save it.",
    {
      code: `enum Role {
  Admin = "ADMIN",
  Teacher = "TEACHER",
  Student = "STUDENT",
}

function canEdit(role: Role): boolean {
  return role === Role.Admin || role === Role.Teacher;
}

console.log(Role.Admin);
console.log(canEdit(Role.Student), canEdit(Role.Teacher));`,
      output: "ADMIN\nfalse true",
    },
    "A parameter of type `Role` accepts only members of the enum. Even text with the same letters is refused.",
    {
      code: `enum Role {
  Admin = "ADMIN",
  Student = "STUDENT",
}

function canEdit(role: Role): boolean {
  return role === Role.Admin;
}

canEdit("ADMIN");
// Error: Argument of type '"ADMIN"' is not assignable to parameter of type 'Role'.`,
    },

    { heading: "An enum is real code" },
    "Other types are removed before the code runs. An enum is different: it becomes a real JavaScript object. That is why you can print it and loop over it.",
    {
      code: `enum Role {
  Admin = "ADMIN",
  Student = "STUDENT",
}

console.log(Role);
console.log(Object.values(Role));`,
      output: "{\"Admin\":\"ADMIN\",\"Student\":\"STUDENT\"}\n[\"ADMIN\",\"STUDENT\"]",
    },
    "It also means that a tool which only removes types cannot run an enum. When Node.js runs a `.ts` file directly, it stops with an error at the word `enum`. `tsc` and the editor on this site turn the enum into JavaScript, so they have no problem with it.",

    { heading: "The alternative: a union of literals" },
    "A union of literal types gives the same safety with nothing extra in the JavaScript. The values are plain strings.",
    {
      code: `type Role = "admin" | "teacher" | "student";

function canEdit(role: Role): boolean {
  return role === "admin" || role === "teacher";
}

console.log(canEdit("teacher"), canEdit("student"));`,
      output: "true false",
    },
    {
      compare: [
        { title: "enum Role", lines: ["You write `Role.Admin`.", "Becomes an object in the JavaScript.", "You can list every value with `Object.values(Role)`."] },
        { title: "type Role = \"admin\" | ...", lines: ["You write `\"admin\"`.", "Leaves nothing in the JavaScript.", "Runs in every tool, also the ones that only remove types."] },
      ],
      caption: "Both stop a wrong value. In new code many people choose the union. You still need to read enums, because many projects use them.",
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Passing the plain value where the enum is expected. Write `Role.Admin`, not `\"ADMIN\"`.",
        "Adding a member in the middle of a numeric enum. Every member after it gets a new number, and numbers you saved earlier now mean something else. Give the members their own values, or use a string enum.",
        "Mixing up the name and the value. `Role.Admin` is the name you write. `\"ADMIN\"` is what is stored and printed.",
      ],
    },
  ],
  code: `// A string enum for the status of an order.
// Try: add Cancelled = "CANCELLED" and give it a message.
enum OrderStatus {
  Pending = "PENDING",
  Shipped = "SHIPPED",
  Delivered = "DELIVERED",
}

function message(status: OrderStatus): string {
  if (status === OrderStatus.Pending) return "We are packing your order.";
  if (status === OrderStatus.Shipped) return "Your order is on the way.";
  return "Your order has arrived.";
}

function show(status: OrderStatus): void {
  console.log(status, "-", message(status));
}

show(OrderStatus.Pending);
show(OrderStatus.Shipped);
console.log(Object.values(OrderStatus));`,
  quiz: [
    ask("`enum Size { Small, Medium, Large }` What is the value of `Size.Medium`?", ["`\"Medium\"`", "`1`", "`2`"], 1, "A numeric enum counts from 0, so `Small` is 0 and `Medium` is 1."),
    ask("How is an enum different from an interface when the code runs?", ["The enum becomes a real object, the interface is removed", "Both are removed", "Both become objects"], 0, "An enum is real JavaScript code. That is why you can print it."),
    ask("`canEdit` takes a `Role` enum with `Admin = \"ADMIN\"`. Which call is correct?", ["`canEdit(\"ADMIN\")`", "`canEdit(\"Admin\")`", "`canEdit(Role.Admin)`"], 2, "An enum parameter accepts only members of the enum, not the plain text."),
    ask("What can you use in place of a string enum?", ["A union of literal types", "The type `any`", "A tuple"], 0, "`\"admin\" | \"teacher\"` gives the same safety and leaves nothing in the JavaScript."),
  ],
};

export default lesson;
