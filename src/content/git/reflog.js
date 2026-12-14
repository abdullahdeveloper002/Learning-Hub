import { ask } from "@/content/ask";

const lesson = {
  id: "reflog",
  title: "Reflog: recover lost commits",
  minutes: 8,
  body: [
    { definition: "The reflog is Git's private diary. It records every place `HEAD` has been on your computer, so you can find a commit even after a reset or a deleted branch made it look lost." },
    "You ran `git reset --hard` and your last two commits disappeared from `git log`. Do not panic. A commit is not erased the moment nothing points at it. Git keeps it for weeks, and the reflog tells you its ID.",

    {
      commits: {
        lanes: [""],
        nodes: { A: [0, 0], B: [1, 0], C: [2, 0], D: [3, 0] },
        edges: [["A", "B"], ["B", "C"], ["C", "D"]],
        ghost: ["C", "D"],
        mark: ["B"],
        labels: { B: "main", D: "still in reflog" },
      },
      caption: "After `git reset --hard HEAD~2`, main points at B. C and D are no longer on any branch, but Git still holds them.",
    },

    {
      steps: {
        indexes: false,
        frames: [
          { cells: ["C1", "C2", "C3"], mark: ["C3"], labels: { HEAD: 2 }, note: "You have three commits. HEAD is on C3." },
          { cells: ["C1", "C2", "C3"], done: ["C2", "C3"], labels: { HEAD: 0 }, note: "By mistake you run `git reset --hard HEAD~2`. HEAD goes back to C1, and C2 and C3 vanish from git log." },
          { cells: ["C1", "C2", "C3"], mark: ["C3"], labels: { HEAD: 0, found: 2 }, note: "But Git wrote down every place HEAD has been. `git reflog` still lists C3." },
          { cells: ["C1", "C2", "C3"], mark: ["C3"], labels: { HEAD: 2 }, note: "`git reset --hard` to that commit brings you back. Nothing was lost." },
        ],
      },
    },

    { heading: "Reading the reflog" },
    { syntax: `git reflog` },
    { code: `git reflog`, output: `b2c3d4e HEAD@{0}: reset: moving to HEAD~2
f7a8b9c HEAD@{1}: commit: add search page
c1d2e3f HEAD@{2}: commit: add header
b2c3d4e HEAD@{3}: commit: add layout` },
    "The newest entry is on top. `HEAD@{1}` means where `HEAD` was one move ago. Each line shows the commit ID and what you did, such as `commit`, `reset`, `checkout` or `merge`.",
    {
      table: [
        ["Part", "What it means"],
        ["`b2c3d4e`", "The short ID of the commit `HEAD` pointed at"],
        ["`HEAD@{1}`", "The position in the diary. `0` is now, `1` is one move ago"],
        ["`commit: add search page`", "What you did at that moment"],
      ],
    },

    { heading: "Getting the work back" },
    "Find the line from before the mistake. Here it is `f7a8b9c`, the last good commit. You have two safe choices.",
    {
      flow: [["git reflog", "find the ID"], ["Pick the line", "before the mistake"], ["Restore it", "branch or reset"]],
      via: ["read", "copy the ID"],
      caption: "Three steps to rescue a commit.",
    },
    { code: `# option 1: put the work on a new branch (safest)
git switch -c rescue f7a8b9c

# option 2: move your current branch back to it
git reset --hard f7a8b9c` },
    {
      commits: {
        lanes: ["main", "rescue"],
        nodes: { A: [0, 0], B: [1, 0], C: [2, 1], D: [3, 1] },
        edges: [["A", "B"], ["B", "C"], ["C", "D"]],
        mark: ["D"],
        labels: { B: "main", D: "rescue" },
      },
      caption: "Option 1 gives the lost commits a branch again. Nothing else changes.",
    },
    "Prefer option 1 when you are not sure. A new branch cannot destroy anything.",

    { heading: "What else the reflog saves" },
    {
      list: [
        "A branch you deleted by mistake: find its last commit in the reflog and run `git switch -c <name> <id>`.",
        "A rebase that went wrong: look for the line just before `rebase (start)` and reset to it.",
        "A `git commit --amend` that lost the old message: the old commit is still listed.",
      ],
    },

    { heading: "The limits" },
    {
      table: [
        ["Limit", "Why it matters"],
        ["Local only", "The reflog lives on your computer. It is never pushed, and a fresh clone starts empty"],
        ["Time limit", "Entries expire after about 90 days, and unreachable ones after about 30. Then Git cleans them up"],
        ["Commits only", "Edits you never staged or committed are not in the reflog"],
      ],
    },
    { note: "Commit before you do anything risky. Anything that was ever committed can almost always be brought back. Anything that was not committed cannot." },
  ],
  quiz: [
    ask("What does `git reflog` show?", ["Where `HEAD` has been on your computer", "Commits on GitHub only", "A list of branches"], 0, "It is a diary of every move `HEAD` made."),
    ask("What is the safest way to rescue a lost commit?", ["`git reset --hard` at once", "`git switch -c rescue <id>`", "Delete the repository"], 1, "A new branch cannot destroy anything."),
    ask("Is the reflog sent to GitHub when you push?", ["Yes, always", "No, it stays on your computer", "Only for `main`"], 1, "It is local, and a new clone starts with an empty reflog."),
    ask("Can the reflog bring back edits you never committed?", ["Yes", "No, only commits are recorded", "Only after a stash"], 1, "Git can only remember what it saved in a commit."),
  ],
};

export default lesson;
