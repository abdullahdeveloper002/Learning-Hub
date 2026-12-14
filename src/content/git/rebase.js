import { ask } from "@/content/ask";

const lesson = {
  id: "rebase",
  title: "Rebase",
  minutes: 8,
  body: [
    { definition: "Rebase moves the commits of your branch so they sit on top of another branch. Instead of a merge commit, you get a straight line of history." },
    "Your feature branch split from `main` at B. You made C and D. Meanwhile `main` moved on to E. A merge would join the two with a new commit. A rebase takes your commits and replays them on top of E, as if you had started your work from there.",

    {
      commits: {
        lanes: ["main", "feature/search"],
        nodes: { A: [0, 0], B: [1, 0], E: [2, 0], C: [2, 1], D: [3, 1] },
        edges: [["A", "B"], ["B", "E"], ["B", "C"], ["C", "D"]],
        mark: ["D"],
      },
      caption: "Before: your branch has C and D. `main` moved to E.",
    },
    {
      commits: {
        lanes: ["main", "feature/search"],
        nodes: { A: [0, 0], B: [1, 0], E: [2, 0], "C'": [3, 1], "D'": [4, 1] },
        edges: [["A", "B"], ["B", "E"], ["E", "C'"], ["C'", "D'"]],
        mark: ["C'", "D'"],
      },
      caption: "After `git rebase main`: C' and D' hold the same changes as C and D, now on top of E. The history is one line.",
    },
    "C' and D' are new commits. They have the same changes as C and D, but different IDs, because their parent changed. This is why rebase rewrites history.",

    {
      steps: {
        lanes: ["main", "feature"],
        frames: [
          { lanes: [["M1", "M2", "M3"], ["F1", "F2"]], note: "feature started from M2. Since then main has moved on with a new commit, M3." },
          { lanes: [["M1", "M2", "M3"], ["F1", "F2"]], mark: ["F1", "F2"], note: "You want your work to sit on top of M3. `git rebase main` picks up your commits." },
          { lanes: [["M1", "M2", "M3"], ["F1'", "F2'"]], mark: ["F1'", "F2'"], note: "Git replays them one by one on top of M3. They are new commits, so their IDs change. The ' mark shows this." },
          { lanes: [["M1", "M2", "M3"], ["F1'", "F2'"]], done: ["M1", "M2", "M3"], note: "The history is one straight line now. The old F1 and F2 are no longer used." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: `git switch <your-branch>
git rebase <base-branch>` },
    {
      table: [
        ["Part", "What it means"],
        ["`git switch <your-branch>`", "Go to the branch whose commits you want to move"],
        ["`git rebase <base-branch>`", "Replay your commits on top of the latest commit of this branch"],
      ],
    },
    {
      code: `git switch feature/search
git rebase main`,
    },

    { heading: "Rebase or merge" },
    {
      table: [
        ["Compared", "Merge", "Rebase"],
        ["History", "Keeps the branch structure and adds a merge commit M", "Linear and cleaner, with no merge commit"],
        ["Rewrites commits", "No", "Yes, it makes new ones"],
        ["Safe on shared branches", "Yes", "No"],
      ],
    },
    {
      commits: {
        lanes: [""],
        nodes: { A: [0, 0], B: [1, 0], E: [2, 0], "C'": [3, 0], "D'": [4, 0] },
        edges: [["A", "B"], ["B", "E"], ["E", "C'"], ["C'", "D'"]],
        mark: ["C'", "D'"],
        labels: { E: "main", "D'": "feature" },
      },
      caption: "Rebase gives a straight line. Merge would add a commit M to join the two." },

    { heading: "When to use rebase" },
    {
      list: [
        "Before you open a pull request, to tidy up your branch.",
        "To bring a feature branch up to date with the latest `main`.",
        "On branches that only you work on.",
      ],
    },
    "A good routine to update your feature branch is to fetch first, then rebase on the remote copy of `main`.",
    {
      code: `# update your feature branch with the latest main
git switch feature/search
git fetch origin
git rebase origin/main`,
    },

    { heading: "Pushing after a rebase" },
    "Because rebase made new commits, your branch no longer matches the copy on GitHub. A normal push is refused. You need a forced push, and the safe form is `--force-with-lease`. It refuses to overwrite the remote branch if someone else added commits you have not seen.",
    {
      code: `# rebase your branch before pushing a PR
git switch feature/search
git rebase main
git push --force-with-lease origin feature/search`,
    },

    { heading: "The golden rule and the way out" },
    {
      list: [
        "Never rebase commits that are already pushed to a shared branch. Other people have built work on the old commits, and their history will no longer match yours.",
        "If a rebase gets messy, stop it and try again. `--abort` returns you to where you were before the rebase.",
      ],
    },
    { code: `git rebase --abort` },
    "Rebase can also stop with conflicts, one commit at a time. They are solved in the same way as merge conflicts.",

    { heading: "Common mistakes" },
    {
      list: [
        "Rebasing `main` or any branch other people use.",
        "Pushing with `--force` instead of `--force-with-lease`.",
        "Rebasing on a stale `main`. Fetch or pull first.",
        "Expecting the commit IDs to stay the same. They change.",
      ],
    },
    { note: "If you are unsure, merge. It is slightly noisier, but it never rewrites anything. Rebase is a tool for tidying your own branch before others see it." },
  ],
  quiz: [
    ask("What does rebase do?", ["Deletes a branch", "Replays your commits on top of another branch", "Creates a tag"], 1, "It moves your commits to a new starting point."),
    ask("When is rebase NOT safe?", ["On a branch only you use", "Before opening a pull request", "On commits already pushed to a shared branch"], 2, "Rewriting shared history breaks other people's work."),
    ask("Which push is the safe way after a rebase?", ["`git push --delete`", "`git push --force-with-lease`", "`git push --tags`"], 1, "It refuses to overwrite commits you have not seen."),
    ask("Which command stops a messy rebase?", ["`git stash drop`", "`git merge --abort`", "`git rebase --abort`"], 2, "It restores the state before the rebase."),
  ],
};

export default lesson;
