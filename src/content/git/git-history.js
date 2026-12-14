import { ask } from "@/content/ask";

const lesson = {
  id: "git-history",
  title: "Git history",
  minutes: 8,
  body: [
    { definition: "Git history is the record of every commit in a repository. You can search it, compare its points and read what each commit changed." },
    "A commit is never just a number in a list. It stores who made it, when, why (the message) and exactly what changed. That makes the history a record you can ask questions, which is most of what a senior developer does when they need to understand old code.",

    {
      steps: {
        indexes: false,
        frames: [
          { cells: ["C3", "C2", "C1"], mark: ["C3"], labels: { log: 0 }, note: "git log starts at the newest commit, C3, and prints it." },
          { cells: ["C3", "C2", "C1"], mark: ["C2"], labels: { log: 1 }, note: "Every commit remembers its parent, the commit before it. Git follows that link to C2." },
          { cells: ["C3", "C2", "C1"], mark: ["C1"], labels: { log: 2 }, note: "Then to C1. C1 has no parent, so the list ends. You have read the whole history." },
        ],
      },
    },

    { heading: "Commit IDs" },
    "Every commit gets a unique ID, called a hash or SHA. It is a long string of letters and digits. In day-to-day work, the first 7 characters are enough, and Git shows them for you in `git log --oneline`.",
    {
      code: `git log --oneline`,
      output: `a1b2c3d add login page
9f8e7d6 add navigation bar
3c4d5e6 initial commit`,
    },

    { heading: "Viewing the history" },
    { syntax: `git log [options] [-- <file>]` },
    {
      table: [
        ["Command", "What it shows"],
        ["`git log`", "The full log: ID, author, date and message of each commit"],
        ["`git log --oneline`", "One line per commit"],
        ["`git log --stat`", "Each commit with the files it changed"],
        ["`git log --oneline -- README.md`", "Only the commits that touched `README.md`"],
        ["`git log --oneline --graph --all --decorate`", "A picture of all branches, merges and tags"],
      ],
    },
    {
      code: `# full log
git log

# one line per commit
git log --oneline

# with file changes
git log --stat

# history for one file
git log --oneline -- README.md`,
    },

    { heading: "Reading the commit graph" },
    "When a project has branches, the history is not a straight line. `git log --oneline --graph --all --decorate` draws it as a graph. Read it from left to right. Branches split, work happens in parallel, then a merge commit joins them. A tag is a label pinned to one commit.",
    {
      commits: {
        lanes: ["main", "branch"],
        nodes: { A: [0, 0], B: [1, 0], E: [2, 0], M: [4, 0], C: [2, 1], D: [3, 1] },
        edges: [["A", "B"], ["B", "E"], ["E", "M"], ["B", "C"], ["C", "D"], ["D", "M"]],
        mark: ["M"],
        labels: { B: "v1.0.0" },
      },
      caption: "C and D were made on a branch while E was made on main. M is the merge commit that joins them.",
    },
    "A tag such as `v1.0.0` stays on the commit it was made on, here B, even as `main` moves forward. You will meet tags in their own lesson.",

    { heading: "Inspecting older versions" },
    "You can look at any commit without changing your files. Use the ID you found in the log.",
    {
      table: [
        ["Command", "What it does"],
        ["`git show <commit>`", "Shows what one commit changed"],
        ["`git show <commit>:<file>`", "Shows a file as it was at that commit"],
        ["`git diff <commit> <commit>`", "Compares two commits"],
        ["`git log --oneline --grep=\"login\"`", "Finds commits whose message contains a word"],
        ["`git log --oneline --since=... --until=...`", "Finds commits between two dates"],
      ],
    },
    {
      code: `# see what changed in a commit
git show a1b2c3d

# see a file at a past commit
git show a1b2c3d:README.md

# compare two commits
git diff a1b2c3d b2c3d4e

# search commit messages
git log --oneline --grep="login"

# see commits by date
git log --oneline --since="2025-01-01" --until="2025-06-01"`,
    },

    { heading: "Visiting an old commit" },
    "If you want to see the whole project as it was, check out the commit. Git moves you to that point and your files change to match. This is a look-around mode: do not start new work here. When you are done, switch back to your branch.",
    {
      code: `# temporarily view old code
git checkout a1b2c3d

# return to the latest
git switch main`,
    },
    "While you are on an old commit Git says you are in a detached HEAD state. That only means you are not on a branch. Commits made now would belong to no branch and are easy to lose, so switch back before you edit.",

    { heading: "Common mistakes" },
    {
      list: [
        "Reading `git log` as one straight line when the project has branches. Add `--graph --all`.",
        "Typing a whole 40-character ID. Seven characters are usually enough.",
        "Making new commits while checked out on an old commit. Switch back to your branch first.",
        "Using `git show` on a file path without the colon. The form is `<commit>:<file>`.",
      ],
    },
    { note: "When a bug appears, `git log --oneline -- <file>` followed by `git show <commit>` is often the fastest way to learn why a line looks the way it does." },
  ],
  quiz: [
    ask("How many characters of a commit ID do you usually need?", ["All 40", "The first 7", "Only the last 2"], 1, "Seven characters are normally unique, and `--oneline` shows them."),
    ask("Which command draws branches and merges as a graph?", ["`git log --stat`", "`git show`", "`git log --oneline --graph --all`"], 2, "`--graph --all` shows every branch in one picture."),
    ask("Which command shows a file as it was at an old commit?", ["`git show <commit>:<file>`", "`git restore <file>`", "`git tag`"], 0, "The colon separates the commit from the path."),
    ask("What does `git switch main` do after checking out an old commit?", ["Deletes the old commit", "Returns you to the latest work on `main`", "Merges the commit"], 1, "It leaves the look-around mode and puts you back on your branch."),
  ],
};

export default lesson;
