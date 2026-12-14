import { ask } from "@/content/ask";

const lesson = {
  id: "proxy-reflect",
  title: "Proxy and Reflect",
  minutes: 9,
  body: [
    { definition: "A proxy is an object that stands in front of another object. It can step in when you read, write, delete or check a property. `Reflect` has the normal versions of those actions." },
    "Normally `user.age = 21` just changes the object. With a proxy, you can run your own code first: check the value, write a log, or give a default.",
    "You make a proxy with two things: the target (the real object) and a handler (an object with small functions called traps). Each trap catches one kind of action.",

    {
      flow: [
        ["Your code", "watched.age = 21"],
        ["Proxy", "the set trap runs"],
        ["Target", "the real object"],
      ],
      via: ["asks", "if allowed"],
      mark: [1],
      caption: "Your code talks to the proxy. The proxy decides what reaches the target.",
    },

    "Watch a proxy check a write before it reaches the real object.",
    {
      steps: {
        lanes: ["Your code", "Proxy (set trap)", "Real object"],
        frames: [
          { lanes: [["age = 21"], [], ["age: 20"]], mark: ["age = 21"], note: "`watched.age = 21` writes to the proxy, not to the real object." },
          { lanes: [[], ["age = 21"], ["age: 20"]], mark: ["age = 21"], note: "The `set` trap runs first. It checks that the age is not negative. 21 is fine." },
          { lanes: [[], [], ["age: 21"]], mark: ["age: 21"], note: "The trap passes the write on with `Reflect.set`. The real object now has `age: 21`." },
          { lanes: [["age = -5"], [], ["age: 21"]], mark: ["age = -5"], note: "`watched.age = -5` writes to the proxy again." },
          { lanes: [[], ["age = -5"], ["age: 21"]], mark: ["age = -5"], note: "The trap sees a negative age and throws a `RangeError`. The write is never passed on, so the real object still has `age: 21`." },
        ],
      },
    },
    { heading: "Syntax" },
    { syntax: "const proxy = new Proxy(target, {\n  get(target, key) { },\n  set(target, key, value) { },\n  has(target, key) { },\n  deleteProperty(target, key) { },\n});" },
    {
      table: [
        ["Trap", "It runs when you"],
        ["`get`", "Read a property: `proxy.name`"],
        ["`set`", "Write a property: `proxy.name = \"Sam\"`"],
        ["`has`", "Use `in`: `\"name\" in proxy`"],
        ["`deleteProperty`", "Use `delete proxy.name`"],
        ["`ownKeys`", "Ask for the keys, such as `Object.keys(proxy)`"],
      ],
    },
    "A trap that you leave out does the normal thing. The `set` trap must return `true` when the write is allowed.",

    { heading: "What is Reflect?" },
    "`Reflect` is a built-in object. Its methods do the normal work, with the same names as the traps: `Reflect.get`, `Reflect.set`, `Reflect.has` and so on. In a trap, you call `Reflect` to carry on in the usual way after your own code.",

    { heading: "When to use a proxy" },
    {
      list: [
        "To check values when they are written, and refuse the bad ones.",
        "To log reads and writes while you debug.",
        "To give a default value for a missing key.",
        "To build tools that notice changes. Some front-end libraries do this.",
        "For simple needs, a normal function or a class is easier to read.",
      ],
    },

    { heading: "Examples" },
    "This proxy logs every read, and refuses an age that is not a number.",
    {
      code: `const user = { name: "Sara", age: 20 };

const watched = new Proxy(user, {
  get(target, key) {
    console.log("reading", key);
    return Reflect.get(target, key);
  },
  set(target, key, value) {
    if (key === "age" && typeof value !== "number") {
      throw new TypeError("age must be a number");
    }
    return Reflect.set(target, key, value);
  },
});

console.log(watched.name);
watched.age = 21;
console.log(user.age);

try {
  watched.age = "old";
} catch (error) {
  console.log(error.message);
}`,
      output: "reading name\nSara\n21\nage must be a number",
    },
    "A `get` trap can give a default for a key that does not exist.",
    {
      code: `const counts = new Proxy({}, {
  get: (target, key) => (key in target ? target[key] : 0),
});

counts.apples++;
counts.apples++;

console.log(counts.apples);
console.log(counts.pears);`,
      output: "2\n0",
    },
    "A `has` trap changes how `in` works.",
    {
      code: `const range = new Proxy({}, {
  has: (target, key) => Number(key) >= 1 && Number(key) <= 10,
});

console.log(5 in range);
console.log(50 in range);`,
      output: "true\nfalse",
    },

    {
      compare: [
        { title: "Without a proxy", tone: "bad", lines: ["`user.age = \"old\"` works", "The bad value is saved", "The bug shows up later"] },
        { title: "With a proxy", tone: "good", lines: ["`user.age = \"old\"` throws", "The bad value is refused", "The bug shows up at once"] },
      ],
      caption: "A proxy can stop a bad value at the door",
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Forgetting to return `true` from `set`. In strict code, this throws an error.",
        "Changing the target directly and expecting the traps to run. Only the proxy runs traps.",
        "Reading `target[key]` inside a `get` trap in a way that calls the trap again. This can loop forever.",
        "Using a proxy where a plain object is enough. Proxies add work and can be hard to debug.",
      ],
    },
    { note: "A proxy does not copy the object. It stands in front of it, and the target keeps its own data." },
  ],
  code: `const user = { name: "Sara", age: 20 };

const watched = new Proxy(user, {
  get(target, key) {
    console.log("reading", key);
    return Reflect.get(target, key);
  },
  set(target, key, value) {
    if (key === "age" && typeof value !== "number") {
      throw new TypeError("age must be a number");
    }
    return Reflect.set(target, key, value);
  },
});

console.log(watched.name);
watched.age = 21;
console.log(user.age);

try {
  watched.age = "old";
} catch (error) {
  console.log(error.message);
}`,
  quiz: [
    ask("What is a trap?", ["A bug in a proxy", "A handler function for one kind of action", "A type of loop"], 1, "Traps such as `get` and `set` catch actions on the proxy."),
    ask("What does a proxy stand in front of?", ["The target object", "The browser", "A file"], 0, "The target keeps the real data."),
    ask("Which trap runs for `proxy.name = \"Sam\"`?", ["`get`", "`set`", "`has`"], 1, "`set` runs on every write."),
    ask("What is `Reflect` for?", ["Drawing mirrors", "Doing the normal action inside a trap", "Copying objects"], 1, "`Reflect.get` and `Reflect.set` do the default work."),
    ask("Which trap changes how `in` works?", ["`has`", "`get`", "`ownKeys`"], 0, "`\"x\" in proxy` calls `has`."),
  ],
};

export default lesson;
