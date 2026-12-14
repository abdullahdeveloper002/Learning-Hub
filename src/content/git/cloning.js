import { ask } from "@/content/ask";

const lesson = {
  id: "cloning",
  title: "Cloning projects",
  minutes: 6,
  body: [
    { definition: "Cloning downloads a complete copy of a remote repository: the project files, the full history, and the link back to the remote, all in one step." },
    "You clone when a project already exists, for example your own repository on another computer, or a team project you have just joined. After the clone you can work as usual, because the remote is already connected as `origin`.",

    {
      sequence: {
        actors: ["You", "GitHub"],
        steps: [
          ["You", "GitHub", "git clone <url>"],
          ["GitHub", "You", "files + full history", "reply"],
          ["You", "You", "edit and commit"],
          ["You", "GitHub", "git push"],
        ],
      },
      caption: "You download the project once. After that you commit on your machine and send the work back with `git push`.",
    },

    {
      // A copy has an invisible mark after its name, so it appears as a new box
      // instead of the first box moving.
      steps: {
        lanes: ["GitHub", "Your computer"],
        frames: [
          { lanes: [["C1", "C2", "C3"], []], note: "The project lives on GitHub with three commits. Your computer has nothing yet." },
          { lanes: [["C1", "C2", "C3"], ["C1​", "C2​", "C3​"]], note: "`git clone` copies the whole project and its full history to your computer." },
          { lanes: [["C1", "C2", "C3"], ["C1​", "C2​", "C3​", "C4"]], mark: ["C4"], note: "You commit your own work, C4. Only your computer has it." },
          { lanes: [["C1", "C2", "C3", "C4​"], ["C1​", "C2​", "C3​", "C4"]], mark: ["C4​"], note: "`git push` sends C4 to GitHub." },
          { lanes: [["C1", "C2", "C3", "C4​", "C5"], ["C1​", "C2​", "C3​", "C4"]], mark: ["C5"], note: "A teammate pushes C5 to GitHub. You do not have it yet." },
          { lanes: [["C1", "C2", "C3", "C4​", "C5"], ["C1​", "C2​", "C3​", "C4", "C5​"]], mark: ["C5​"], note: "`git pull` brings C5 to your computer. Both sides match again." },
        ],
      },
    },

    { heading: "Two ways to clone" },
    {
      table: [
        ["", "HTTPS", "SSH"],
        ["Setup", "None. Works straight away", "Create an SSH key pair once"],
        ["Sign in", "GitHub username and a personal access token when you push", "No password after the key is set up"],
        ["Best for", "Getting started", "Daily use"],
      ],
    },
    { syntax: `git clone <repository-url> [folder-name]` },
    {
      table: [
        ["Part", "What it means"],
        ["`<repository-url>`", "The address copied from the green Code button on GitHub"],
        ["`[folder-name]`", "Optional. The folder to create. If you leave it out, Git uses the repository name"],
      ],
    },
    { code: `# HTTPS (easiest to start)
git clone https://github.com/username/repo-name.git

# into a folder with a name you choose
git clone https://github.com/username/repo-name.git my-folder

# SSH (after you have set up SSH keys)
git clone git@github.com:username/repo-name.git` },

    { heading: "Look around after cloning" },
    "Move into the new folder and get your bearings before you change anything.",
    {
      table: [
        ["Command", "What it shows"],
        ["`cd repo-name`", "Moves into the cloned folder"],
        ["`git status`", "The state of the working directory"],
        ["`git log --oneline -5`", "The last five commits, in short form"],
        ["`git branch -a`", "All local and remote branches"],
        ["`git remote -v`", "The fetch and push addresses of the remote"],
      ],
    },

    { heading: "Make a change and send it back" },
    "Even if you are allowed to write to `main`, a branch plus a pull request is the safer habit on a team project.",
    {
      list: [
        "Create a branch: `git switch -c feature/my-change`.",
        "Edit the files, then `git add .` and `git commit -m \"add my contribution\"`.",
        "Push the branch: `git push -u origin feature/my-change`.",
        "Open a pull request on GitHub so the team can review it.",
      ],
    },
    { code: `git switch -c feature/my-change
# edit files
git add .
git commit -m "add my contribution"
git push -u origin feature/my-change` },

    { heading: "If you have write access" },
    "On a small project of your own you can merge directly into `main` and push, without a pull request.",
    { code: `git switch main
git pull origin main
git merge feature/my-change
git push origin main` },

    { heading: "Common mistakes" },
    {
      list: [
        "Running `git init` inside a cloned folder. A clone is already a repository.",
        "Cloning into a folder that is already a repository, which makes a repository inside a repository.",
        "Using a wrong or private URL and then reading the error as a Git problem. Check the address and your access first.",
        "Pushing straight to `main` on a team project that expects pull requests.",
      ],
    },
    { note: "Clone once. After that, `git pull` keeps your copy up to date. You never need to clone the same project again on the same machine." },
  ],
  quiz: [
    ask("What do you get when you clone a repository?", ["Only the latest files", "Files, full history and the remote connection", "Only the branch names"], 1, "A clone is a complete copy, including history."),
    ask("Which clone address style needs no setup to start?", ["SSH", "HTTPS", "Both need keys"], 1, "HTTPS works at once. SSH needs a key pair first."),
    ask("Which command lists local and remote branches?", ["`git branch -a`", "`git status -s`", "`git remote -v`"], 0, "`-a` means all branches."),
    ask("After cloning, do you need `git init`?", ["Yes, always", "Only on Windows", "No, a clone is already a repository"], 2, "The clone already contains the `.git` folder."),
  ],
};

export default lesson;
