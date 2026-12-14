import { ask } from "@/content/ask";

const lesson = {
  id: "branching",
  title: "Branching",
  minutes: 8,
  body: [
    { definition: "A branch is an independent line of development. It lets you build a feature or fix a bug without touching the stable code. `main` is the default branch." },
    "A branch is cheap in Git. It is just a movable label on a commit. That is why professional teams make a new branch for almost every piece of work.",

    {
      commits: {
        lanes: ["main", "feature/search"],
        nodes: { A: [0, 0], B: [1, 0], C: [2, 0], D: [2, 1], E: [3, 1] },
        edges: [["A", "B"], ["B", "C"], ["B", "D"], ["D", "E"]],
        mark: ["E"],
        labels: { E: "HEAD" },
      },
      caption: "`main` holds A, B and C. A branch `feature/search` split off at B and holds D and E. Each letter is a commit, and time flows left to right.",
    },

    {
      steps: {
        indexes: false,
        frames: [
          { cells: ["C1", "C2", "C3"], mark: ["C3"], labels: { main: 2 }, note: "main is a label on the newest commit, C3. A branch is nothing more than a label like this." },
          { cells: ["C1", "C2", "C3"], mark: ["C3"], labels: { main: 2, dev: 2 }, note: "`git branch dev` adds a second label on the same commit. No files are copied, so it is instant." },
          { cells: ["C1", "C2", "C3", "C4"], mark: ["C4"], labels: { main: 2, dev: 3 }, note: "You switch to dev and make a commit. Only the label of the branch you are on moves forward." },
          { cells: ["C1", "C2", "C3", "C4"], mark: ["C3", "C4"], labels: { main: 2, dev: 3 }, note: "main still points to C3. The two lines of work are separate until you merge them." },
        ],
      },
    },

    { heading: "Why branches exist" },
    {
      list: [
        "To build features in isolation.",
        "To fix bugs without breaking production code.",
        "To experiment safely. If the idea fails, you delete the branch.",
        "To let several people work at the same time without getting in each other's way.",
      ],
    },

    { heading: "Creating and switching" },
    { syntax: `git branch <name>
git switch <name>
git switch -c <name>` },
    {
      table: [
        ["Part", "What it means"],
        ["`git branch <name>`", "Creates a branch, but stays on the current one"],
        ["`git switch <name>`", "Moves to an existing branch"],
        ["`git switch -c <name>`", "Creates a branch and switches to it in one step"],
        ["`<name>`", "A short name. Teams often use a prefix, such as `feature/` or `fix/`"],
      ],
    },
    {
      code: `# create a branch
git branch feature/search

# switch to it
git switch feature/search

# or do both at once
git switch -c feature/search`,
    },
    "Older guides use `git checkout`. It still works, and you will see it everywhere. `git switch` is the newer command made only for changing branches, so it is harder to misuse.",
    {
      code: `git checkout feature/search
git checkout -b feature/search`,
    },

    { heading: "Viewing branches" },
    {
      table: [
        ["Command", "What it shows"],
        ["`git branch`", "Local branches. A `*` marks the one you are on"],
        ["`git branch -a`", "All branches, including remote ones"],
        ["`git branch --show-current`", "Only the name of the current branch"],
      ],
    },
    {
      code: `git branch`,
      output: `  feature/search
* main`,
    },

    { heading: "Branch graphs" },
    "To see how branches split and merge over time, ask the log for a graph.",
    { code: `git log --oneline --graph --all` },
    "A merge commit, usually written M, is where two lines of work came back together. The next lesson shows how it is made.",

    { heading: "Common mistakes" },
    {
      list: [
        "Committing straight to `main` for work in progress. Keep `main` stable.",
        "Forgetting which branch you are on. Run `git branch --show-current` or `git status` before you commit.",
        "Creating a branch with `git branch` and then not switching to it, so the next commits land on the old branch.",
        "Keeping branches alive for weeks. Long-lived branches are painful to merge.",
      ],
    },
    { note: "Make one branch per feature or fix, and give it a name that says what it is, such as `feature/dark-mode`. A clear name helps everyone who sees it in a list." },
  ],
  quiz: [
    ask("What is a branch?", ["A copy of GitHub", "An independent line of development", "A kind of commit message"], 1, "It lets you work without touching the stable code."),
    ask("Which command creates a branch and switches to it?", ["`git branch --show-current`", "`git switch main`", "`git switch -c feature/search`"], 2, "`-c` means create."),
    ask("What does the `*` in `git branch` output mark?", ["The branch you are on", "A branch with errors", "The oldest branch"], 0, "The star marks the current branch."),
    ask("Why are branches useful for experiments?", ["They are faster than commits", "If the idea fails you can delete the branch", "They hide the history"], 1, "`main` stays untouched, so a failed idea costs nothing."),
  ],
};

export default lesson;
