import { ask } from "@/content/ask";

const lesson = {
  id: "bfs",
  title: "Breadth-first search",
  minutes: 8,
  body: [
    { definition: "Breadth-first search (BFS) visits the nodes of a graph in order of their distance from the start, measured in edges." },
    "BFS visits a graph level by level: first all neighbours, then their neighbours. It uses a queue.",
    "In a graph without weights, it finds the shortest path, meaning the path with the fewest edges.",

    {
      graph: {
        nodes: { A: [0, 1], B: [1, 0], C: [1, 2], D: [2, 1], E: [3, 1] },
        edges: [["A", "B"], ["A", "C"], ["B", "D"], ["C", "D"], ["D", "E"]],
        directed: true,
        mark: ["A"],
      },
      caption: "Starting at A, BFS visits A, then B and C, then D, then E.",
    },

    { heading: "How it works" },
    {
      list: [
        "Put the start node in a queue and mark it as seen.",
        "Take the node at the front of the queue.",
        "Look at each of its neighbours.",
        "If a neighbour has not been seen, mark it and add it to the back of the queue.",
        "Repeat until the queue is empty.",
      ],
    },

    {
      steps: {
        lanes: ["Queue", "Visited, in order"],
        frames: [
          { lanes: [["A"], []], note: "Put the start node A in the queue and mark it as seen." },
          { lanes: [["B", "C"], ["A"]], mark: ["A"], note: "Take A from the front of the queue and visit it. Add B and C to the back." },
          { lanes: [["C", "D"], ["A", "B"]], mark: ["B"], note: "Take B from the front of the queue and visit it. Add D to the back." },
          { lanes: [["D"], ["A", "B", "C"]], mark: ["C"], note: "Take C from the front of the queue and visit it. D is already in the queue, so skip it." },
          { lanes: [["E"], ["A", "B", "C", "D"]], mark: ["D"], note: "Take D from the front of the queue and visit it. Add E to the back." },
          { lanes: [[], ["A", "B", "C", "D", "E"]], mark: ["E"], note: "Take E from the front of the queue and visit it. It has no neighbours to add. The queue is empty, so the search is done." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: `const queue = [start];
const seen = new Set([start]);

for (let head = 0; head < queue.length; head++) {
  const node = queue[head];
  for (const next of graph[node]) {
    if (!seen.has(next)) {
      seen.add(next);
      queue.push(next);
    }
  }
}` },
    {
      table: [
        ["Part", "What it means"],
        ["`queue`", "Nodes waiting to be explored, oldest first"],
        ["`seen`", "Nodes already added, so none is added twice"],
        ["`head`", "Position of the next node, used instead of `shift`"],
        ["`graph[node]`", "The neighbours of the node"],
      ],
    },

    { heading: "When to use BFS" },
    {
      list: [
        "To find the fewest steps between two points.",
        "To solve grid and puzzle problems where every move costs the same.",
        "To find everything within a certain distance, such as friends of friends.",
        "To visit a tree level by level.",
      ],
    },

    { heading: "Examples" },
    "Each new node is one step further than the node that found it.",
    {
      code: `const graph = { A: ["B", "C"], B: ["D"], C: ["D"], D: ["E"], E: [] };
const distance = { A: 0 };
const queue = ["A"];

for (let head = 0; head < queue.length; head++) {
  const node = queue[head];
  for (const next of graph[node]) {
    if (!(next in distance)) {
      distance[next] = distance[node] + 1;
      queue.push(next);
    }
  }
}

console.log(distance);`,
      output: `{"A":0,"B":1,"C":1,"D":2,"E":3}`,
    },
    "To get the path itself, remember which node found each node, then walk backwards.",
    {
      code: `const graph = { A: ["B", "C"], B: ["D"], C: ["D"], D: ["E"], E: [] };
const from = new Map([["A", null]]);
const queue = ["A"];

for (let head = 0; head < queue.length; head++) {
  for (const next of graph[queue[head]]) {
    if (!from.has(next)) {
      from.set(next, queue[head]);
      queue.push(next);
    }
  }
}

const path = [];
for (let node = "E"; node !== null; node = from.get(node)) path.unshift(node);
console.log(path);`,
      output: `["A","B","D","E"]`,
    },
    "In a grid, the neighbours of a cell are the cells up, down, left and right. `#` is a wall.",
    {
      code: `const grid = ["S..", "##.", "E.."];
const queue = [[0, 0, 0]]; // row, column, steps
const seen = new Set(["0,0"]);

for (let head = 0; head < queue.length; head++) {
  const [r, c, steps] = queue[head];
  if (grid[r][c] === "E") console.log("steps:", steps);

  for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    const row = r + dr;
    const col = c + dc;
    const cell = grid[row]?.[col];
    const key = row + "," + col;
    if (cell && cell !== "#" && !seen.has(key)) {
      seen.add(key);
      queue.push([row, col, steps + 1]);
    }
  }
}`,
      output: "steps: 6",
    },

    { heading: "Time and space complexity" },
    "`V` is the number of nodes and `E` is the number of edges. These costs assume that taking from the queue is `O(1)`.",
    {
      table: [
        ["Where", "Time", "Extra space"],
        ["Graph as an adjacency list", "`O(V + E)`", "`O(V)`"],
        ["Graph as a matrix", "`O(V²)`", "`O(V)`"],
        ["Grid with R rows and C columns", "`O(R × C)`", "`O(R × C)`"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Marking a node as seen when it leaves the queue. Mark it when you add it, or it can be added many times.",
        "Using `pop` instead of taking from the front. That turns the search into a depth-first one.",
        "Using plain BFS when edges have different weights.",
        "Forgetting that some nodes may not be reachable from the start.",
      ],
    },
    { note: "When a question asks for the fewest moves, try BFS first." },
  ],
  code: `const graph = { A: ["B", "C"], B: ["D"], C: ["D"], D: ["E"], E: [] };

function bfs(start) {
  const queue = [start];
  const seen = new Set([start]);
  const order = [];

  while (queue.length) {
    const node = queue.shift();
    order.push(node);
    for (const next of graph[node]) {
      if (!seen.has(next)) {
        seen.add(next);
        queue.push(next);
      }
    }
  }
  return order;
}

console.log(bfs("A"));`,
  quiz: [
    ask("Which structure does BFS use?", ["A queue", "A stack"], 0, "First in, first out keeps the levels in order."),
    ask("Why keep a `\"seen\"` set?", ["To avoid visiting twice", "To sort the nodes"], 0, "Without it, loops never end."),
    ask("When should BFS mark a node as seen?", ["After the search ends", "When it is added to the queue", "Only when it has no neighbours"], 1, "This stops the same node being added twice."),
    ask("For which graph does plain BFS give the shortest path?", ["Any weighted graph", "Only a tree", "A graph where every edge has the same cost"], 2, "Fewest edges is then also the lowest cost."),
  ],
};

export default lesson;
