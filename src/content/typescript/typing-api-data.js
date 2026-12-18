import { ask } from "@/content/ask";

const lesson = {
  id: "typing-api-data",
  title: "Typing JSON and API data",
  minutes: 9,
  body: [
    { definition: "Data that comes from outside your program, such as JSON from a server, has no type that TypeScript can check. You give it the type `unknown`, test its shape with a guard function, and only then use it as a typed value." },
    "TypeScript checks your code, not the internet. A server can change, send an error page, or leave a property out. If you tell TypeScript \"this is a `User`\" without checking, the types say one thing and the data says another.",
    {
      flow: [["JSON text", "from outside"], ["JSON.parse", "gives any"], ["unknown", "your choice"], ["isUser(data)", "the guard"], ["User", "safe to use"]],
      caption: "Outside data is checked once, at the door. After that, the rest of the program can trust the type.",
    },

    { heading: "JSON.parse gives any" },
    "`JSON.parse` returns `any`. With `any`, TypeScript checks nothing. Here the JSON has `name`, but the code reads `fullName`. There is no error, and the result is `undefined`.",
    {
      code: `const text = '{"id":1,"name":"Sara Khan"}';

const user = JSON.parse(text); // any
console.log(user.fullName);`,
      output: "undefined",
    },
    "Annotate the result as `unknown`. Now TypeScript refuses every use until you have checked the value.",
    {
      code: `const text = '{"id":1,"name":"Sara Khan"}';

const data: unknown = JSON.parse(text);
console.log(data.name);
// Error: 'data' is of type 'unknown'.`,
    },

    { heading: "A guard function with a type predicate" },
    { syntax: "function isType(value: unknown): value is Type {\n  return ...a check that gives true or false...;\n}" },
    "The return type `value is User` is called a type predicate. It tells TypeScript: when this function returns `true`, treat `value` as a `User`. Inside, you check the shape with the narrowing tools you know.",
    {
      code: `type User = { id: number; name: string };

function isUser(value: unknown): value is User {
  return (
    typeof value === "object" &&
    value !== null &&
    "id" in value &&
    "name" in value &&
    typeof value.id === "number" &&
    typeof value.name === "string"
  );
}

const good: unknown = JSON.parse('{"id":1,"name":"Sara Khan"}');
const bad: unknown = JSON.parse('{"id":"one"}');

if (isUser(good)) {
  console.log(good.name.toUpperCase()); // good is a User here
}
console.log(isUser(bad));`,
      output: "SARA KHAN\nfalse",
    },
    {
      table: [
        ["Line in the guard", "What it makes sure of"],
        ["`typeof value === \"object\"`", "It is an object, an array or `null`"],
        ["`value !== null`", "It is not `null`"],
        ["`\"id\" in value`", "The property exists"],
        ["`typeof value.id === \"number\"`", "The property has the right type"],
      ],
    },

    { heading: "A list of items" },
    "For an array, check that it is an array and that every item passes the guard.",
    {
      code: `type User = { id: number; name: string };

function isUser(value: unknown): value is User {
  return (
    typeof value === "object" &&
    value !== null &&
    "id" in value &&
    "name" in value &&
    typeof value.id === "number" &&
    typeof value.name === "string"
  );
}

function parseUsers(text: string): User[] {
  const data: unknown = JSON.parse(text);
  if (Array.isArray(data) && data.every(isUser)) {
    return data;
  }
  throw new Error("This is not a list of users");
}

const users = parseUsers('[{"id":1,"name":"Sara Khan"},{"id":2,"name":"Omar Ali"}]');
console.log(users.map((user) => user.name));`,
      output: "[\"Sara Khan\",\"Omar Ali\"]",
    },

    { heading: "Promise<T> on async functions" },
    "An `async` function always returns a promise. Its return type is written `Promise<T>`, where `T` is the type you get after `await`. This is how a real request looks. `response.json()` gives `any`, like `JSON.parse`, so the same guard is used.",
    {
      code: `// User and isUser are the type and the guard from above.
async function getUser(id: number): Promise<User> {
  const response = await fetch("https://example.com/api/users/" + id);
  const data: unknown = await response.json();

  if (!isUser(data)) {
    throw new Error("The server did not send a user");
  }
  return data; // data is a User here
}`,
    },
    "The caller gets a typed value after `await`:",
    {
      code: `type Course = { title: string; lessons: number };

async function loadCourse(): Promise<Course> {
  // A real program would fetch this text from a server.
  const text = '{"title":"Web Basics","lessons":12}';
  const data: unknown = JSON.parse(text);

  if (
    typeof data === "object" && data !== null &&
    "title" in data && typeof data.title === "string" &&
    "lessons" in data && typeof data.lessons === "number"
  ) {
    return { title: data.title, lessons: data.lessons };
  }
  throw new Error("Not a course");
}

async function main(): Promise<void> {
  const course = await loadCourse(); // Course
  console.log(course.title, "has", course.lessons, "lessons");
}

main();`,
      output: "Web Basics has 12 lessons",
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Writing `JSON.parse(text) as User`. This is an assertion. Nothing is checked, and wrong data gets a trusted type.",
        "Writing a guard that checks only that the value is an object. A type predicate is a promise from you. If the check is weak, TypeScript believes it anyway.",
        "Forgetting `value !== null`. `typeof null` is `\"object\"`.",
        "Writing the return type of an `async` function as `User`. It must be `Promise<User>`.",
      ],
    },
    { note: "Writing guards by hand is fine for small shapes. For large ones, projects often use a validation library such as Zod, which builds the guard and the type from one description." },
  ],
  code: `type Product = { title: string; price: number };

function isProduct(value: unknown): value is Product {
  return (
    typeof value === "object" &&
    value !== null &&
    "title" in value &&
    "price" in value &&
    typeof value.title === "string" &&
    typeof value.price === "number"
  );
}

async function loadProduct(text: string): Promise<Product | null> {
  const data: unknown = JSON.parse(text);
  return isProduct(data) ? data : null;
}

async function main(): Promise<void> {
  // Try: change the price in the first text to "50" in quotes.
  const texts = ['{"title":"Pen","price":50}', '{"title":"Book"}'];

  for (const text of texts) {
    const product = await loadProduct(text);
    if (product) {
      console.log(product.title, "costs Rs", product.price);
    } else {
      console.log("Bad data:", text);
    }
  }
}

main();`,
  quiz: [
    ask("What type does `JSON.parse` return?", ["`unknown`", "`any`", "`object`"], 1, "It returns `any`, so TypeScript checks nothing until you annotate the result as `unknown`."),
    ask("What does the return type `value is User` mean?", ["When the function returns `true`, TypeScript treats `value` as a `User`", "The function converts the value to a `User`", "The function always returns a `User`"], 0, "It is a type predicate. The function still returns a boolean."),
    ask("Why is `JSON.parse(text) as User` a risk?", ["It is slower", "It does not compile", "Nothing checks that the data really has that shape"], 2, "An assertion makes TypeScript believe you. The data may be different."),
    ask("What is the return type of an `async` function that gives a `User`?", ["`User`", "`Promise<User>`", "`Async<User>`"], 1, "An `async` function always returns a promise."),
  ],
};

export default lesson;
