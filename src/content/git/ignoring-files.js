import { ask } from "@/content/ask";

const lesson = {
  id: "ignoring-files",
  title: "Ignoring files",
  minutes: 7,
  body: [
    { definition: "A `.gitignore` file is a plain text file that lists the files and folders Git should leave alone. Git will not show them in `git status` and will not add them to a commit." },
    "Not everything in a project folder belongs in its history. Some files are private, some are made by a tool and can be built again, and some are just noise from your computer. Telling Git to ignore them keeps the history small, clean and safe.",

    {
      steps: {
        lanes: ["Project folder", "Git tracks", "Git ignores"],
        frames: [
          { lanes: [["app.js", "notes.txt", ".env", "node_modules"], [], []], note: "A project has your code, private settings (.env) and a big folder made by a tool (node_modules)." },
          { lanes: [["app.js", "notes.txt", ".env", "node_modules", ".gitignore"], [], []], mark: [".gitignore"], note: "You create a .gitignore file and list what Git should leave alone: .env and node_modules/." },
          { lanes: [[], ["app.js", "notes.txt", ".gitignore"], [".env", "node_modules"]], mark: [".env", "node_modules"], note: "Git still tracks the rest. It skips the ignored files. They do not show in git status, and git add . will not add them." },
        ],
      },
    },

    { heading: "What should not be tracked" },
    {
      table: [
        ["Kind of file", "Examples", "Why leave it out"],
        ["Secrets", "`.env`, API keys, passwords", "Anyone who can read the repository can read them"],
        ["Dependencies", "`node_modules/`", "Large, and rebuilt by one install command"],
        ["Build output", "`dist/`, `build/`, `__pycache__/`", "Made from your code, so it only adds noise"],
        ["System files", "`.DS_Store`, `Thumbs.db`", "Created by your operating system, not by you"],
        ["Large data files", "Big downloads and exports", "They slow down every copy of the repository"],
      ],
    },

    {
      compare: [
        { title: "Tracked and shared", tone: "good", code: true, lines: ["src/", "README.md", ".gitignore", "package.json"] },
        { title: "Ignored, stays on your computer", code: true, lines: [".env", "node_modules/", "dist/", ".DS_Store"] },
      ],
      caption: "Ignored files stay in your folder. Git never lists them and never commits them.",
    },

    { heading: "Creating a .gitignore file" },
    "Put the file in the root folder of your repository, next to the `.git` folder. Git reads it and skips everything that matches a line in it. Use `#` to start a comment.",
    { code: `touch .gitignore` },
    "Here is a typical file for a small project.",
    {
      language: "ignore",
      code: `# environment variables
.env

# Python
__pycache__/
*.pyc
venv/

# OS files
.DS_Store
Thumbs.db

# build output
dist/
build/`,
    },

    { heading: "The pattern rules" },
    { syntax: `name.txt      # one file with this name
folder/       # a folder and everything in it
*.log         # every file ending in .log
!keep.log     # an exception: do not ignore this one`, language: "ignore" },
    {
      table: [
        ["Pattern", "What it ignores"],
        ["`secret.txt`", "A file named `secret.txt`, anywhere in the repository"],
        ["`node_modules/`", "The whole folder and everything inside it"],
        ["`*.log`", "All files with the `.log` extension"],
        ["`!important.log`", "An exception. Keep this file even though `*.log` is ignored above it"],
        ["`.env`", "The file with environment variables, secrets and API keys"],
      ],
    },
    "The `!` means not. Read `!important.log` as \"not important.log\". It must come after the rule it overrides, because Git reads the lines from top to bottom.",
    {
      language: "ignore",
      code: `# ignore every log file...
*.log

# ...except this one
!important.log`,
    },

    { heading: "Keeping an empty folder" },
    "Git tracks files, not folders. A folder with nothing in it is invisible to Git. The usual trick is to put a placeholder file inside it. The name `.gitkeep` is a convention, not a Git feature.",
    {
      code: `mkdir logs
touch logs/.gitkeep
git add logs/.gitkeep`,
    },

    { heading: "A file that is already tracked" },
    "A `.gitignore` rule only affects files Git has not seen yet. If you committed a file first and ignored it later, Git keeps tracking it. Remove it from tracking, and keep your own copy on disk, with `--cached`.",
    { syntax: `git rm --cached <file>
git commit -m "<message>"` },
    {
      table: [
        ["Part", "What it means"],
        ["`git rm`", "Removes a file from Git"],
        ["`--cached`", "Only from Git's records. The file stays on your disk"],
        ["`<file>`", "The path of the file to stop tracking"],
        ["`git commit`", "Saves the change, so the file is no longer tracked from this commit on"],
      ],
    },
    {
      code: `git rm --cached notes.txt
git commit -m "stop tracking notes.txt"`,
      output: `rm 'notes.txt'
[main 4f2a9c1] stop tracking notes.txt
 1 file changed, 0 insertions(+), 0 deletions(-)
 delete mode 100644 notes.txt`,
    },
    "Old commits still contain the file. If it held a password or a key, removing it from tracking is not enough. Change the secret right away.",

    { heading: "When to set it up" },
    {
      list: [
        "On day one, before your first commit. Fixing it later is harder.",
        "Whenever a new tool adds a folder of generated files to your project.",
        "Always for anything that holds a secret.",
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Adding a file to `.gitignore` after it was committed and expecting it to disappear. Use `git rm --cached`.",
        "Putting an exception such as `!important.log` before the rule it should override.",
        "Committing a `.env` file and then only deleting it. The secret stays in the old commits, so it must be replaced.",
        "Expecting Git to keep an empty folder. Add a `.gitkeep` file inside it.",
      ],
    },
    { note: "Many languages and tools publish a ready-made `.gitignore` for their projects. Start from one of those and add your own lines on top." },
  ],
  quiz: [
    ask("Where does the `.gitignore` file usually go?", ["Inside the `.git` folder", "In the root folder of the repository", "On GitHub only"], 1, "Put it in the root, next to the `.git` folder."),
    ask("What does `!important.log` do?", ["Deletes the file", "Keeps the file tracked even if `*.log` is ignored", "Ignores the file twice"], 1, "The `!` makes it an exception to an earlier rule."),
    ask("A file was committed before you ignored it. What stops Git tracking it?", ["Nothing, it is automatic", "`git rm --cached <file>` and a commit", "Renaming the folder"], 1, "Ignore rules only apply to files Git has not tracked yet."),
    ask("How do you keep an empty folder in Git?", ["Add a placeholder file such as `.gitkeep`", "Run `git init` in it", "You cannot"], 0, "Git tracks files, so the folder needs one file inside."),
  ],
};

export default lesson;
