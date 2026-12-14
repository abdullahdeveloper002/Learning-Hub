import { ask } from "@/content/ask";

const lesson = {
  id: "undoing-mistakes",
  title: "Undoing mistakes",
  minutes: 10,
  body: [
    { definition: "Undoing in Git means moving a change backwards. The right tool depends on how far the change has gone: only edited, staged, committed, or already pushed." },
    "Git gives you several ways to undo work. Choosing the right one is a real skill. The key question is always the same: did anyone else get this commit? If yes, do not rewrite history. Add a new commit that cancels the old one.",

    {
      flow: ["Edited", "Staged", "Committed", "Pushed"],
      via: ["git add", "git commit", "git push"],
      caption: "Four places a change can be. The further right, the more careful the undo must be.",
    },
    {
      table: [
        ["Where the change is", "How to undo it"],
        ["Edited, not staged", "`git restore <file>`"],
        ["Staged, not committed", "`git restore --staged <file>`"],
        ["Committed, not pushed", "`git reset`"],
        ["Pushed and shared", "`git revert`"],
      ],
    },

    {
      steps: {
        lanes: ["Working directory", "Staging area"],
        frames: [
          { lanes: [["app.js edit", "secret.txt edit"], []], note: "Two files have edits. Nothing is staged." },
          { lanes: [[], ["app.js edit", "secret.txt edit"]], note: "`git add .` stages both. But secret.txt should not go into the next commit." },
          { lanes: [["secret.txt edit"], ["app.js edit"]], mark: ["secret.txt edit"], note: "`git restore --staged secret.txt` unstages it. The edit is still in the file." },
          { lanes: [[], ["app.js edit"]], note: "`git restore secret.txt` throws the edit away. The file goes back to the last commit. This cannot be undone." },
          { lanes: [[], []], note: "`git commit` saves only the staged change, app.js. Both mistakes are fixed." },
        ],
      },
    },

    { heading: "Undo edits in the working directory" },
    "`git restore` puts a file back to the version in the last commit. The edits you made are gone for good, because Git never saved them.",
    { syntax: `git restore <file>
git restore .` },
    {
      table: [
        ["Part", "What it means"],
        ["`<file>`", "Discards the unstaged edits to that file"],
        ["`.`", "Discards all unstaged edits in the current folder"],
      ],
    },
    {
      code: `# discard edits to one file
git restore filename.py

# discard all unstaged edits
git restore .`,
    },

    { heading: "Unstage a file" },
    "You staged something by mistake. This takes it out of the staging area but leaves your edits in the file.",
    {
      code: `# unstage one file (keeps your edits)
git restore --staged filename.py

# unstage everything
git restore --staged .`,
    },

    { heading: "Reset: move the branch back" },
    "`git reset` moves the branch pointer to an earlier commit, so the later commits are no longer part of the branch. `HEAD~1` means one commit before the current one.",
    {
      commits: {
        lanes: [""],
        nodes: { A: [0, 0], B: [1, 0], C: [2, 0] },
        edges: [["A", "B"], ["B", "C"]],
        mark: ["C"],
        labels: { C: "main" },
      },
      caption: "Before: main points at C.",
    },
    {
      commits: {
        lanes: [""],
        nodes: { A: [0, 0], B: [1, 0], C: [2, 0] },
        edges: [["A", "B"], ["B", "C"]],
        ghost: ["C"],
        mark: ["B"],
        labels: { B: "main" },
      },
      caption: "After `git reset --hard HEAD~1`: main points at B, and C is gone from the branch.",
    },
    {
      table: [
        ["Command", "The last commit", "Your file changes"],
        ["`git reset --soft HEAD~1`", "Undone", "Kept, and still staged"],
        ["`git reset --hard HEAD~1`", "Undone", "Deleted"],
      ],
    },
    {
      code: `# undo the last commit, keep the work staged
git reset --soft HEAD~1

# undo the last commit and throw the work away
git reset --hard HEAD~1`,
    },
    "`--hard` permanently deletes uncommitted work and the last commit. Use it only when you are sure.",

    { heading: "When not to use a hard reset" },
    {
      list: [
        "After you have already pushed to GitHub. Use `git revert` instead.",
        "When you are not sure what you would lose.",
        "On a shared branch that other people depend on.",
      ],
    },

    { heading: "Revert: undo safely" },
    "`git revert` does not delete anything. It makes a new commit that does the opposite of an older one. The history stays complete, so it is safe on shared branches.",
    { syntax: `git revert <commit>` },
    {
      commits: {
        lanes: [""],
        nodes: { A: [0, 0], B: [1, 0], C: [2, 0], "C'": [3, 0] },
        edges: [["A", "B"], ["B", "C"], ["C", "C'"]],
        mark: ["C'"],
        labels: { "C'": "main" },
      },
      caption: "C' is a new commit that reverses the changes from C. C itself stays in the history.",
    },
    {
      code: `# undo the latest commit
git revert HEAD

# undo a specific commit
git revert a1b2c3d`,
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Using `git reset --hard` on commits you already pushed. Your teammates then disagree with your history.",
        "Running `git restore .` without checking `git diff`. Unsaved edits cannot be recovered.",
        "Mixing up unstaging and discarding. `--staged` only unstages; without it you discard the edits.",
        "Forgetting that `HEAD~1` means one commit back, and `HEAD~2` means two.",
      ],
    },
    { note: "A simple rule: if the commit is only on your machine, you can rewrite it. Once it is pushed and shared, revert it." },
  ],
  quiz: [
    ask("How do you unstage a file but keep your edits?", ["`git restore --staged <file>`", "`git reset --hard`", "`git revert HEAD`"], 0, "`--staged` only touches the staging area."),
    ask("What does `git reset --hard HEAD~1` do to uncommitted work?", ["Keeps it staged", "Permanently deletes it", "Pushes it"], 1, "`--hard` throws away the commit and your uncommitted changes."),
    ask("Which command is safe for a commit that was already pushed?", ["`git reset --hard`", "`git revert <commit>`", "`git restore .`"], 1, "Revert adds a new commit and rewrites nothing."),
    ask("What is C' in the revert picture?", ["A copy of C", "A new commit that undoes C", "The old commit renamed"], 1, "It holds the opposite changes of C, and C stays in history."),
  ],
};

export default lesson;
