import { ask } from "@/content/ask";

const lesson = {
  id: "dijkstra",
  title: "Dijkstra's shortest path",
  minutes: 10,
  body: [
    { definition: "Dijkstra's algorithm finds the shortest distance from one starting node to the other nodes of a graph whose edge weights are zero or more." },
    "In a weighted graph each edge has a number, such as a distance, a time or a price. The shortest path is the one with the smallest total, even if it uses more edges.",
    "Breadth-first search finds the path with the fewest edges. That is not enough when the edges have different weights.",
    "Dijkstra's algorithm is greedy. It always works next on the closest node that is not finished yet. Because no weight is negative, no later route can make that distance smaller.",

    {
      graph: {
        nodes: { A: [0, 1], B: [2, 0], C: [2, 2], D: [4, 1] },
        edges: [["A", "B", 4], ["A", "C", 1], ["C", "B", 2], ["B", "D", 1], ["C", "D", 5]],
        directed: true,
        mark: ["A"],
      },
      caption: "From A, the shortest way to D is A, C, B, D, with a total of 4.",
    },

    { heading: "How it works" },
    {
      list: [
        "Set the distance of the start node to `0` and all other distances to `Infinity`.",
        "Pick the unfinished node with the smallest distance.",
        "For each neighbour, add the edge weight to the distance of this node.",
        "If that total is smaller than the neighbour's distance, replace it. This is called relaxing the edge.",
        "Mark the node as finished and repeat.",
        "Stop when no unfinished node can be reached. Nodes you cannot reach stay at `Infinity`.",
      ],
    },

    {
      steps: {
        frames: [
          { cells: ["A 0", "B ∞", "C ∞", "D ∞"], note: "The start is A, so A is 0 and every other distance is ∞. Each box shows a node and its best distance so far." },
          { cells: ["A 0", "B ∞", "C ∞", "D ∞"], mark: ["A 0"], done: ["A 0"], note: "The closest unfinished node is A, at 0. It is finished now." },
          { cells: ["A 0", "B 4", "C ∞", "D ∞"], mark: ["B 4"], done: ["A 0"], note: "From A, the road to B costs 4. 0 + 4 = 4 is less than ∞, so B becomes 4." },
          { cells: ["A 0", "B 4", "C 1", "D ∞"], mark: ["C 1"], done: ["A 0"], note: "From A, the road to C costs 1. 0 + 1 = 1 is less than ∞, so C becomes 1." },
          { cells: ["A 0", "B 4", "C 1", "D ∞"], mark: ["C 1"], done: ["A 0", "C 1"], note: "The closest unfinished node is C, at 1. It is finished now." },
          { cells: ["A 0", "B 3", "C 1", "D ∞"], mark: ["B 3"], done: ["A 0", "C 1"], note: "From C, the road to B costs 2. 1 + 2 = 3 is less than 4, so B becomes 3." },
          { cells: ["A 0", "B 3", "C 1", "D 6"], mark: ["D 6"], done: ["A 0", "C 1"], note: "From C, the road to D costs 5. 1 + 5 = 6 is less than ∞, so D becomes 6." },
          { cells: ["A 0", "B 3", "C 1", "D 6"], mark: ["B 3"], done: ["A 0", "C 1", "B 3"], note: "The closest unfinished node is B, at 3. It is finished now." },
          { cells: ["A 0", "B 3", "C 1", "D 4"], mark: ["D 4"], done: ["A 0", "C 1", "B 3"], note: "From B, the road to D costs 1. 3 + 1 = 4 is less than 6, so D becomes 4." },
          { cells: ["A 0", "B 3", "C 1", "D 4"], mark: ["D 4"], done: ["A 0", "C 1", "B 3", "D 4"], note: "The closest unfinished node is D, at 4. It is finished now." },
          { cells: ["A 0", "B 3", "C 1", "D 4"], done: ["A 0", "B 3", "C 1", "D 4"], note: "Every node is finished. The shortest distance from A to D is 4: A, C, B, D." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: `// graph: { A: [["B", 4], ["C", 1]], ... }
const dist = {};
for (const name in graph) dist[name] = Infinity;
dist[start] = 0;
const done = new Set();

while (true) {
  let node = null;
  let best = Infinity;
  for (const name in graph) {
    if (!done.has(name) && dist[name] < best) {
      node = name;
      best = dist[name];
    }
  }
  if (node === null) break;
  done.add(node);

  for (const [next, weight] of graph[node]) {
    const total = dist[node] + weight;
    if (total < dist[next]) dist[next] = total;
  }
}` },
    {
      table: [
        ["Part", "What it means"],
        ["`graph`", "An adjacency list. Each entry is `[neighbour, weight]`. Every node has its own key"],
        ["`dist`", "The shortest distance found so far to each node"],
        ["`done`", "Nodes whose distance is final"],
        ["The inner `for` loop", "Finds the closest unfinished node by checking them all"],
        ["`total < dist[next]`", "A better route was found, so keep it"],
      ],
    },

    { heading: "When to use Dijkstra's algorithm" },
    {
      list: [
        "Finding the shortest or cheapest route between places.",
        "Choosing the quickest path for data in a network.",
        "Any graph where the edges have weights of zero or more.",
        "If all weights are equal, use breadth-first search. It is simpler and faster.",
        "If some weights are negative, use another method, such as the Bellman-Ford algorithm.",
      ],
    },

    { heading: "Examples" },
    "Going from A to B directly costs 4, but going through C costs only 3.",
    {
      code: `function dijkstra(graph, start) {
  const dist = {};
  for (const name in graph) dist[name] = Infinity;
  dist[start] = 0;
  const done = new Set();

  while (true) {
    let node = null;
    let best = Infinity;
    for (const name in graph) {
      if (!done.has(name) && dist[name] < best) {
        node = name;
        best = dist[name];
      }
    }
    if (node === null) return dist;
    done.add(node);

    for (const [next, weight] of graph[node]) {
      const total = dist[node] + weight;
      if (total < dist[next]) dist[next] = total;
    }
  }
}

const graph = {
  A: [["B", 4], ["C", 1]],
  B: [["D", 1]],
  C: [["B", 2], ["D", 5]],
  D: [],
  E: [],
};

console.log(dijkstra(graph, "A"));`,
      output: `{"A":0,"B":3,"C":1,"D":4,"E":"Infinity"}`,
    },
    "To get the route itself, save the previous node each time you improve a distance. Then walk back from the end.",
    {
      code: `// saved while the algorithm ran on the graph above
const previous = { B: "C", C: "A", D: "B" };

function pathTo(end) {
  const path = [end];
  while (previous[path[0]]) path.unshift(previous[path[0]]);
  return path;
}

console.log(pathTo("D"));`,
      output: `["A","C","B","D"]`,
    },
    "Big graphs use a priority queue, usually a min-heap, to find the closest node quickly. An old entry for a node may still be in the heap, so skip it when it comes out.",
    {
      code: `// a min-heap of [distance, node] pairs
function push(heap, item) {
  let i = heap.push(item) - 1;
  while (i > 0) {
    const parent = Math.floor((i - 1) / 2);
    if (heap[parent][0] <= heap[i][0]) break;
    [heap[parent], heap[i]] = [heap[i], heap[parent]];
    i = parent;
  }
}

function pop(heap) {
  const top = heap[0];
  const last = heap.pop();
  if (heap.length === 0) return top;
  heap[0] = last;
  let i = 0;
  while (true) {
    let small = i;
    for (const child of [2 * i + 1, 2 * i + 2]) {
      if (child < heap.length && heap[child][0] < heap[small][0]) small = child;
    }
    if (small === i) return top;
    [heap[i], heap[small]] = [heap[small], heap[i]];
    i = small;
  }
}

const graph = { A: [["B", 4], ["C", 1]], B: [], C: [["B", 2]] };
const dist = { A: 0, B: Infinity, C: Infinity };
const heap = [[0, "A"]];

while (heap.length) {
  const [d, node] = pop(heap);
  if (d > dist[node]) continue; // an old entry
  for (const [next, weight] of graph[node]) {
    if (d + weight < dist[next]) {
      dist[next] = d + weight;
      push(heap, [dist[next], next]);
    }
  }
}

console.log(dist);`,
      output: `{"A":0,"B":3,"C":1}`,
    },

    { heading: "Time and space complexity" },
    "`V` is the number of nodes and `E` is the number of edges. The cost depends on how you find the closest node. These are worst case times for a graph stored as an adjacency list.",
    {
      table: [
        ["How the closest node is found", "Time", "Extra space"],
        ["Check every node, as in the syntax above", "`O(V² + E)`, which is `O(V²)` when there is at most one edge for each pair", "`O(V)`"],
        ["Binary min-heap, keeping old entries", "`O((V + E) log V)`", "`O(V + E)`"],
      ],
    },
    "The heap is much better when there are few edges. When almost every pair of nodes is joined, checking every node can be faster.",

    { heading: "Common mistakes" },
    {
      list: [
        "Using it on a graph with negative weights. It can give wrong answers.",
        "Stopping when you first see the target. Its distance is final only when it is picked as the closest node.",
        "Starting the distances at `0` instead of `Infinity`.",
        "Using a normal queue, first in first out, in place of a priority queue.",
        "In an undirected graph, adding an edge in only one direction.",
      ],
    },
    { note: "The main idea is: finish the closest node, then see whether it gives a shorter way to its neighbours." },
  ],
  code: `const graph = {
  A: [["B", 4], ["C", 1]],
  B: [["A", 4], ["C", 2], ["D", 1]],
  C: [["A", 1], ["B", 2], ["D", 5]],
  D: [["B", 1], ["C", 5]],
};

const dist = { A: 0, B: Infinity, C: Infinity, D: Infinity };
const done = new Set();

while (true) {
  let node = null;
  let best = Infinity;
  for (const name in graph) {
    if (!done.has(name) && dist[name] < best) {
      node = name;
      best = dist[name];
    }
  }
  if (node === null) break;
  done.add(node);
  console.log("finish", node, "at distance", dist[node]);

  for (const [next, weight] of graph[node]) {
    const total = dist[node] + weight;
    if (total < dist[next]) {
      console.log("  better way to", next, "=", total);
      dist[next] = total;
    }
  }
}

console.log(dist);`,
  quiz: [
    ask("Which node does Dijkstra's algorithm work on next?", ["The unfinished node with the smallest distance", "The node added to the graph first", "The node with the most neighbours"], 0, "The closest unfinished node already has its final distance."),
    ask("What must be true about the edge weights?", ["They must all be equal", "They must all be different", "None of them may be negative"], 2, "A negative edge could shorten a distance that was already treated as final."),
    ask("What is a node's distance before any route to it is found?", ["`0`", "`Infinity`", "`1`"], 1, "Any real route is smaller than `Infinity`."),
    ask("With a binary min-heap and an adjacency list, what is the worst case time?", ["`O(V)`", "`O((V + E) log V)`", "`O(V × E)`"], 1, "Each heap step costs a logarithm."),
    ask("The distance of A is `3`, and the edge from A to B has weight `4`. B has distance `10` now. What happens?", ["B stays at `10`", "B becomes `4`", "B becomes `7`"], 2, "`3 + 4` is `7`, which is smaller than `10`."),
  ],
};

export default lesson;
