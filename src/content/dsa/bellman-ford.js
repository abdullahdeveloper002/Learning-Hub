import { ask } from "@/content/ask";

const lesson = {
  id: "bellman-ford",
  title: "Bellman-Ford algorithm",
  minutes: 10,
  body: [
    { definition: "The Bellman-Ford algorithm finds the shortest distance from one start node to all the others, and it still works when some edges have a negative weight." },
    "Dijkstra's algorithm fails on negative edges, because it trusts that a finished node can never get shorter. A negative edge can break that. Bellman-Ford does not trust anything. It simply improves all the distances again and again.",
    "A negative weight is real. It can mean a refund, a discount, or a gain of energy. Bellman-Ford can also tell you when the numbers go wrong: a negative cycle.",

    {
      graph: {
        nodes: { A: [0, 1], B: [2, 0], C: [2, 2], D: [4, 1] },
        edges: [["B", "D", 3], ["C", "B", -2], ["A", "B", 4], ["A", "C", 5]],
        directed: true,
        mark: ["A"],
      },
      caption: "The edge from C to B is -2. The way A, C, B costs 3, which is less than the direct edge from A to B, 4.",
    },

    { heading: "How it works" },
    {
      list: [
        "Set the distance of the start to `0` and all others to `Infinity`.",
        "Go through every edge. If `dist[a] + weight` is smaller than `dist[b]`, update `dist[b]`. This is relaxing an edge.",
        "Repeat this pass `V - 1` times, where `V` is the number of nodes. A shortest path has at most `V - 1` edges, so that many passes are enough.",
        "Do one more pass. If any edge can still be relaxed, there is a negative cycle, and no shortest path exists.",
      ],
    },
    "The edges are checked in the order B-D, C-B, A-B, A-C. Here are the distances of A, B, C and D after each pass.",
    { cells: [0, 4, 5, "∞"], under: ["A", "B", "C", "D"], mark: [1, 2], caption: "After pass 1: A-B and A-C gave B = 4 and C = 5. B-D and C-B ran too early to help." },
    { cells: [0, 3, 5, 7], under: ["A", "B", "C", "D"], mark: [1, 3], caption: "After pass 2: C-B lowered B to 3, and D became 7 through the old B." },
    { cells: [0, 3, 5, 6], under: ["A", "B", "C", "D"], mark: [3], caption: "After pass 3: B-D now uses the new B, so D drops to 6. No more changes." },
    {
      compare: [
        { title: "Dijkstra", tone: "plain", lines: ["Needs weights of 0 or more", "Faster: `O((V + E) log V)`", "Finishes one node at a time"] },
        { title: "Bellman-Ford", tone: "plain", lines: ["Allows negative weights", "Slower: `O(V × E)`", "Can detect a negative cycle"] },
      ],
      caption: "Pick Dijkstra when weights are never negative. Pick Bellman-Ford when they can be.",
    },

    {
      steps: {
        frames: [
          { cells: ["A 0", "B ∞", "C ∞", "D ∞"], note: "Start: A is 0 and the rest are ∞. We check the edges in the order B-D, C-B, A-B, A-C, again and again." },
          { cells: ["A 0", "B 4", "C ∞", "D ∞"], mark: ["B 4"], note: "Pass 1, edge A-B (4): 0 + 4 = 4 is less than ∞, so B becomes 4." },
          { cells: ["A 0", "B 4", "C 5", "D ∞"], mark: ["C 5"], note: "Pass 1, edge A-C (5): 0 + 5 = 5 is less than ∞, so C becomes 5." },
          { cells: ["A 0", "B 4", "C 5", "D 7"], mark: ["D 7"], note: "Pass 2, edge B-D (3): 4 + 3 = 7 is less than ∞, so D becomes 7." },
          { cells: ["A 0", "B 3", "C 5", "D 7"], mark: ["B 3"], note: "Pass 2, edge C-B (-2): 5 + -2 = 3 is less than 4, so B becomes 3." },
          { cells: ["A 0", "B 3", "C 5", "D 6"], mark: ["D 6"], note: "Pass 3, edge B-D (3): 3 + 3 = 6 is less than 7, so D becomes 6." },
          { cells: ["A 0", "B 3", "C 5", "D 6"], done: ["A 0", "B 3", "C 5", "D 6"], note: "Pass 4 finds nothing to improve, so we are done. D is 6, found through C and B, with the negative edge." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: `for (let pass = 1; pass < nodes.length; pass++) {
  for (const [a, b, weight] of edges) {
    if (dist[a] + weight < dist[b]) dist[b] = dist[a] + weight;
  }
}

// one more pass: any improvement means a negative cycle
for (const [a, b, weight] of edges) {
  if (dist[a] + weight < dist[b]) console.log("negative cycle");
}` },
    {
      table: [
        ["Part", "What it means"],
        ["`edges`", "A list of `[from, to, weight]`"],
        ["`pass < nodes.length`", "Runs `V - 1` passes"],
        ["`dist[a] + weight < dist[b]`", "Relaxing: a shorter way to `b` through `a`"],
        ["The last loop", "Finds a negative cycle"],
      ],
    },

    { heading: "When to use Bellman-Ford" },
    {
      list: [
        "The graph has negative edge weights.",
        "You must detect a negative cycle, such as a currency exchange loop that creates free money.",
        "The graph is small, or simplicity matters more than speed.",
        "If every weight is zero or more, use Dijkstra's algorithm. It is faster.",
      ],
    },

    { heading: "Examples" },
    "The graph from the picture, with the edges in the order used above. The function returns `null` when it finds a negative cycle.",
    {
      code: `function bellmanFord(nodes, edges, start) {
  const dist = {};
  for (const name of nodes) dist[name] = Infinity;
  dist[start] = 0;

  for (let pass = 1; pass < nodes.length; pass++) {
    let changed = false;
    for (const [a, b, weight] of edges) {
      if (dist[a] + weight < dist[b]) {
        dist[b] = dist[a] + weight;
        changed = true;
      }
    }
    if (!changed) break;
  }

  for (const [a, b, weight] of edges) {
    if (dist[a] + weight < dist[b]) return null;
  }
  return dist;
}

const nodes = ["A", "B", "C", "D"];
const edges = [["B", "D", 3], ["C", "B", -2], ["A", "B", 4], ["A", "C", 5]];
console.log(bellmanFord(nodes, edges, "A"));`,
      output: `{"A":0,"B":3,"C":5,"D":6}`,
    },
    "A negative cycle is a loop whose total is below zero. Going around it again always makes the path shorter, so the answer never ends.",
    {
      code: `function bellmanFord(nodes, edges, start) {
  const dist = {};
  for (const name of nodes) dist[name] = Infinity;
  dist[start] = 0;

  for (let pass = 1; pass < nodes.length; pass++) {
    for (const [a, b, weight] of edges) {
      if (dist[a] + weight < dist[b]) dist[b] = dist[a] + weight;
    }
  }

  for (const [a, b, weight] of edges) {
    if (dist[a] + weight < dist[b]) return null;
  }
  return dist;
}

// A to B costs 1, B to C costs -3, C to A costs 1. The loop totals -1.
const edges = [["A", "B", 1], ["B", "C", -3], ["C", "A", 1]];
console.log(bellmanFord(["A", "B", "C"], edges, "A"));`,
      output: `null`,
    },

    { heading: "Time and space complexity" },
    "`V` is the number of nodes and `E` is the number of edges.",
    {
      table: [
        ["Case", "Time", "Extra space"],
        ["Worst case", "`O(V × E)`", "`O(V)`"],
        ["Stops early when a pass changes nothing", "Often much less", "`O(V)`"],
      ],
    },
    "There are `V - 1` passes, and each pass checks all `E` edges.",

    { heading: "Common mistakes" },
    {
      list: [
        "Using it on an undirected graph with a negative edge. An undirected negative edge is already a negative cycle.",
        "Doing fewer than `V - 1` passes, which can leave some distances too large.",
        "Forgetting the last check for a negative cycle.",
        "Adding to `Infinity`. In JavaScript `Infinity + weight` is still `Infinity`, which is safe here, but in other languages use a large number carefully.",
      ],
    },
    { note: "The main idea is: keep improving every distance until nothing gets better, and if it never stops, there is a negative loop." },
  ],
  code: `const nodes = ["A", "B", "C", "D"];
const edges = [
  ["B", "D", 3],
  ["C", "B", -2],
  ["A", "B", 4],
  ["A", "C", 5],
];

const dist = { A: 0, B: Infinity, C: Infinity, D: Infinity };

for (let pass = 1; pass < nodes.length; pass++) {
  for (const [a, b, weight] of edges) {
    if (dist[a] + weight < dist[b]) dist[b] = dist[a] + weight;
  }
  console.log("pass", pass, dist);
}`,
  quiz: [
    ask("What does Bellman-Ford handle that Dijkstra's algorithm cannot?", ["Negative edge weights", "Directed graphs", "Large graphs"], 0, "Dijkstra trusts that a finished node cannot get shorter."),
    ask("How many passes over all the edges does it make?", ["`V - 1`", "`E`", "`V²`"], 0, "A shortest path has at most `V - 1` edges."),
    ask("What does an improvement in the extra last pass show?", ["A negative cycle", "A shorter path was found", "The graph is empty"], 0, "Going around the cycle keeps lowering the distance."),
    ask("What is its time?", ["`O(V × E)`", "`O(V + E)`", "`O(log V)`"], 0, "`V - 1` passes over `E` edges."),
    ask("When should you prefer Dijkstra's algorithm?", ["When no weight is negative", "When there is a negative cycle", "When the graph has no edges"], 0, "It is faster when it is allowed."),
  ],
};

export default lesson;
