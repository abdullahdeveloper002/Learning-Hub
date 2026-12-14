import { ask } from "@/content/ask";

const lesson = {
  id: "minimum-spanning-tree",
  title: "Minimum spanning tree",
  minutes: 11,
  body: [
    { definition: "A minimum spanning tree (MST) of a connected, weighted, undirected graph is a set of edges that joins every node, has no cycle, and has the smallest possible total weight." },
    "Imagine joining four villages with roads. You want every village to be reachable, but you want to build as little road as possible. Extra roads that make a loop are a waste.",
    "A graph with `V` nodes needs exactly `V - 1` edges to stay connected without a loop. The MST picks the cheapest such set. Two classic algorithms find it: Kruskal's and Prim's.",

    {
      graph: {
        nodes: { A: [0, 1], B: [2, 0], C: [2, 2], D: [4, 1] },
        edges: [["A", "B", 4], ["A", "C", 2], ["B", "C", 1], ["B", "D", 5], ["C", "D", 8]],
        mark: ["A", "B", "C", "D"],
      },
      caption: "Four nodes and five roads. The cheapest way to join them all costs 8.",
    },

    { heading: "How it works" },
    "Kruskal's algorithm works with edges. It is greedy: always take the cheapest edge that does not make a loop.",
    {
      list: [
        "Sort all edges from the lightest to the heaviest.",
        "Go through them one by one.",
        "Use Union-Find to check whether the edge joins two different groups.",
        "If it does, keep it and join the groups. If not, skip it, because it would make a cycle.",
        "Stop when you have `V - 1` edges.",
      ],
    },
    { cells: ["B-C 1", "A-C 2", "A-B 4", "B-D 5", "C-D 8"], mark: [0, 1, 3], under: ["take", "take", "skip", "take", "skip"], caption: "Edges sorted by weight. A-B is skipped because A and B are already joined through C. C-D is skipped because D is already joined." },
    "Prim's algorithm works with nodes. It grows one tree from a starting node. At each step it adds the cheapest edge that leaves the tree and reaches a new node.",
    {
      flow: [["Start at A", "tree = A"], ["Cheapest edge out", "A-C, weight 2"], ["Next cheapest", "C-B, weight 1"], ["Next cheapest", "B-D, weight 5"]],
      caption: "Prim's algorithm on the same graph: the tree grows by one node each step. The total is 2 + 1 + 5 = 8.",
    },

    {
      steps: {
        lanes: ["Edges to look at", "Taken", "Skipped"],
        frames: [
          { lanes: [["B-C 1", "A-C 2", "A-B 4", "B-D 5", "C-D 8"], [], []], note: "The edges are sorted from the lightest to the heaviest. Each box is an edge and its weight." },
          { lanes: [["A-C 2", "A-B 4", "B-D 5", "C-D 8"], ["B-C 1"], []], mark: ["B-C 1"], note: "B-C joins two different groups, so keep it." },
          { lanes: [["A-B 4", "B-D 5", "C-D 8"], ["B-C 1", "A-C 2"], []], mark: ["A-C 2"], note: "A-C joins two different groups, so keep it." },
          { lanes: [["B-D 5", "C-D 8"], ["B-C 1", "A-C 2"], ["A-B 4"]], mark: ["A-B 4"], note: "A and B are already joined, so A-B would make a loop. Skip it." },
          { lanes: [["C-D 8"], ["B-C 1", "A-C 2", "B-D 5"], ["A-B 4"]], mark: ["B-D 5"], note: "B-D joins two different groups, so keep it." },
          { lanes: [["C-D 8"], ["B-C 1", "A-C 2", "B-D 5"], ["A-B 4"]], done: ["B-C 1", "A-C 2", "B-D 5"], note: "4 nodes need 3 edges, and we have 3. Stop. The total is 1 + 2 + 5 = 8." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: `// Kruskal: edges are [a, b, weight]
edges.sort((x, y) => x[2] - y[2]);

for (const [a, b, weight] of edges) {
  if (find(a) !== find(b)) {
    union(a, b);
    chosen.push([a, b, weight]);
  }
}` },
    {
      table: [
        ["Part", "What it means"],
        ["`edges.sort(...)`", "Lightest edge first"],
        ["`find(a) !== find(b)`", "The two ends are in different groups, so no cycle appears"],
        ["`union(a, b)`", "Joins the two groups"],
        ["`chosen`", "The edges of the minimum spanning tree"],
      ],
    },

    { heading: "When to use a minimum spanning tree" },
    {
      list: [
        "Laying cable, pipes or roads to join places for the lowest cost.",
        "Building a network where every device must be reachable.",
        "Grouping similar items, by cutting the heaviest edges of the tree.",
        "Use Kruskal when the edges are few or already in a list. Use Prim when the graph has many edges.",
      ],
    },

    { heading: "Examples" },
    "Kruskal's algorithm with a small Union-Find. The nodes are numbered: A is `0`, B is `1`, C is `2` and D is `3`.",
    {
      code: `function kruskal(n, edges) {
  const parent = Array.from({ length: n }, (_, i) => i);
  const find = (x) => (parent[x] === x ? x : (parent[x] = find(parent[x])));

  const chosen = [];
  let total = 0;
  const sorted = [...edges].sort((x, y) => x[2] - y[2]);

  for (const [a, b, weight] of sorted) {
    const rootA = find(a);
    const rootB = find(b);
    if (rootA !== rootB) {
      parent[rootA] = rootB;
      chosen.push([a, b, weight]);
      total += weight;
    }
  }
  return { chosen, total };
}

const edges = [[0, 1, 4], [0, 2, 2], [1, 2, 1], [1, 3, 5], [2, 3, 8]];
console.log(kruskal(4, edges));`,
      output: `{"chosen":[[1,2,1],[0,2,2],[1,3,5]],"total":8}`,
    },
    "Prim's algorithm on an adjacency list. Each round it scans the edges leaving the tree and takes the cheapest one.",
    {
      code: `function prim(graph, start) {
  const inTree = new Set([start]);
  const chosen = [];
  let total = 0;

  while (inTree.size < Object.keys(graph).length) {
    let best = null;
    for (const a of inTree) {
      for (const [b, weight] of graph[a]) {
        if (!inTree.has(b) && (best === null || weight < best[2])) best = [a, b, weight];
      }
    }
    if (best === null) break; // the graph is not connected
    inTree.add(best[1]);
    chosen.push(best);
    total += best[2];
  }
  return { chosen, total };
}

const graph = {
  A: [["B", 4], ["C", 2]],
  B: [["A", 4], ["C", 1], ["D", 5]],
  C: [["A", 2], ["B", 1], ["D", 8]],
  D: [["B", 5], ["C", 8]],
};
console.log(prim(graph, "A"));`,
      output: `{"chosen":[["A","C",2],["C","B",1],["B","D",5]],"total":8}`,
    },
    "Both give the same total. When two edges have the same weight, the trees can differ, but the total never does.",

    { heading: "Time and space complexity" },
    "`V` is the number of nodes and `E` is the number of edges.",
    {
      table: [
        ["Algorithm", "Time", "Extra space"],
        ["Kruskal (sort and Union-Find)", "`O(E log E)`", "`O(V)`"],
        ["Prim, scanning edges as above", "`O(V × E)`", "`O(V)`"],
        ["Prim with a min-heap", "`O(E log V)`", "`O(V + E)`"],
      ],
    },
    "The sort is the main cost in Kruskal's algorithm. The heap version of Prim is the usual choice for big graphs.",

    { heading: "Common mistakes" },
    {
      list: [
        "Using an MST on a directed graph. It is meant for undirected graphs.",
        "Confusing an MST with a shortest path. The MST has the smallest total, but a path inside it may not be the shortest between two nodes.",
        "Skipping the cycle check in Kruskal's algorithm.",
        "Forgetting that a graph that is not connected has no spanning tree, only a forest.",
      ],
    },
    { note: "The main idea is: always add the cheapest edge that brings something new, and never close a loop." },
  ],
  code: `const edges = [
  ["A", "B", 4],
  ["A", "C", 2],
  ["B", "C", 1],
  ["B", "D", 5],
  ["C", "D", 8],
];

const parent = { A: "A", B: "B", C: "C", D: "D" };
const find = (x) => (parent[x] === x ? x : (parent[x] = find(parent[x])));

let total = 0;
for (const [a, b, weight] of [...edges].sort((x, y) => x[2] - y[2])) {
  if (find(a) !== find(b)) {
    parent[find(a)] = find(b);
    total += weight;
    console.log("take", a + "-" + b, weight);
  } else {
    console.log("skip", a + "-" + b, "(makes a loop)");
  }
}
console.log("total", total);`,
  quiz: [
    ask("How many edges does a minimum spanning tree of 6 nodes have?", ["5", "6", "7"], 0, "A tree with `V` nodes has `V - 1` edges."),
    ask("What does Kruskal's algorithm do with an edge that would make a cycle?", ["Skips it", "Keeps it", "Removes the lightest edge"], 0, "A cycle means the ends are already joined."),
    ask("How does Kruskal's algorithm check for a cycle quickly?", ["With Union-Find", "With binary search", "With a stack"], 0, "Two ends with the same root are already connected."),
    ask("How does Prim's algorithm grow?", ["It adds the cheapest edge that reaches a new node", "It sorts every edge first", "It starts from every node at once"], 0, "One tree grows from the start node."),
    ask("Two different MSTs of the same graph can have...", ["Different total weights", "Different edges but the same total", "Different numbers of edges"], 1, "The total is always the minimum."),
  ],
};

export default lesson;
