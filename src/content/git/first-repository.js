import { ask } from "@/content/ask";

const lesson = {
  id: "first-repository",
  title: "Your first repository",
  minutes: 8,
  body: [
    { definition: "A repository is a project folder that Git tracks. You create one with `git init`, or you copy an existing one with `git clone`." },
    "A repository starts with one command, run inside your project folder. After that, Git watches the folder and keeps its history in a hidden `.git` directory.",

    {
      steps: {
        indexes: false,
        frames: [
          { cells: ["index.html", "style.css"], note: "A normal project folder with two files. Git is not watching it yet." },
          { cells: ["index.html", "style.css", ".git"], mark: [".git"], note: "`git init` creates a hidden folder called .git inside it. This is where Git keeps the whole history." },
          { cells: ["index.html", "style.css", ".git"], mark: [".git"], done: ["index.html", "style.css"], note: "Now the folder is a repository: your files plus the history in .git. Nothing is saved yet. Your first commit comes next." },
        ],
      },
    },

    { heading: "Create a repository" },
    { syntax: "git init\ngit init <folder-name>" },
    {
      table: [
        ["Part", "What it means"],
        ["`git init`", "Start tracking the current folder"],
        ["`git init <folder-name>`", "Create a new folder and start tracking it"],
      ],
    },
    { code: "mkdir my-project\ncd my-project\ngit init" },
    "This creates the hidden `.git` folder. Run `git init` only once per project. Running it again in a folder that is already a repository is not needed.",

    {
      compare: [
        { title: "Before git init", lines: ["A normal folder of files", "Git is not watching it", "There is no history yet"] },
        { title: "After git init", tone: "good", lines: ["The folder has a hidden `.git` folder", "Git tracks changes to your files", "History starts with your first commit"] },
      ],
      caption: "`git init` adds the `.git` folder. Your own files do not change.",
    },

    { heading: "Clone an existing repository" },
    "If the project already exists on GitHub, you do not start from nothing. `git clone` downloads a complete copy to your machine: the files, the full history and the link back to the remote.",
    { syntax: "git clone <repository-url>" },
    { code: "git clone https://github.com/username/repo-name.git" },

    { heading: "What is inside a repository" },
    { code: "my-project/\n  .git/        (hidden folder, all history lives here)\n  index.html\n  style.css\n  app.js", language: "text" },
    "Your own files are the ones you see and edit. The `.git` folder is Git's database.",
    { note: "Never delete or edit the `.git` folder by hand. Deleting it destroys the entire version history of the project. The files stay, but Git forgets everything." },

    { heading: "Check the status" },
    "`git status` is the command you will use most. It shows which files are new, changed or staged. Run it often, especially before you commit.",
    { code: "git status\n\n# a short summary\ngit status -s" },
    "A full status looks like this.",
    {
      code: "git status",
      output: "On branch main\nChanges to be committed:\n        new file:   index.html\n\nChanges not staged for commit:\n        modified:   style.css\n\nUntracked files:\n        app.js",
    },
    {
      table: [
        ["Group", "Meaning", "What to do"],
        ["Staged (green)", "Added to the staging area and ready for the next commit", "Run `git commit`"],
        ["Modified (yellow)", "Changed on disk but not staged yet", "Run `git add` to stage it"],
        ["Untracked (red)", "A new file Git has never tracked", "Run `git add` to start tracking it"],
      ],
    },
    "`git status -s` prints the same information in a compact, two-column form that is quick to scan.",

    { heading: "Common mistakes" },
    {
      list: [
        "Running `git init` in your home folder or in a folder that holds many projects. Initialise the one project folder instead.",
        "Running `git clone` and then `git init` inside the copy. A clone is already a repository.",
        "Skipping `git status`. It is free, it changes nothing, and it prevents most surprises.",
      ],
    },
    { note: "Make `git status` a reflex: run it before you stage and again before you commit. It never changes anything, so it is always safe." },
  ],
  quiz: [
    ask("Which command turns the current folder into a repository?", ["`git clone`", "`git init`", "`git status`"], 1, "`git init` creates the `.git` folder and starts tracking."),
    ask("What does `git clone` copy?", ["Files, full history and the remote link", "Only the latest files", "Just the `.git` folder name"], 0, "A clone is a complete copy of the repository."),
    ask("A brand-new file that Git has never tracked shows up as...", ["Staged", "Modified", "Untracked"], 2, "New files are untracked until you `git add` them."),
    ask("What happens if you delete the `.git` folder?", ["Nothing, it is a cache", "The project's history is lost", "GitHub deletes the repository"], 1, "The `.git` folder holds all the history. Your working files stay, but the history is gone."),
  ],
};

export default lesson;
