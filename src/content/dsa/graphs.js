import { ask } from "@/content/ask";

const lesson = {
  id: "graphs",
  title: "Graphs",
  minutes: 8,
  body: [
    { definition: "A graph is a set of nodes (also called vertices) and edges, where each edge connects two nodes." },
    "Maps, friends and web links are all graphs.",
    "A common way to store a graph is an adjacency list: for each node, the list of its neighbours.",
    "In an undirected graph an edge works both ways, like a friendship. In a directed graph it points one way, like following someone. In a weighted graph each edge has a number, such as a distance.",

    {
      graph: {
        nodes: { A: [1, 0], B: [0, 1], C: [2, 1], D: [0, 2] },
        edges: [["A", "B"], ["A", "C"], ["B", "D"]],
      },
      caption: "Four nodes and three edges. The neighbours of A are B and C.",
    },

    { heading: "How to build an adjacency list" },
    {
      list: [
        "Make an empty object or `Map`.",
        "Give every node an empty list, including nodes with no edges.",
        "For each edge from `a` to `b`, add `b` to the list of `a`.",
        "If the graph is undirected, also add `a` to the list of `b`.",
        "To explore, read a node's list to find where you can go next.",
      ],
    },

    { heading: "Syntax" },
    { syntax: `// Adjacency list
const graph = { A: ["B", "C"], B: ["A"], C: ["A"] };

// Weighted edges: store the weight with each neighbour
const roads = { A: [{ to: "B", km: 5 }] };

// Adjacency matrix: 1 means there is an edge
const matrix = [
  [0, 1],
  [1, 0],
];` },
    {
      table: [
        ["Part", "What it means"],
        ["A key such as `A`", "A node"],
        ["Its list", "The neighbours you can reach directly"],
        ["`matrix[i][j]`", "Whether there is an edge from node `i` to node `j`"],
      ],
    },

    { heading: "When to use a graph" },
    {
      list: [
        "Things are connected in any pattern, not only in a line or a tree.",
        "Finding routes between places.",
        "Social networks, web links and tasks that depend on other tasks.",
      ],
    },

    { heading: "Examples" },
    "In a directed graph, a link from one node does not mean a link back.",
    {
      code: `const follows = { ana: ["ben"], ben: ["ana", "cai"], cai: [] };

console.log(follows.ben);
console.log(follows.cai.includes("ben"));`,
      output: `["ana","cai"]
false`,
    },
    "A list of edges can be turned into an adjacency list.",
    {
      code: `const edges = [[1, 2], [1, 3], [3, 4]];
const graph = new Map();

for (const [a, b] of edges) {
  if (!graph.has(a)) graph.set(a, []);
  if (!graph.has(b)) graph.set(b, []);
  graph.get(a).push(b);
  graph.get(b).push(a);
}

console.log(graph);`,
      output: `{"1":[2,3],"2":[1],"3":[1,4],"4":[3]}`,
    },
    "A matrix uses one cell for every possible pair of nodes.",
    {
      code: `const size = 3;
const matrix = Array.from({ length: size }, () => new Array(size).fill(0));

for (const [a, b] of [[0, 1], [1, 2]]) {
  matrix[a][b] = 1;
  matrix[b][a] = 1;
}

console.log(matrix);`,
      output: "[[0,1,0],[1,0,1],[0,1,0]]",
    },

    { heading: "Time and space complexity" },
    "`V` is the number of nodes and `E` is the number of edges.",
    {
      table: [
        ["Operation", "Adjacency list", "Adjacency matrix"],
        ["Space used", "`O(V + E)`", "`O(V²)`"],
        ["Add an edge", "`O(1)` on average", "`O(1)`"],
        ["Is there an edge from a to b?", "Up to the number of neighbours of a", "`O(1)`"],
        ["List the neighbours of a node", "One step per neighbour", "`O(V)`"],
        ["Visit the whole graph", "`O(V + E)`", "`O(V²)`"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Adding only one direction in an undirected graph.",
        "Reading the neighbours of a node that has no list, which gives `undefined`.",
        "Leaving out nodes that have no edges.",
        "Walking a graph without remembering visited nodes, so a cycle makes the code loop forever.",
      ],
    },
    { note: "Most graphs have far fewer edges than possible pairs, so an adjacency list is usually the better choice." },
  ],
  code: `const graph = {};

function connect(a, b) {
  (graph[a] ??= []).push(b);
  (graph[b] ??= []).push(a);
}

connect("A", "B");
connect("A", "C");
connect("B", "D");

console.log(graph);
console.log("neighbours of A:", graph.A);`,
  quiz: [
    ask("What does an adjacency list store?", ["Each node's neighbours", "Only the node count"], 0, "It is compact when there are few edges."),
    ask("In a two-way graph, adding A-B updates...", ["only A", "both A and B"], 1, "The line goes both ways."),
    ask("In a directed graph, what does an edge from A to B mean?", ["You can go from A to B, but not always from B to A", "You can always go both ways", "A and B are the same node"], 0, "The edge has a direction."),
    ask("Which way of storing a graph always uses `O(V²)` memory?", ["Adjacency list", "A list of edges", "Adjacency matrix"], 2, "It has one cell for every pair of nodes."),
  ],
};

export default lesson;
