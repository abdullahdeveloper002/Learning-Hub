import { ask } from "@/content/ask";

const lesson = {
  id: "how-git-works",
  title: "How Git works",
  minutes: 7,
  body: [
    { definition: "Git moves your changes through four areas: the working directory, the staging area, the local repository and the remote repository. A change only travels forward when you tell Git to move it." },
    "This is the most important idea in Git. Once you see the four areas, every command makes sense, because each one moves changes from one area to the next.",

    {
      flow: ["Working directory", "Staging area", "Local repository", "Remote repository"],
      via: ["git add", "git commit", "git push"],
      caption: "Changes only move forward, one area at a time. `git add`, `git commit` and `git push` are the three moves.",
    },

    { heading: "The four areas" },
    {
      table: [
        ["Area", "What it is", "How you move on"],
        ["Working directory", "Your project files on disk. Edit them freely here", "`git add`"],
        ["Staging area", "A holding zone for the changes you want in the next commit", "`git commit`"],
        ["Local repository", "Where commits are stored permanently on your machine", "`git push`"],
        ["Remote repository", "The copy on GitHub or another host", "`git pull` brings changes back"],
      ],
    },
    "Git sees the edits you make in the working directory, but it does not save them. They are only saved once you stage them and commit.",
    "The staging area gives you control. You can change five files and commit only two of them, so each commit holds one clear idea.",

    {
      steps: {
        lanes: ["Working directory", "Staging area", "Local repository", "Remote repository"],
        frames: [
          { lanes: [["app.js edit", "style.css edit"], [], [], []], note: "You edit two files. Git sees the changes, but nothing is saved yet." },
          { lanes: [["style.css edit"], ["app.js edit"], [], []], mark: ["app.js edit"], note: "`git add app.js` moves that change to the staging area. style.css stays behind." },
          { lanes: [["style.css edit"], [], ["app.js edit"], []], mark: ["app.js edit"], note: "`git commit` saves what is staged as a commit in the local repository." },
          { lanes: [["style.css edit"], [], ["app.js edit"], ["app.js edit"]], mark: ["app.js edit"], note: "`git push` sends a copy of the commit to the remote repository. Your own copy stays." },
          { lanes: [[], ["style.css edit"], ["app.js edit"], ["app.js edit"]], mark: ["style.css edit"], note: "Now `git add style.css` stages the other change." },
          { lanes: [[], [], ["app.js edit", "style.css edit"], ["app.js edit"]], mark: ["style.css edit"], note: "A second commit. Each commit holds one clear idea." },
          { lanes: [[], [], ["app.js edit", "style.css edit"], ["app.js edit", "style.css edit"]], mark: ["style.css edit"], note: "Another `git push`. Now GitHub has both commits." },
        ],
      },
    },

    { heading: "The Git workflow" },
    "A full trip from an edit to GitHub looks like this.",
    { code: "# 1. Edit files in your working directory\n\n# 2. Stage the changes\ngit add .\n\n# 3. Commit to the local repository\ngit commit -m \"describe your change\"\n\n# 4. Push to the remote repository\ngit push origin main" },
    {
      table: [
        ["Command", "From", "To"],
        ["`git add`", "Working directory", "Staging area"],
        ["`git commit`", "Staging area", "Local repository"],
        ["`git push`", "Local repository", "Remote repository"],
        ["`git pull`", "Remote repository", "Local repository and working directory"],
      ],
    },

    { heading: "Snapshots" },
    "Each commit is a snapshot of your whole project at one moment. Git stores these efficiently, so you can jump back to any point in the history.",
    { code: "# see all snapshots, one line each\ngit log --oneline" },

    { heading: "Common mistakes" },
    {
      list: [
        "Editing a file and expecting it to be saved in Git. Until you `git add` and `git commit`, the change only exists on your disk.",
        "Running `git commit` and thinking the code is on GitHub. A commit is local. Only `git push` sends it to the remote.",
        "Forgetting to stage a file. The commit then misses it, and `git status` still lists it as changed.",
      ],
    },
    { note: "When you are lost, ask \"which area is this change in?\" and run `git status`. It tells you exactly where each file is." },
  ],
  quiz: [
    ask("Which area holds the changes you want in the next commit?", ["Working directory", "Remote repository", "Staging area"], 2, "You put changes there with `git add`."),
    ask("Which command moves a change from the staging area to the local repository?", ["`git commit`", "`git push`", "`git add`"], 0, "`git commit` saves a snapshot of whatever is staged."),
    ask("You committed, but your teammate cannot see it on GitHub. Why?", ["The commit was deleted", "You have not pushed yet", "Git needs a restart"], 1, "A commit is local until you push it."),
    ask("What is a commit?", ["A snapshot of the whole project at one moment", "A single changed line", "A copy of GitHub"], 0, "Each commit is a full snapshot, stored efficiently."),
  ],
};

export default lesson;
