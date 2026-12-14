import { ask } from "@/content/ask";

const lesson = {
  id: "core-commands",
  title: "The core commands",
  minutes: 9,
  body: [
    { definition: "Four commands cover most of your daily Git work: `git status` to look, `git add` to stage, `git commit` to save and `git log` to review." },
    "Learn these four well and you can already use Git on every project. Everything else in this course builds on them.",

    {
      flow: ["status", "add", "commit", "log"],
      caption: "The daily rhythm: look at what changed, stage it, save it, review the history.",
    },

    { heading: "git status" },
    "Shows the current state of the repository: what is staged, changed or untracked.",
    { code: "git status\ngit status -s" },

    { heading: "git add" },
    "Stages changes for the next commit. You choose exactly what goes into it.",
    { code: "# stage one file\ngit add README.md\n\n# stage all changes\ngit add .\n\n# stage all files of one type\ngit add *.py" },
    "Using `git add .` is quick, but read `git status` first so you know what you are staging.",

    { heading: "git commit" },
    "Saves a snapshot of what is staged, with a message that says what changed and why.",
    { syntax: "git commit -m \"<message>\"\ngit commit -am \"<message>\"" },
    {
      table: [
        ["Part", "What it means"],
        ["`-m`", "Gives the message on the command line"],
        ["`-a`", "Stages every tracked file that changed, then commits"],
        ["`\"<message>\"`", "A short summary of the change"],
      ],
    },
    { code: "git commit -m \"add readme file\"\n\n# stage and commit tracked files in one step\ngit commit -am \"fix typo in main script\"" },
    { note: "`git commit -am` only works for files Git already tracks. A brand-new file must be added with `git add` first." },

    { heading: "git log" },
    "Shows the commit history, newest first.",
    { code: "git log\n\n# compact view\ngit log --oneline\n\n# last 5 commits\ngit log --oneline -5\n\n# graph view\ngit log --oneline --graph --all" },

    { heading: "The Git lifecycle" },
    "Every file is in one of four states. The commands move a file from one state to the next.",
    {
      steps: {
        lanes: ["Untracked", "Unmodified", "Modified", "Staged"],
        frames: [
          { lanes: [[], ["app.js"], [], []], note: "app.js is tracked and has not changed. This is the calm state." },
          { lanes: [["notes.txt"], ["app.js"], [], []], mark: ["notes.txt"], note: "You create notes.txt. Git sees it but does not track it yet." },
          { lanes: [[], ["app.js"], [], ["notes.txt"]], mark: ["notes.txt"], note: "`git add notes.txt` starts tracking it and stages it." },
          { lanes: [[], ["app.js", "notes.txt"], [], []], mark: ["notes.txt"], note: "`git commit` saves the staged file. Both files are unchanged since the last commit." },
          { lanes: [[], ["notes.txt"], ["app.js"], []], mark: ["app.js"], note: "You edit app.js. Git now shows it as modified." },
          { lanes: [[], ["notes.txt"], [], ["app.js"]], mark: ["app.js"], note: "`git add app.js` stages the change." },
          { lanes: [[], ["notes.txt", "app.js"], [], []], mark: ["app.js"], note: "`git commit` saves it. Back to the calm state." },
        ],
      },
    },
    {
      code: "# edit files, then:\ngit status                  # what changed?\ngit add .                   # stage it\ngit commit -m \"msg\"         # save it\ngit log --oneline           # review it",
    },

    { heading: "Reference" },
    {
      table: [
        ["Command", "What it does"],
        ["`git status`", "Shows staged, modified and untracked files"],
        ["`git status -s`", "Compact two-column summary of the repository"],
        ["`git add .`", "Stages all changes in the current directory"],
        ["`git commit -m`", "Creates a snapshot with a descriptive message"],
        ["`git commit -am`", "Stages tracked files and commits in one step"],
        ["`git log --oneline`", "One-line summary of each commit"],
        ["`git log --graph --all`", "Shows branch and merge history as a graph"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Using `git add .` without checking `git status`, and staging a file you did not mean to include, such as a `.env`.",
        "Writing messages like `update` or `fix`. A good message says what changed.",
        "Expecting `git commit -am` to include new files. Untracked files are skipped.",
        "Committing with no `-m`, which opens a text window you may not know how to leave.",
      ],
    },
  ],
  quiz: [
    ask("Which command stages every change in the current directory?", ["`git commit .`", "`git status .`", "`git add .`"], 2, "`git add .` moves all changes into the staging area."),
    ask("What does `git commit -am \"msg\"` skip?", ["Tracked files that changed", "New, untracked files", "The commit message"], 1, "`-a` only stages files Git already tracks."),
    ask("Which command gives a compact, one-line-per-commit history?", ["`git log --oneline`", "`git status -s`", "`git add -p`"], 0, "`--oneline` shortens each commit to one line."),
    ask("What is the right order of the daily loop?", ["commit, add, status, log", "status, add, commit, log", "log, commit, status, add"], 1, "Look, stage, save, review."),
  ],
};

export default lesson;
