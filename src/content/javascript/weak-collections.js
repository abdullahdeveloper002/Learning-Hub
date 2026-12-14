import { ask } from "@/content/ask";

const lesson = {
  id: "weak-collections",
  title: "Memory, WeakMap and WeakSet",
  minutes: 8,
  body: [
    { definition: "JavaScript frees memory by itself with a garbage collector: it removes objects that nothing can reach any more. A `WeakMap` and a `WeakSet` hold objects in a way that does not stop this." },
    "Every object you make uses memory. You never free it by hand. The garbage collector does it for you: it starts from the things your program still uses and keeps everything it can reach. The rest is removed.",
    "An object is reachable when some variable, property or array still points to it. Remove the last pointer, and the object can go.",

    {
      graph: {
        nodes: { root: [0, 0.5], user: [1, 0], list: [1, 1], profile: [2, 0], orphan: [2, 1] },
        edges: [["root", "user"], ["root", "list"], ["user", "profile"]],
        directed: true,
        mark: ["orphan"],
      },
      caption: "The collector walks from the root. `orphan` cannot be reached, so it is removed.",
    },

    { heading: "Strong and weak" },
    "A normal `Map` or array keeps a strong hold: while the collection lives, its objects live too. A `WeakMap` keeps a weak hold. It does not count as a pointer, so the object can be removed when nothing else points to it.",
    {
      compare: [
        { title: "Map: strong", lines: ["`map.set(obj, data)`", "Keeps `obj` alive", "Must clean up by hand"] },
        { title: "WeakMap: weak", lines: ["`weak.set(obj, data)`", "Does not keep `obj` alive", "Data goes with the object"] },
      ],
      caption: "A weak collection never blocks the garbage collector",
    },

    "Watch a `WeakMap` let go of an object.",
    {
      steps: {
        lanes: ["Variables", "Memory"],
        frames: [
          { lanes: [["user"], ["object"]], note: "The variable `user` points to an object in memory." },
          { lanes: [["user"], ["object", "weak entry"]], mark: ["weak entry"], note: "`weak.set(user, \"data\")` adds an entry. A `WeakMap` holds its key weakly, so the entry does not keep the object alive." },
          { lanes: [[], ["object", "weak entry"]], note: "`user = null`. Nothing points to the object any more, so the garbage collector is allowed to remove it." },
          { lanes: [[], []], note: "Some time later, the object is removed, and the `WeakMap` entry goes with it. You cannot see exactly when this happens." },
        ],
      },
    },
    { heading: "Syntax" },
    { syntax: "const weakMap = new WeakMap();\nweakMap.set(object, value);\nweakMap.get(object);\nweakMap.has(object);\nweakMap.delete(object);\n\nconst weakSet = new WeakSet();\nweakSet.add(object);" },
    {
      table: [
        ["Part", "What it means"],
        ["`WeakMap`", "Pairs where the key must be an object"],
        ["`WeakSet`", "A set that holds only objects"],
        ["`set`, `get`, `has`, `delete`", "Work like they do on a `Map`"],
        ["No `size`, no loop", "You cannot count or list items, because they can vanish at any time"],
      ],
    },

    { heading: "When to use them" },
    {
      list: [
        "To attach extra data to an object you do not own, without changing it.",
        "To keep private data for a class.",
        "To remember which objects you have already seen, such as when you copy a nested object.",
        "To cache a result for an object, so the cache does not leak memory.",
      ],
    },

    { heading: "Examples" },
    "A `WeakMap` can keep a private value. Nothing outside the code can read it from the object.",
    {
      code: `const secrets = new WeakMap();

class Account {
  constructor(pin) {
    secrets.set(this, pin);
  }
  check(pin) {
    return secrets.get(this) === pin;
  }
}

const account = new Account(1234);
console.log(account.check(1234));
console.log(account.check(1111));
console.log(account.pin);`,
      output: "true\nfalse\nundefined",
    },
    "A `WeakSet` remembers objects without keeping them alive. Only objects are allowed as keys.",
    {
      code: `const seen = new WeakSet();
const first = {};

seen.add(first);
console.log(seen.has(first));
console.log(seen.has({}));

try {
  new WeakMap().set("text", 1);
} catch (error) {
  console.log(error instanceof TypeError);
}`,
      output: "true\nfalse\ntrue",
    },
    "Here is how a normal reference keeps data alive. After `user = null`, the `Map` still holds the object.",
    {
      code: `let user = { name: "Sara" };
const map = new Map();
map.set(user, "extra data");

user = null;
console.log(map.size);`,
      output: "1",
    },

    { heading: "Memory leaks" },
    "A memory leak is memory that your program no longer needs, but still holds. The collector cannot remove it. Common causes:",
    {
      list: [
        "A list or `Map` that only grows and is never cleaned.",
        "A timer or event listener that is never stopped, and holds on to big objects.",
        "A global variable that keeps a reference to something large.",
        "A closure that keeps a big variable you no longer use.",
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Using a string or number as a `WeakMap` key. Only objects work.",
        "Trying to read `size` or loop over a `WeakMap`. Neither exists.",
        "Relying on the exact moment when the collector runs. You cannot know it.",
        "Forgetting `clearInterval` or `removeEventListener`.",
      ],
    },
    { note: "You do not free memory yourself. Your job is to stop pointing at things you no longer need." },
  ],
  code: `const secrets = new WeakMap();

class Account {
  constructor(pin) {
    secrets.set(this, pin);
  }
  check(pin) {
    return secrets.get(this) === pin;
  }
}

const account = new Account(1234);
console.log(account.check(1234));
console.log(account.check(1111));
console.log(account.pin);`,
  quiz: [
    ask("When can the garbage collector remove an object?", ["After one second", "When nothing can reach it", "When it is large"], 1, "It keeps everything that is reachable."),
    ask("What can be a `WeakMap` key?", ["Any string", "Only an object", "Only a number"], 1, "Keys must be objects."),
    ask("Why does `WeakMap` have no `size`?", ["Items can vanish at any time", "It is always empty", "It is too slow"], 0, "The collector can remove entries whenever it runs."),
    ask("What does a normal `Map` do with its keys?", ["Holds them strongly, so they stay alive", "Frees them at once", "Copies them"], 0, "The map is a pointer, so the object is still reachable."),
    ask("Which is a common cause of a memory leak?", ["A `const` variable", "A listener that is never removed", "A short function"], 1, "The listener keeps its objects reachable."),
  ],
};

export default lesson;
