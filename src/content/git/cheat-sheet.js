import { ask } from "@/content/ask";

const lesson = {
  id: "cheat-sheet",
  title: "Command cheat sheet",
  minutes: 6,
  body: [
    { definition: "A cheat sheet is a short list of commands you will use again and again, grouped by what you want to do. Keep this page open while you practise." },
    "You now have a solid foundation: what version control is, how commits and branches work and which commands drive every workflow. The real skill comes from using Git on every project, even small ones.",

    { heading: "Repository" },
    {
      table: [
        ["Command", "What it does"],
        ["`git init`", "Starts a new repository"],
        ["`git clone <url>`", "Copies a remote repository"],
        ["`git status`", "Shows the current state"],
        ["`git status -s`", "Shows a short, compact status"],
      ],
    },

    { heading: "Tracking" },
    {
      table: [
        ["Command", "What it does"],
        ["`git add <file>`", "Stages one file"],
        ["`git add .`", "Stages all changes"],
        ["`git add -p`", "Stages changes interactively, piece by piece"],
        ["`git commit -m \"msg\"`", "Saves a snapshot of the staged changes"],
        ["`git commit -am \"msg\"`", "Stages tracked files and commits in one step"],
      ],
    },

    { heading: "Branches" },
    {
      table: [
        ["Command", "What it does"],
        ["`git branch`", "Lists local branches"],
        ["`git branch -a`", "Lists all branches, local and remote"],
        ["`git switch <branch>`", "Switches to an existing branch"],
        ["`git switch -c <branch>`", "Creates a branch and switches to it"],
        ["`git merge <branch>`", "Merges a branch into the current one"],
        ["`git branch -d <branch>`", "Deletes a local branch"],
      ],
    },

    { heading: "Remotes" },
    {
      table: [
        ["Command", "What it does"],
        ["`git remote -v`", "Shows the configured remotes"],
        ["`git remote add origin <url>`", "Connects the repository to GitHub"],
        ["`git push -u origin main`", "First push, and sets the upstream branch"],
        ["`git push`", "Pushes commits to the tracked upstream"],
        ["`git pull origin main`", "Pulls and merges remote changes"],
        ["`git fetch origin`", "Downloads remote changes without merging"],
      ],
    },
    "Use `git fetch` when you want to see remote changes before deciding to merge. `git pull` does both at once.",

    { heading: "History" },
    {
      table: [
        ["Command", "What it does"],
        ["`git log`", "Shows the full commit history"],
        ["`git log --oneline`", "Compact, one line per commit"],
        ["`git log --oneline --graph --all`", "A visual graph of all branches"],
        ["`git show <commit>`", "Inspects a single commit in detail"],
        ["`git diff`", "Shows unstaged changes"],
        ["`git diff --staged`", "Shows staged changes"],
      ],
    },

    { heading: "Undo" },
    {
      table: [
        ["Command", "What it does", "Safe on shared work?"],
        ["`git restore <file>`", "Discards unstaged edits to a file", "Local only"],
        ["`git restore --staged <file>`", "Unstages a file, keeping the edits", "Local only"],
        ["`git reset --soft HEAD~1`", "Undoes the last commit, keeps changes staged", "Not after pushing"],
        ["`git reset --hard HEAD~1`", "Undoes the last commit and discards changes", "Not after pushing"],
        ["`git revert <commit>`", "Undoes a pushed commit with a new commit", "Yes"],
        ["`git stash`", "Saves uncommitted work temporarily", "Local only"],
        ["`git stash pop`", "Restores the most recently stashed work", "Local only"],
      ],
    },
    "Prefer `git revert` over `git reset --hard` once a commit has been pushed and shared with others.",

    { heading: "Advanced" },
    {
      table: [
        ["Command", "What it does"],
        ["`git reflog`", "Shows where HEAD has been, to recover lost commits"],
        ["`git cherry-pick <commit>`", "Copies one commit onto the current branch"],
        ["`git bisect start`", "Begins a search for the commit that broke something"],
        ["`git commit --amend`", "Changes the last commit before you push it"],
        ["`git rebase --abort`", "Cancels a rebase that went wrong"],
        ["`git worktree add -b <branch> <folder> <base>`", "Opens another branch in a second folder"],
        ["`git submodule update --init --recursive`", "Fills in the submodules of a cloned project"],
        ["`git commit --no-verify`", "Skips the hooks for one commit"],
      ],
    },
    "Each of these has its own lesson in the Advanced Git section.",

    { heading: "The quick workflow" },
    {
      flow: [["git status", "look"], ["git add", "stage"], ["git commit", "save"], ["git push", "share"]],
      caption: "The loop you repeat all day. Run `git pull` first so you start from your team's latest work.",
    },
    { code: `git pull origin main
git switch -c feature/my-feature
# edit files
git add .
git commit -m "add my feature"
git push -u origin feature/my-feature
# open a pull request on GitHub` },

    { heading: "Common mistakes" },
    {
      list: [
        "Copying commands without knowing what they destroy. Read the Undo table before you use `--hard`.",
        "Using `git add .` without checking `git status` first.",
        "Working on `main` instead of a feature branch.",
        "Giving up when something goes wrong. Almost every mistake in Git can be fixed.",
      ],
    },
    { note: "Keep practising. Use Git on every project, commit often, write clear messages and pull before you push. When something goes wrong, you now have the tools to fix it." },
  ],
  quiz: [
    ask("Which command creates a branch and switches to it?", ["`git branch -d <branch>`", "`git merge <branch>`", "`git switch -c <branch>`"], 2, "`-c` means create."),
    ask("Which undoes a commit that is already pushed, safely?", ["`git revert <commit>`", "`git reset --hard HEAD~1`", "`git restore .`"], 0, "`revert` adds a new commit and keeps history intact."),
    ask("What does `git add -p` do?", ["Pushes to GitHub", "Stages changes interactively, piece by piece", "Prints the log"], 1, "You choose which parts of a file to stage."),
    ask("Which command downloads remote changes without merging?", ["`git pull origin main`", "`git fetch origin`", "`git push`"], 1, "Fetch only downloads."),
  ],
};

export default lesson;
