import { ask } from "@/content/ask";

const lesson = {
  id: "dfs",
  title: "Depth-first search",
  minutes: 8,
  body: [
    { definition: "Depth-first search (DFS) explores a graph by following one path as far as possible before going back to try another." },
    "DFS follows one path as far as it can, then goes back and tries the next. It uses recursion or a stack.",
    "It is useful for finding whether a path exists and for exploring every possibility.",

    {
      graph: {
        nodes: { A: [1, 0], B: [0, 1], C: [2, 1], D: [0, 2], E: [2, 2] },
        edges: [["A", "B"], ["A", "C"], ["B", "D"], ["C", "E"]],
        directed: true,
        mark: ["A"],
      },
      caption: "Starting at A, DFS visits A, B and D first, then goes back for C and E.",
    },

    { heading: "How it works" },
    {
      list: [
        "Start at a node and mark it as seen.",
        "Go to a neighbour that has not been seen.",
        "Do the same from there, going deeper.",
        "When a node has no unseen neighbours, go back to the previous node.",
        "Finish when everything reachable has been seen.",
      ],
    },

    {
      steps: {
        lanes: ["Stack", "Visited, in order"],
        stack: [0],
        frames: [
          { lanes: [["A"], []], note: "Put the start node A on the stack." },
          { lanes: [["C", "B"], ["A"]], mark: ["A"], note: "Take A from the top of the stack and visit it. Push C then B, so B is on top." },
          { lanes: [["C", "D"], ["A", "B"]], mark: ["B"], note: "Take B from the top of the stack and visit it. Push D." },
          { lanes: [["C"], ["A", "B", "D"]], mark: ["D"], note: "Take D from the top of the stack and visit it. It has no new neighbours, so we go back to what is below it." },
          { lanes: [["E"], ["A", "B", "D", "C"]], mark: ["C"], note: "Take C from the top of the stack and visit it. Push E." },
          { lanes: [[], ["A", "B", "D", "C", "E"]], mark: ["E"], note: "Take E from the top of the stack and visit it. It has no new neighbours, so we go back to what is below it. The stack is empty, so the search is done." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: `// With recursion
function dfs(node, seen = new Set()) {
  if (seen.has(node)) return;
  seen.add(node);
  for (const next of graph[node]) dfs(next, seen);
}

// With a stack
const stack = [start];
const seen = new Set();
while (stack.length) {
  const node = stack.pop();
  if (seen.has(node)) continue;
  seen.add(node);
  stack.push(...graph[node]);
}` },
    {
      table: [
        ["Part", "What it means"],
        ["`seen`", "Nodes already visited. It stops loops"],
        ["`graph[node]`", "The neighbours of the node"],
        ["The recursive call", "Goes one step deeper"],
        ["`stack`", "Nodes to visit later, newest first"],
      ],
    },

    { heading: "When to use DFS" },
    {
      list: [
        "To check whether one node can reach another.",
        "To find separate groups of connected nodes.",
        "To detect cycles or to order tasks that depend on each other.",
        "To try every possibility, as in backtracking.",
      ],
    },

    { heading: "Examples" },
    "The function returns `true` as soon as one route reaches the target.",
    {
      code: `const graph = { A: ["B", "C"], B: ["D"], C: ["E"], D: [], E: [] };

function hasPath(from, to, seen = new Set()) {
  if (from === to) return true;
  seen.add(from);
  return graph[from].some((next) => !seen.has(next) && hasPath(next, to, seen));
}

console.log(hasPath("A", "E"));
console.log(hasPath("B", "E"));`,
      output: "true\nfalse",
    },
    "With a stack, push the neighbours in reverse so that the first one is visited first.",
    {
      code: `const graph = { A: ["B", "C"], B: ["D"], C: ["E"], D: [], E: [] };
const stack = ["A"];
const seen = new Set();

while (stack.length) {
  const node = stack.pop();
  if (seen.has(node)) continue;
  seen.add(node);
  stack.push(...graph[node].toReversed());
}

console.log([...seen]);`,
      output: `["A","B","D","C","E"]`,
    },
    "Starting a search from every unseen node counts the separate groups in an undirected graph.",
    {
      code: `const graph = { 1: [2], 2: [1], 3: [4], 4: [3], 5: [] };
const seen = new Set();

function visit(node) {
  if (seen.has(node)) return;
  seen.add(node);
  graph[node].forEach(visit);
}

let groups = 0;
for (const node of Object.keys(graph).map(Number)) {
  if (!seen.has(node)) {
    groups++;
    visit(node);
  }
}

console.log(groups);`,
      output: "3",
    },

    { heading: "Time and space complexity" },
    "`V` is the number of nodes and `E` is the number of edges.",
    {
      table: [
        ["Version", "Time", "Extra space"],
        ["Recursion, adjacency list", "`O(V + E)`", "`O(V)`"],
        ["Stack that allows repeats, as above", "`O(V + E)`", "`O(V + E)`"],
        ["Adjacency matrix, recursion", "`O(V²)`", "`O(V)`"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Leaving out the `seen` set, so a cycle causes endless calls and a stack overflow error.",
        "Expecting DFS to find the shortest path. It finds some path.",
        "Using recursion on a very deep graph, which can overflow the call stack.",
        "Starting from one node only when the graph has separate parts.",
      ],
    },
    { note: "DFS and BFS visit the same nodes. The order is different: DFS uses a stack, BFS uses a queue." },
  ],
  code: `const graph = { A: ["B", "C"], B: ["D"], C: ["E"], D: [], E: [] };

function dfs(node, seen = new Set()) {
  if (seen.has(node)) return seen;
  seen.add(node);
  for (const next of graph[node]) dfs(next, seen);
  return seen;
}

console.log([...dfs("A")]);`,
  quiz: [
    ask("DFS goes...", ["deep first, then back", "level by level"], 0, "Level by level is BFS."),
    ask("Which can replace the recursion?", ["A stack", "A hash map only"], 0, "A stack remembers where to return."),
    ask("Does DFS always find the shortest path?", ["Yes", "No", "Only in an undirected graph"], 1, "It returns the path it happens to reach first."),
    ask("What can happen in a very deep recursive DFS?", ["The call stack overflows", "The graph gets sorted", "Nodes are deleted"], 0, "Each level of recursion uses call stack memory."),
  ],
};

export default lesson;
