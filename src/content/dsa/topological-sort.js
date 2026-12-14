import { ask } from "@/content/ask";

const lesson = {
  id: "topological-sort",
  title: "Topological sort",
  minutes: 10,
  body: [
    { definition: "A topological sort puts the nodes of a directed graph with no cycles in a line, so that every edge points forward. A node always comes after the nodes it depends on." },
    "Think of getting dressed. Socks come before shoes, and trousers come before a belt. Many orders work, but some orders are wrong. A topological sort gives you one correct order.",
    "It only works on a directed acyclic graph, or DAG: a graph with arrows and no loop. If A needs B and B needs A, no order can exist.",

    {
      graph: {
        nodes: { A: [0, 1], B: [2, 0], C: [2, 2], D: [4, 1], E: [6, 1] },
        edges: [["A", "B"], ["A", "C"], ["B", "D"], ["C", "D"], ["D", "E"]],
        directed: true,
        mark: ["A"],
      },
      caption: "A must come before B and C. B and C must both come before D. One good order is A, B, C, D, E.",
    },

    { heading: "How it works" },
    "There are two common ways. The first is Kahn's algorithm. It uses the in-degree of a node, which is the number of arrows that point into it.",
    {
      list: [
        "Count the in-degree of every node.",
        "Put every node with in-degree `0` in a queue. Nothing blocks them.",
        "Take a node from the queue and add it to the answer.",
        "For each of its neighbours, lower the in-degree by one. A neighbour that reaches `0` joins the queue.",
        "Repeat. If the answer has fewer nodes than the graph, there is a cycle.",
      ],
    },
    { cells: [0, 1, 1, 2, 1], under: ["A", "B", "C", "D", "E"], labels: { 0: "start" }, mark: [0], caption: "The in-degrees at the start. Only A has none, so A goes first." },
    "The second way uses depth-first search. Visit every node. When all of a node's neighbours are finished, add the node to a list. At the end, reverse the list.",

    {
      steps: {
        lanes: ["Queue", "Answer"],
        frames: [
          { lanes: [["A"], []], mark: ["A"], note: "Only A has in-degree 0 (no arrows point into it), so only A is in the queue." },
          { lanes: [["B", "C"], ["A"]], mark: ["A"], note: "Take A from the queue and add it to the answer. B and C now have in-degree 0, so they join the queue." },
          { lanes: [["C"], ["A", "B"]], mark: ["B"], note: "Take B from the queue and add it to the answer. Its neighbour still waits for another arrow." },
          { lanes: [["D"], ["A", "B", "C"]], mark: ["C"], note: "Take C from the queue and add it to the answer. D now has in-degree 0, so it joins the queue." },
          { lanes: [["E"], ["A", "B", "C", "D"]], mark: ["D"], note: "Take D from the queue and add it to the answer. E now has in-degree 0, so it joins the queue." },
          { lanes: [[], ["A", "B", "C", "D", "E"]], mark: ["E"], note: "Take E from the queue and add it to the answer. It has no neighbours." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: `const indegree = {};
for (const name in graph) indegree[name] = 0;
for (const name in graph) {
  for (const next of graph[name]) indegree[next]++;
}

const queue = Object.keys(graph).filter((name) => indegree[name] === 0);
const order = [];

while (queue.length) {
  const name = queue.shift();
  order.push(name);
  for (const next of graph[name]) {
    indegree[next]--;
    if (indegree[next] === 0) queue.push(next);
  }
}` },
    {
      table: [
        ["Part", "What it means"],
        ["`graph`", "An adjacency list. Each name lists the nodes it points to"],
        ["`indegree`", "How many arrows still point into each node"],
        ["`queue`", "Nodes that are free to go next"],
        ["`order`", "The answer, built one node at a time"],
      ],
    },

    { heading: "When to use a topological sort" },
    {
      list: [
        "Ordering tasks that depend on each other, such as a build or a course plan.",
        "Deciding in which order to load modules.",
        "Checking that a set of dependencies has no loop.",
        "Finding the longest or shortest path in a DAG, step by step in the sorted order.",
      ],
    },

    { heading: "Examples" },
    "Kahn's algorithm returns `null` when there is a cycle, because some nodes never reach in-degree `0`.",
    {
      code: `function topoSort(graph) {
  const indegree = {};
  for (const name in graph) indegree[name] = 0;
  for (const name in graph) {
    for (const next of graph[name]) indegree[next]++;
  }

  const queue = Object.keys(graph).filter((name) => indegree[name] === 0);
  const order = [];

  while (queue.length) {
    const name = queue.shift();
    order.push(name);
    for (const next of graph[name]) {
      indegree[next]--;
      if (indegree[next] === 0) queue.push(next);
    }
  }
  return order.length === Object.keys(graph).length ? order : null;
}

const tasks = { A: ["B", "C"], B: ["D"], C: ["D"], D: ["E"], E: [] };
console.log(topoSort(tasks));

const loop = { A: ["B"], B: ["A"] };
console.log(topoSort(loop));`,
      output: `["A","B","C","D","E"]
null`,
    },
    "The depth-first version adds each node after its neighbours, so the list comes out backwards.",
    {
      code: `function topoSortDfs(graph) {
  const seen = new Set();
  const order = [];

  function visit(name) {
    if (seen.has(name)) return;
    seen.add(name);
    for (const next of graph[name]) visit(next);
    order.push(name);
  }

  for (const name in graph) visit(name);
  return order.reverse();
}

const tasks = { A: ["B", "C"], B: ["D"], C: ["D"], D: ["E"], E: [] };
console.log(topoSortDfs(tasks));`,
      output: `["A","C","B","D","E"]`,
    },
    "The two answers differ, and both are correct. A graph can have many valid orders. The depth-first code above does not detect a cycle by itself. It needs a third state, 'visiting', for that.",

    { heading: "Time and space complexity" },
    "`V` is the number of nodes and `E` is the number of edges.",
    {
      table: [
        ["Method", "Time", "Extra space"],
        ["Kahn's algorithm", "`O(V + E)`", "`O(V)`"],
        ["Depth-first search", "`O(V + E)`", "`O(V)`, including the recursion"],
      ],
    },
    "Every node and every edge is handled once. In the code above, `queue.shift()` can be slow on a very long queue. For huge graphs, keep an index instead.",

    { heading: "Common mistakes" },
    {
      list: [
        "Running it on a graph with a cycle and trusting the result. Check that the answer has every node.",
        "Counting arrows in the wrong direction. In-degree counts arrows coming in.",
        "Forgetting nodes that have no arrows at all. They must have a key in the graph, even with an empty list.",
        "Believing the order is unique. Several answers can be right.",
      ],
    },
    { note: "The main idea is: do first whatever has nothing left to wait for." },
  ],
  code: `const tasks = {
  A: ["B", "C"],
  B: ["D"],
  C: ["D"],
  D: ["E"],
  E: [],
};

const indegree = { A: 0, B: 0, C: 0, D: 0, E: 0 };
for (const name in tasks) {
  for (const next of tasks[name]) indegree[next]++;
}
console.log("in-degrees", indegree);

const queue = ["A"];
const order = [];
while (queue.length) {
  const name = queue.shift();
  order.push(name);
  for (const next of tasks[name]) {
    indegree[next]--;
    if (indegree[next] === 0) queue.push(next);
  }
}
console.log("order", order);`,
  quiz: [
    ask("Which graphs can be sorted topologically?", ["Directed graphs with no cycle", "Any undirected graph", "Only trees with two children"], 0, "A cycle means two nodes wait for each other."),
    ask("What is the in-degree of a node?", ["The number of arrows pointing into it", "The number of arrows leaving it", "Its distance from the start"], 0, "A node with in-degree `0` has nothing to wait for."),
    ask("In Kahn's algorithm, which nodes start in the queue?", ["Those with in-degree `0`", "Those with the most neighbours", "All nodes"], 0, "They have no unfinished dependencies."),
    ask("Kahn's algorithm ends with fewer nodes in `order` than in the graph. What does that mean?", ["There is a cycle", "The graph is empty", "The queue was too short"], 0, "The nodes in a cycle never reach in-degree `0`."),
    ask("What is the time of a topological sort?", ["`O(V + E)`", "`O(V²)` always", "`O(log V)`"], 0, "Each node and edge is processed once."),
  ],
};

export default lesson;
