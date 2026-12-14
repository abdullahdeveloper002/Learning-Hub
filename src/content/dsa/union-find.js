import { ask } from "@/content/ask";

const lesson = {
  id: "union-find",
  title: "Union-Find",
  minutes: 10,
  body: [
    { definition: "Union-Find, also called a disjoint set, keeps items in groups and answers two questions quickly: which group is this item in, and can I join two groups?" },
    "Imagine friends joining clubs. You want to know whether two people are in the same club, and sometimes two clubs merge into one. A list of clubs would be slow to search. Union-Find is made for exactly this.",
    "Each group is a small tree. Every item points to a parent, and the item at the top points to itself. That top item is the root, and it is the name of the group. Two items are in the same group when they have the same root.",

    { cells: [0, 0, 0, 3, 3, 5], under: ["0", "1", "2", "3", "4", "5"], labels: { 0: "root", 3: "root", 5: "root" }, mark: [0, 3, 5], caption: "The `parent` array. Item 1 and item 2 point to 0, and item 4 points to 3. Items 0, 3 and 5 point to themselves, so they are roots." },
    { tree: [0, 1, 2], mark: ["0"], caption: "The group of 0, 1 and 2 as a tree. Ask for the root of any of them and you get 0." },

    { heading: "How it works" },
    {
      list: [
        "Start with every item alone. Each item is its own parent.",
        "`find(x)` follows the parents upwards until it reaches a root.",
        "`union(a, b)` finds the root of each item. If the roots differ, one root becomes the child of the other.",
        "Two tricks keep the trees short. Path compression points every item you walk past straight at the root. Union by size hangs the smaller tree under the bigger one.",
      ],
    },
    {
      flow: [["Long path", "4 → 3 → 2 → 1 → 0"], ["find(4)", "walks to root 0"], ["Compress", "4, 3, 2 and 1 now point to 0"], ["Next find", "one step"]],
      caption: "Path compression: the first search pays, and later searches are almost free.",
    },

    {
      steps: {
        frames: [
          { cells: ["0→0", "1→1", "2→2", "3→3", "4→4", "5→5"], note: "Six items. Each box means item→parent. Everyone is their own parent, so every item is alone." },
          { cells: ["0→0", "1→0", "2→2", "3→3", "4→4", "5→5"], mark: ["1→0"], note: "union(0, 1): the root of 1 is 1. Make 1 point to 0. They are in one group now." },
          { cells: ["0→0", "1→0", "2→0", "3→3", "4→4", "5→5"], mark: ["2→0"], note: "union(0, 2): the root of 2 is 2. Make 2 point to 0. They are in one group now." },
          { cells: ["0→0", "1→0", "2→0", "3→3", "4→3", "5→5"], mark: ["4→3"], note: "union(3, 4): the root of 4 is 4. Make 4 point to 3. They are in one group now." },
        ],
      },
    },

    "Now path compression. A long chain is made flat by one find.",
    {
      steps: {
        frames: [
          { cells: ["0→0", "1→0", "2→1", "3→2", "4→3"], mark: ["4→3"], note: "A long chain. 4 points to 3, 3 to 2, 2 to 1, and 1 to the root 0." },
          { cells: ["0→0", "1→0", "2→1", "3→2", "4→3"], mark: ["4→3", "3→2", "2→1", "1→0", "0→0"], note: "find(4) walks all the way up: 4, 3, 2, 1, 0. The root is 0. This is slow." },
          { cells: ["0→0", "1→0", "2→1", "3→2", "4→0"], mark: ["4→0"], note: "Path compression: point 4 straight at the root, 0." },
          { cells: ["0→0", "1→0", "2→1", "3→0", "4→0"], mark: ["3→0"], note: "Path compression: point 3 straight at the root, 0." },
          { cells: ["0→0", "1→0", "2→0", "3→0", "4→0"], mark: ["2→0"], note: "Path compression: point 2 straight at the root, 0." },
          { cells: ["0→0", "1→0", "2→0", "3→0", "4→0"], done: ["0→0", "1→0", "2→0", "3→0", "4→0"], note: "Now every item points to 0. The next find(4) takes one step." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: `const parent = Array.from({ length: n }, (_, i) => i);

function find(x) {
  if (parent[x] !== x) parent[x] = find(parent[x]);
  return parent[x];
}

function union(a, b) {
  const rootA = find(a);
  const rootB = find(b);
  if (rootA !== rootB) parent[rootB] = rootA;
}` },
    {
      table: [
        ["Part", "What it means"],
        ["`parent[i]`", "The parent of item `i`. A root is its own parent"],
        ["`find(x)`", "Returns the root of the group that `x` is in"],
        ["`parent[x] = find(parent[x])`", "Path compression. It saves the root as the new parent on the way back"],
        ["`union(a, b)`", "Joins the two groups, unless they are already one group"],
      ],
    },

    { heading: "When to use Union-Find" },
    {
      list: [
        "Asking again and again whether two items are connected, while new connections keep arriving.",
        "Counting groups, such as islands, friend circles or networks.",
        "Finding a cycle in an undirected graph. If an edge joins two items that already share a root, it makes a cycle.",
        "Kruskal's minimum spanning tree algorithm.",
      ],
    },

    { heading: "Examples" },
    "This version also keeps the size of each group, so the smaller group always goes under the bigger one.",
    {
      code: `class UnionFind {
  constructor(n) {
    this.parent = Array.from({ length: n }, (_, i) => i);
    this.size = new Array(n).fill(1);
    this.groups = n;
  }

  find(x) {
    if (this.parent[x] !== x) this.parent[x] = this.find(this.parent[x]);
    return this.parent[x];
  }

  union(a, b) {
    let rootA = this.find(a);
    let rootB = this.find(b);
    if (rootA === rootB) return false;
    if (this.size[rootA] < this.size[rootB]) [rootA, rootB] = [rootB, rootA];
    this.parent[rootB] = rootA;
    this.size[rootA] += this.size[rootB];
    this.groups--;
    return true;
  }
}

const uf = new UnionFind(6);
uf.union(0, 1);
uf.union(1, 2);
uf.union(3, 4);

console.log(uf.find(2) === uf.find(0));
console.log(uf.find(0) === uf.find(3));
console.log(uf.parent);
console.log("groups:", uf.groups);`,
      output: `true
false
[0,0,0,3,3,5]
groups: 3`,
    },
    "`union` returns `false` when the two items were already together. That makes cycle detection easy: an edge that returns `false` closes a loop.",
    {
      code: `function hasCycle(n, edges) {
  const parent = Array.from({ length: n }, (_, i) => i);
  const find = (x) => (parent[x] === x ? x : (parent[x] = find(parent[x])));

  for (const [a, b] of edges) {
    const rootA = find(a);
    const rootB = find(b);
    if (rootA === rootB) return true;
    parent[rootB] = rootA;
  }
  return false;
}

console.log(hasCycle(4, [[0, 1], [1, 2], [2, 3]]));
console.log(hasCycle(4, [[0, 1], [1, 2], [2, 0]]));`,
      output: `false
true`,
    },

    { heading: "Time and space complexity" },
    {
      table: [
        ["Version", "`find` and `union`"],
        ["No tricks, a long chain", "`O(n)`"],
        ["Path compression only", "`O(log n)` on average"],
        ["Path compression and union by size", "Almost `O(1)`. Exactly `O(α(n))`, where `α` grows so slowly that it is below 5 for any input you will ever meet"],
      ],
    },
    "The structure needs `O(n)` space for the `parent` array, and one more array for the sizes.",

    { heading: "Common mistakes" },
    {
      list: [
        "Joining the two items instead of their roots. Always call `find` first.",
        "Forgetting to compress the path, which can leave a very long chain.",
        "Using Union-Find when groups must be split again. It can join groups but cannot cut them.",
        "Comparing `parent[a]` with `parent[b]` rather than `find(a)` with `find(b)`. The parent is not always the root.",
      ],
    },
    { note: "Union-Find is a tiny structure with a big job: it answers 'are these two connected?' in almost no time." },
  ],
  code: `const parent = Array.from({ length: 6 }, (_, i) => i);

function find(x) {
  if (parent[x] !== x) parent[x] = find(parent[x]);
  return parent[x];
}

function union(a, b) {
  const rootA = find(a);
  const rootB = find(b);
  if (rootA !== rootB) parent[rootB] = rootA;
}

union(0, 1);
union(1, 2);
union(3, 4);

console.log("same group 0 and 2:", find(0) === find(2));
console.log("same group 0 and 4:", find(0) === find(4));
console.log(parent);`,
  quiz: [
    ask("How do you know an item is a root?", ["Its parent is itself", "It has the largest number", "It has no children"], 0, "A root points to itself, so `parent[x] === x`."),
    ask("Two items are in the same group when...", ["They are next to each other", "They have the same root", "They have the same parent"], 1, "The root is the name of the group."),
    ask("What does path compression do?", ["Makes every item on the path point straight at the root", "Deletes the group", "Sorts the items"], 0, "The next `find` on those items takes one step."),
    ask("An edge joins two items that already have the same root. What does that mean?", ["The graph has a cycle", "The edge is the cheapest", "The groups must be split"], 0, "They were already connected, so this edge closes a loop."),
    ask("Which is NOT something Union-Find does well?", ["Join two groups", "Split a group in two", "Check whether two items are together"], 1, "It can only merge groups."),
  ],
};

export default lesson;
