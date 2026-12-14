import { ask } from "@/content/ask";

const lesson = {
  id: "merging",
  title: "Merging branches",
  minutes: 8,
  body: [
    { definition: "Merging combines the work of one branch into another. It takes the commits from a feature branch and adds them to a target branch, usually `main`." },
    "The golden rule: switch to the branch you want to receive the work, then merge the other one into it. The branch you merge from is not changed.",
    { syntax: `git switch <target-branch>
git merge <source-branch>` },
    {
      table: [
        ["Part", "What it means"],
        ["`git switch <target-branch>`", "Go to the branch that should receive the work, usually `main`"],
        ["`git merge <source-branch>`", "Bring that branch's commits into the current one"],
      ],
    },
    {
      code: `# switch to the branch you want to merge INTO
git switch main

# bring in the feature branch
git merge feature/search`,
    },
    "Git then does one of two things, depending on what happened to `main` in the meantime.",

    {
      steps: {
        indexes: false,
        frames: [
          { cells: ["C1", "C2", "C3", "C4"], mark: ["C3", "C4"], labels: { main: 1, dev: 3 }, note: "main is at C2. dev has two more commits. Nobody added anything to main in the meantime." },
          { cells: ["C1", "C2", "C3", "C4"], mark: ["C2"], labels: { main: 1, dev: 3 }, note: "You switch to main and run `git merge dev`." },
          { cells: ["C1", "C2", "C3", "C4"], mark: ["C4"], labels: { main: 3, dev: 3 }, note: "Fast-forward: main had no work of its own, so Git just moves the main label up to C4. No new commit is needed." },
        ],
      },
    },

    { heading: "Fast-forward merge" },
    "This happens when `main` has no new commits since the branch was created. Nothing needs to be combined, so Git just moves the `main` label forward to the end of the feature branch. No merge commit is made.",
    {
      commits: {
        lanes: [""],
        nodes: { A: [0, 0], B: [1, 0], C: [2, 0], D: [3, 0] },
        edges: [["A", "B"], ["B", "C"], ["C", "D"]],
        mark: ["D"],
        labels: { D: "main" },
      },
      caption: "After the merge, `main` points at D. The history stays a straight line.",
    },
    {
      code: `git switch main
git merge feature/search`,
      output: `Fast-forward
 search.js | 12 ++++++++++++
 1 file changed, 12 insertions(+)`,
    },

    {
      steps: {
        lanes: ["main", "dev"],
        frames: [
          { lanes: [["C1", "C2"], []], note: "Work starts on main with two commits, C1 and C2." },
          { lanes: [["C1", "C2"], ["C3"]], mark: ["C3"], note: "You branch off at C2 and make a commit, C3, on dev." },
          { lanes: [["C1", "C2", "C4"], ["C3"]], mark: ["C4"], note: "Meanwhile someone adds C4 to main. Now both branches have new work, so Git cannot just move a label." },
          { lanes: [["C1", "C2", "C4", "M"], ["C3"]], mark: ["M"], note: "`git merge dev` joins the two lines in a merge commit, M. It has two parents: C4 and C3." },
        ],
      },
    },

    { heading: "Merge commit" },
    "This happens when both branches have new commits. Here the feature branch has C and D, and `main` gained E. Git combines the two and records the result as a new commit with two parents.",
    {
      commits: {
        lanes: ["main", "feature/search"],
        nodes: { A: [0, 0], B: [1, 0], E: [2, 0], M: [4, 0], C: [2, 1], D: [3, 1] },
        edges: [["A", "B"], ["B", "E"], ["E", "M"], ["B", "C"], ["C", "D"], ["D", "M"]],
        mark: ["M"],
        labels: { M: "HEAD" },
      },
      caption: "M is the merge commit. It has two parents, D and E, so the history keeps the fork visible.",
    },
    {
      code: `git switch main
git merge feature/search`,
      output: `Merge made by the 'ort' strategy.
 search.js | 12 ++++++++++++
 1 file changed, 12 insertions(+)`,
    },
    {
      table: [
        ["Compared", "Fast-forward", "Merge commit"],
        ["When", "`main` has no new commits", "Both branches have new commits"],
        ["New commit made", "No", "Yes (M)"],
        ["History shape", "A straight line", "Shows the fork and the join"],
      ],
    },

    { heading: "Deleting a branch after the merge" },
    "A merged branch has done its job. Delete it to keep the branch list short. Delete the local one, and the remote one on GitHub if you pushed it.",
    {
      code: `# delete the local branch
git branch -d feature/search

# delete the remote branch
git push origin --delete feature/search`,
    },
    "`-d` is a careful delete. Git refuses if the branch has work that is not merged yet.",
    { heading: "Why a deleted branch is still safe" },
    "A branch is only a label. The commits are in the history, so the work is not lost. You can still see them with the all-branches log.",
    { code: `git log --oneline --all` },

    { heading: "Common mistakes" },
    {
      list: [
        "Merging while on the wrong branch. Check with `git branch --show-current` first. The branch you are on receives the work.",
        "Merging with unsaved or uncommitted changes in your way. Commit or stash first.",
        "Forgetting to pull `main` before merging, so you merge into an old copy.",
        "Panicking at a conflict. It is normal, and the next lesson shows how to solve it.",
      ],
    },
    { note: "Before merging a feature into `main`, update your feature branch with the latest `main` and test it. Then the merge itself is the boring step it should be." },
  ],
  quiz: [
    ask("Which branch do you switch to before running `git merge feature/search`?", ["`feature/search`", "The branch that should receive the work", "Any branch"], 1, "The current branch is the one that receives the commits."),
    ask("When does Git do a fast-forward merge?", ["When `main` has no new commits since the branch started", "When both branches changed the same file", "When you use `-d`"], 0, "Git only has to move the pointer forward."),
    ask("How many parents does a merge commit have?", ["One", "Two", "Three"], 1, "It joins two lines of work."),
    ask("Does deleting a merged branch lose its commits?", ["Yes, always", "No, the commits stay in history", "Only on GitHub"], 1, "A branch is a label. The merged commits are already on `main`."),
  ],
};

export default lesson;
