import { ask } from "@/content/ask";

const lesson = {
  id: "troubleshooting",
  title: "Fixing common Git problems",
  minutes: 10,
  body: [
    { definition: "Most Git emergencies are the same few mistakes: a detached HEAD, a commit on the wrong branch, a typo in the last commit, or the wrong kind of undo. Each has a short, safe fix." },
    "Everyone meets these problems. The difference between a beginner and an experienced developer is not that the experienced one avoids them. They know the fix, and they stay calm. Run `git status` first. It usually tells you exactly where you are.",

    { heading: "Detached HEAD" },
    "Normally `HEAD` points at a branch, and the branch points at a commit. If you check out an old commit, `HEAD` points straight at that commit. Git says you are in a detached HEAD state.",
    {
      commits: {
        lanes: [""],
        nodes: { A: [0, 0], B: [1, 0], C: [2, 0], D: [3, 0] },
        edges: [["A", "B"], ["B", "C"], ["C", "D"]],
        mark: ["B"],
        labels: { B: "HEAD", D: "main" },
      },
      caption: "HEAD is on B, not on a branch. New commits made here belong to no branch and are easy to lose.",
    },
    {
      table: [
        ["You want to", "Run"],
        ["Just look around, then go back", "`git switch main`"],
        ["Keep the work you did here", "`git switch -c rescue-branch`"],
      ],
    },
    { code: `# leave without keeping anything
git switch main

# keep your commits: give them a branch first
git switch -c rescue-branch` },

    { heading: "A commit on the wrong branch" },
    "You made a commit on `main` when it should have been on a feature branch. Make a branch at that commit first, then move `main` back.",
    {
      commits: {
        lanes: ["main", "feature/login"],
        nodes: { A: [0, 0], B: [1, 0], C: [2, 1] },
        edges: [["A", "B"], ["B", "C"]],
        mark: ["C"],
        labels: { B: "main", C: "feature/login" },
      },
      caption: "The goal: C lives on its own branch, and main is back at B.",
    },
    {
      steps: {
        indexes: false,
        frames: [
          { cells: ["A", "B", "C"], mark: ["C"], labels: { main: 2 }, note: "You made commit C on main by mistake. It belongs on a feature branch." },
          { cells: ["A", "B", "C"], mark: ["C"], labels: { main: 2, login: 2 }, note: "`git branch feature/login` puts a new label on C. Here the label is called login." },
          { cells: ["A", "B", "C"], mark: ["B"], labels: { main: 1, login: 2 }, note: "`git reset --hard origin/main` moves main back to B. C is safe, because login still points to it." },
          { cells: ["A", "B", "C"], mark: ["C"], labels: { main: 1, login: 2 }, note: "You switch to the feature branch and carry on from C." },
        ],
      },
    },

    { code: `# 1. a new branch that holds the commit
git branch feature/login

# 2. move main back to match GitHub
git reset --hard origin/main

# 3. continue on the right branch
git switch feature/login` },
    "Step 1 is the important one. Once a branch points at the commit, step 2 cannot lose it. Only do this if the commit was not pushed.",

    { heading: "Fix the last commit: amend" },
    "A typo in the message, or a file you forgot to add? Do not make a second commit. Change the last one.",
    { code: `# fix the message
git commit --amend -m "add login form"

# add a forgotten file, keep the message
git add forgotten.js
git commit --amend --no-edit` },
    "Amend replaces the last commit with a new one, so its ID changes. Use it only before you push. After a push, make a new commit instead.",

    { heading: "Reset or revert?" },
    {
      compare: [
        { title: "reset", tone: "plain", lines: ["Moves the branch back", "Commits disappear from the branch", "For commits only on your computer"] },
        { title: "revert", tone: "plain", lines: ["Adds a new commit that cancels an old one", "History stays complete", "For commits already pushed and shared"] },
      ],
      caption: "Ask one question: did anyone else get this commit? If yes, revert.",
    },

    { heading: "Other quick fixes" },
    {
      table: [
        ["Problem", "Fix"],
        ["You staged the wrong file", "`git restore --staged <file>`"],
        ["Push rejected: remote has new work", "`git pull --rebase`, then `git push`"],
        ["Stuck in a merge you do not want", "`git merge --abort`"],
        ["Stuck in a rebase you do not want", "`git rebase --abort`"],
        ["Lost a commit after a reset", "`git reflog`, then `git switch -c rescue <id>`"],
        ["Committed a secret", "Rotate the key first, then clean the history"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Typing commands from a forum answer without reading them. Many fixes use `--hard` or `--force`.",
        "Making new changes while confused. Stop, run `git status`, then `git log --oneline -5`.",
        "Amending or resetting a commit that you already pushed.",
      ],
    },
    { note: "When in doubt, make a branch at your current commit before you try a fix: `git branch backup`. If the fix goes wrong, your work is still there." },
  ],
  quiz: [
    ask("What does a detached HEAD mean?", ["HEAD points at a commit, not a branch", "The repository is broken", "You have no commits"], 0, "You checked out a commit directly."),
    ask("You committed on `main` by mistake and have not pushed. What do you do first?", ["Create a branch at that commit", "Run `git reset --hard` at once", "Delete `main`"], 0, "Then the commit has a branch before you move `main` back."),
    ask("When is `git commit --amend` safe?", ["Before you push the commit", "After everyone pulled it", "Never"], 0, "It changes the commit's ID, so it must not be shared yet."),
    ask("A bad commit was already pushed. Which undo is right?", ["`git revert`", "`git reset --hard`", "`git commit --amend`"], 0, "Revert adds a new commit and rewrites nothing."),
  ],
};

export default lesson;
