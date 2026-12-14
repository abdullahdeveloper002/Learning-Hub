import { ask } from "@/content/ask";

const lesson = {
  id: "merge-conflicts",
  title: "Merge conflicts",
  minutes: 9,
  body: [
    { definition: "A merge conflict happens when Git cannot combine two changes to the same lines on its own. Git stops and asks you to choose." },
    "Conflicts look scary the first time, but they are a normal part of team work. Git is not broken. It is telling you that two people made different decisions about the same lines, and only a person can decide which one is right.",

    {
      steps: {
        lanes: ["main", "dev", "File after the merge"],
        stack: [2],
        frames: [
          { lanes: [["color: red"], ["color: blue"], []], note: "Both branches changed the same line of the same file. main says red. dev says blue." },
          { lanes: [["color: red"], ["color: blue"], [">>>>>>> dev", "color: blue", "=======", "color: red", "<<<<<<< main"]], mark: ["<<<<<<< main", "=======", ">>>>>>> dev"], note: "Git cannot choose. It writes both versions into the file, between markers, and stops the merge." },
          { lanes: [["color: red"], ["color: blue"], ["color: blue"]], mark: ["color: blue"], note: "You open the file, delete the markers and keep the line you want. Here you keep blue." },
          { lanes: [["color: red"], ["color: blue"], ["color: blue"]], done: ["color: blue"], note: "Then `git add` the file and `git commit`. The conflict is solved and the merge is finished." },
        ],
      },
    },

    { heading: "Why conflicts happen" },
    {
      list: [
        "Two people edit the same line.",
        "You edit a file locally while someone else pushes a change to it.",
        "You merge or rebase branches whose edits overlap.",
      ],
    },
    {
      commits: {
        lanes: ["main", "feature/search"],
        nodes: { A: [0, 0], B: [1, 0], E: [2, 0], C: [2, 1] },
        edges: [["A", "B"], ["B", "E"], ["B", "C"]],
        mark: ["C", "E"],
      },
      caption: "After splitting at B, both C (your branch) and E (main) changed line 10 of the same file. Git cannot pick a winner, so that is a conflict.",
    },

    { heading: "Resolving a conflict" },
    "You start with a normal merge. If there is a conflict, Git says so and leaves the file half merged.",
    {
      code: `git merge feature/search`,
      output: `Auto-merging filename.py
CONFLICT (content): Merge conflict in filename.py
Automatic merge failed; fix conflicts and then commit the result.`,
    },
    "Open the conflicted file. Git has written markers around the lines that disagree.",
    {
      language: "text",
      code: `<<<<<<< HEAD
your version
=======
their version
>>>>>>> feature/search`,
    },
    {
      table: [
        ["Marker", "What it means"],
        ["`<<<<<<< HEAD`", "The start. Below it is the version from your current branch"],
        ["`=======`", "The divider between the two versions"],
        ["`>>>>>>> feature/search`", "The end. Above it is the version from the branch you are merging in"],
      ],
    },
    "Fix the file so that it holds the code you really want. That may be your version, theirs, or a mix of both. Then delete all three marker lines. Finally tell Git the conflict is resolved by staging the file and committing.",
    {
      list: [
        "Run `git status` to see which files are in conflict.",
        "Open each one and edit it to the final code. Remove every marker.",
        "Stage the file with `git add`.",
        "Commit to finish the merge.",
      ],
    },
    {
      code: `git add filename.py
git commit -m "resolve merge conflict in filename.py"`,
    },
    "Before you commit, test the result. A file with no markers can still be wrong, because a merge only checks the text, not that the code works.",

    { heading: "Understanding git diff" },
    "`git diff` shows the differences between two places. It is useful before you stage and also when you are sorting out a conflict.",
    {
      table: [
        ["Command", "What it compares"],
        ["`git diff`", "Your working directory with the staging area (unstaged changes)"],
        ["`git diff --staged`", "The staging area with the last commit, `HEAD` (staged changes)"],
        ["`git diff <file>`", "The same, for one file. It also shows conflict markers in that file"],
      ],
    },
    {
      code: `# see unstaged changes
git diff

# see staged changes
git diff --staged

# see conflict markers in a file
git diff filename.py`,
    },

    { heading: "Giving up: abort the merge" },
    "If you are stuck, you can go back to the state before the merge. Your files return to how they were before you ran `git merge`.",
    { code: `git merge --abort` },

    { heading: "Avoiding conflicts" },
    {
      list: [
        "Pull before you start work, and pull before you push.",
        "Keep branches short-lived, so they drift less from `main`.",
        "Tell your teammates when you are changing a shared file.",
      ],
    },
    {
      code: `# pull before starting work
git pull origin main

# pull before pushing
git pull origin main
git push origin main`,
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Committing a file that still has `<<<<<<<` markers in it.",
        "Always taking your version without reading the other one, and silently deleting a teammate's work.",
        "Resolving the conflict but not testing the result.",
        "Forgetting `git add` after fixing the file, so Git still thinks the conflict is open.",
      ],
    },
    { note: "Use `git merge --abort` freely. Starting the merge again is cheap, and it is better than guessing in the middle of a conflict." },
  ],
  quiz: [
    ask("What is a merge conflict?", ["Git cannot combine two changes to the same lines automatically", "A branch that has no commits", "An error in GitHub"], 0, "A person has to choose the correct version."),
    ask("What do you do with the `<<<<<<<`, `=======` and `>>>>>>>` lines?", ["Leave them in the file", "Delete them after choosing the code to keep", "Add them to `.gitignore`"], 1, "They are only markers from Git. The final file must not contain them."),
    ask("After fixing the file, which steps finish the merge?", ["`git switch main`", "`git tag`", "`git add` then `git commit`"], 2, "Staging says it is resolved, and the commit completes the merge."),
    ask("Which command cancels a merge in progress?", ["`git diff --staged`", "`git restore .`", "`git merge --abort`"], 2, "It returns your files to the state before the merge."),
  ],
};

export default lesson;
