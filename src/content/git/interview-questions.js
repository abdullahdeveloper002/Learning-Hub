import { ask } from "@/content/ask";

const lesson = {
  id: "interview-questions",
  title: "Git interview questions",
  minutes: 10,
  body: [
    "These are questions about Git that junior developers are often asked. Cover the answer, say your own answer out loud, then compare. Interviewers care less about command names and more about whether you know what is safe to do on shared work.",

    { heading: "Basics" },
    {
      qa: [
        ["What is Git?", "Git is a version control system. It records the changes to your files over time, so you can go back to any earlier version and work with other people on the same project."],
        ["What is the difference between Git and GitHub?", "Git is the tool that runs on your computer and keeps the history. GitHub is a website that stores Git repositories online and adds tools for teams, such as pull requests."],
        ["What is a repository?", "A project folder that Git tracks. It holds your files and, in the hidden `.git` folder, the full history of commits."],
        ["What is a commit?", "A saved snapshot of your project at one moment, with a message, an author and a unique ID. Each commit points to the commit before it, and that chain is the history."],
        ["What are the working directory, the staging area and the local repository?", "The working directory holds the files you edit. The staging area holds the changes you have chosen for the next commit. The local repository holds the commits. `git add` moves changes to the staging area and `git commit` saves them."],
      ],
    },

    { heading: "Everyday commands" },
    {
      qa: [
        ["Why does Git have a staging area?", "So you decide what goes into each commit. You can change five files and commit only two of them, which keeps every commit about one thing."],
        ["What is the difference between `git init` and `git clone`?", "`git init` starts a new, empty repository in a folder. `git clone <url>` downloads a repository that already exists, with its full history and a link back to the remote."],
        ["What is `origin`?", "The usual name of the remote repository you cloned from or connected to. `git push origin main` sends your `main` branch to that remote."],
        ["What is the difference between `git fetch` and `git pull`?", "`git fetch` downloads new commits from the remote but does not touch your files. `git pull` fetches and then merges them into your current branch."],
        ["What is a `.gitignore` file for?", "It lists files and folders that Git should leave alone, such as `node_modules/`, build output and `.env` files with secrets. Git does not show them in `git status` or add them to commits."],
      ],
    },

    { heading: "Branches and merging" },
    {
      qa: [
        ["What is a branch, and why use one?", "A branch is an independent line of work. You build a feature or fix a bug on its own branch, so `main` stays stable until the work is ready."],
        ["What is `HEAD`?", "A pointer to where you are now. Normally it points at your current branch. If you check out an old commit directly, it points at that commit, and Git calls this a detached HEAD."],
        ["What is the difference between a fast-forward merge and a merge commit?", "If `main` has no new commits since your branch started, Git moves the `main` pointer forward. That is a fast-forward. If both branches have new commits, Git makes a merge commit that joins the two lines."],
        ["What is a merge conflict, and how do you fix one?", "It happens when two branches changed the same lines and Git cannot choose. Open the file, find the `<<<<<<<`, `=======` and `>>>>>>>` markers, keep the right lines and delete the markers. Then `git add` the file and commit."],
        ["What is the difference between merge and rebase?", "Merge joins two branches and keeps both histories, often with a merge commit. Rebase moves your commits on top of the other branch, which gives a straight line but makes new commits. Do not rebase commits that other people already have."],
        ["What does `git stash` do?", "It saves your uncommitted changes on a shelf and gives you a clean working directory. You can switch branches, do other work, and bring the changes back with `git stash pop`."],
      ],
    },

    { heading: "Undoing" },
    {
      qa: [
        ["How do you throw away the edits in a file you have not staged?", "`git restore <file>` puts the file back to the last commit. The edits are gone for good, because Git never saved them."],
        ["How do you unstage a file?", "`git restore --staged <file>`. The file leaves the staging area and your edits stay in the working directory."],
        ["How do you fix the message of the last commit?", "`git commit --amend -m \"new message\"`. It replaces the last commit with a new one, so use it only before you push."],
        ["What is the difference between `git reset` and `git revert`?", "`git reset` moves the branch back, so commits leave the history. Use it only for commits that are still on your computer. `git revert` adds a new commit that cancels an old one, so history stays complete. Use it for commits that are already pushed."],
        ["What is the difference between `git reset --soft` and `git reset --hard`?", "Both move the branch back. `--soft` keeps your changes, staged and ready to commit again. `--hard` throws the changes away. Plain `git reset` is in between: it keeps the changes in your files but unstages them."],
      ],
    },
    {
      code: `# undo the last commit, keep the changes staged
git reset --soft HEAD~1

# undo the last commit and throw the changes away
git reset --hard HEAD~1

# undo a commit that is already pushed, with a new commit
git revert a1b2c3d`,
    },

    { heading: "Teamwork" },
    {
      qa: [
        ["What is a pull request?", "A request to merge your branch into another branch, usually `main`. Teammates read the changes, comment and approve them, and automatic tests can run before the merge."],
        ["What is the difference between a fork and a clone?", "A fork is your own copy of someone else's repository, stored under your account on GitHub. A clone is a copy on your computer. To help a project you cannot push to, you fork it, clone your fork, and open a pull request."],
        ["Describe the way you work with Git on a team.", "Pull the latest `main`, make a feature branch, commit small changes with clear messages, push the branch and open a pull request. After review it is merged and the branch is deleted."],
        ["Your push is rejected. What do you do?", "The remote has commits that you do not have. Pull them first, with `git pull` or `git pull --rebase`, fix any conflicts, then push again. Do not force push to a shared branch."],
        ["You committed a password by mistake. What do you do?", "Change the password or key at once, because it stays in the history even if you delete the file. Then remove it from the code, add the file to `.gitignore`, and clean the history if the commit was pushed."],
        ["A reset removed a commit you still need. Can you get it back?", "Usually yes. `git reflog` lists every place `HEAD` has been on your computer. Find the ID of the lost commit and make a branch there with `git switch -c rescue <id>`."],
      ],
    },
    {
      code: `git switch main
git pull origin main
git switch -c feature/search

# edit files, then
git add .
git commit -m "add search box to the header"
git push -u origin feature/search
# open a pull request on GitHub`,
    },

    { heading: "Tips for the interview" },
    {
      list: [
        "For every undo question, first say where the change is: edited, staged, committed or pushed. The answer depends on it.",
        "Say why, not only which command. For example: revert, because other people already have the commit.",
        "Use a real story if you have one, such as a conflict you fixed or a commit you recovered.",
        "If you forget a flag, say what the command does and that you would check `git help`. That is what developers do at work.",
      ],
    },
  ],
  quiz: [
    ask("A bad commit is already pushed and your team has pulled it. How do you undo it?", ["`git reset --hard HEAD~1`", "`git revert <commit>`", "`git restore .`"], 1, "`revert` adds a new commit, so nobody's history is rewritten."),
    ask("What does `git fetch` do?", ["Downloads new commits without changing your files", "Downloads and merges", "Uploads your commits"], 0, "`git pull` is fetch followed by a merge."),
    ask("Why should you not rebase a branch that teammates already use?", ["Rebase deletes the remote", "Rebase is slower than merge", "Rebase makes new commits, so their history no longer matches"], 2, "Rewritten commits have new IDs."),
  ],
};

export default lesson;
