import { ask } from "@/content/ask";

const lesson = {
  id: "cherry-pick",
  title: "Cherry-pick",
  minutes: 7,
  body: [
    { definition: "Cherry-pick copies one chosen commit from any branch onto the branch you are on, without merging the rest of that branch." },
    "A merge brings in a whole branch. Sometimes you only want one commit. For example, a teammate fixed a bug on a feature branch, and you need that single fix on `main` today. Cherry-pick takes that one commit and replays it here.",

    {
      commits: {
        lanes: ["main", "feature/search"],
        nodes: { A: [0, 0], B: [1, 0], C: [2, 1], D: [3, 1], E: [4, 1] },
        edges: [["A", "B"], ["B", "C"], ["C", "D"], ["D", "E"]],
        mark: ["D"],
        labels: { B: "main", E: "feature" },
      },
      caption: "Before: the bug fix is commit D, in the middle of the feature branch.",
    },
    {
      commits: {
        lanes: ["main", "feature/search"],
        nodes: { A: [0, 0], B: [1, 0], "D'": [2, 0], C: [2, 1], D: [3, 1], E: [4, 1] },
        edges: [["A", "B"], ["B", "D'"], ["B", "C"], ["C", "D"], ["D", "E"]],
        mark: ["D'"],
        labels: { "D'": "main" },
      },
      caption: "After `git cherry-pick D` on main: D' holds the same change as D. The feature branch is untouched.",
    },
    "D' is a new commit with the same changes but a different ID, because its parent is different. This is the same idea as rebase.",

    {
      steps: {
        lanes: ["main", "feature"],
        frames: [
          { lanes: [["A", "B"], ["X", "Y", "Z"]], note: "feature has three commits: X, Y and Z. main does not have them." },
          { lanes: [["A", "B"], ["X", "Y", "Z"]], mark: ["Y"], note: "You want only the fix in Y, not X or Z." },
          { lanes: [["A", "B", "Y'"], ["X", "Y", "Z"]], mark: ["Y'"], note: "`git cherry-pick Y` copies Y onto main as a new commit, Y'. X and Z stay on feature." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: `git switch <target-branch>
git cherry-pick <commit>` },
    {
      table: [
        ["Part", "What it means"],
        ["`git switch <target-branch>`", "Go to the branch that should receive the commit"],
        ["`git cherry-pick <commit>`", "Copy that commit here as a new commit"],
      ],
    },
    { code: `# find the commit ID first
git log --oneline feature/search

git switch main
git cherry-pick f7a8b9c`, output: `[main 3c4d5e6] fix crash on empty search
 1 file changed, 2 insertions(+)` },

    { heading: "Useful options" },
    {
      table: [
        ["Command", "What it does"],
        ["`git cherry-pick a1b2c3d e4f5a6b`", "Copies several commits, in the order you list them"],
        ["`git cherry-pick a1b2c3d..e4f5a6b`", "Copies the commits after the first one, up to and including the second"],
        ["`git cherry-pick -n <commit>`", "Applies the change but does not commit it, so you can adjust first"],
        ["`git cherry-pick -x <commit>`", "Adds a line to the message naming the original commit"],
      ],
    },

    { heading: "When there is a conflict" },
    "If the code around the change is different on your branch, Git stops, just like a merge conflict. Fix the files, stage them, and carry on. Or cancel everything.",
    { code: `# after fixing the conflict
git add .
git cherry-pick --continue

# or give up and go back to how things were
git cherry-pick --abort` },

    { heading: "When to use it" },
    {
      list: [
        "Hotfix: copy one urgent fix from a feature branch to `main` or to a release branch.",
        "You committed on the wrong branch: copy the commit to the right branch, then remove it from the wrong one.",
        "Pulling one good commit out of a branch you are going to throw away.",
      ],
    },

    { heading: "When not to use it" },
    {
      compare: [
        { title: "Cherry-pick everything", tone: "bad", lines: ["Copying ten commits one by one", "The same change then exists twice with different IDs", "Merging later may show confusing duplicates"] },
        { title: "Use merge or rebase", tone: "good", lines: ["Need the whole branch? Merge it", "Need your branch updated? Rebase it", "Cherry-pick is for one or two commits"] },
      ],
      caption: "Cherry-pick is a precise tool for single commits, not a replacement for merging.",
    },
    { note: "Use `-x` when you copy a fix to a shared branch. Months later, the message tells everyone where the change came from." },
  ],
  quiz: [
    ask("What does cherry-pick do?", ["Copies one chosen commit onto the current branch", "Merges a whole branch", "Deletes a commit"], 0, "It replays a single commit here."),
    ask("In the picture, what is D'?", ["The same commit D, moved", "A new commit with the same change as D", "A branch"], 1, "The change is the same, but the parent is different, so the ID is new."),
    ask("Which command cancels a cherry-pick that has a conflict?", ["`git cherry-pick --abort`", "`git reset --soft`", "`git cherry-pick --stop`"], 0, "`--abort` returns to the state before you started."),
    ask("You need a whole branch of ten commits. What is best?", ["Cherry-pick all ten", "Merge or rebase the branch", "Copy the files by hand"], 1, "Cherry-pick is for one or two commits."),
  ],
};

export default lesson;
