import { ask } from "@/content/ask";

const lesson = {
  id: "stash",
  title: "Git stash",
  minutes: 6,
  body: [
    { definition: "Git stash saves your uncommitted work on a shelf for later, and gives you a clean working directory so you can switch tasks." },
    "You are in the middle of a feature when an urgent bug appears on `main`. You do not want to commit half-finished code, and you cannot switch branches with changes in the way. Stash solves this. You park the changes, fix the bug, then bring the changes back.",
    {
      flow: ["Half-done work", "git stash", "Fix the urgent bug", "git stash pop"],
      caption: "Park your work, do the other job, then restore your work.",
    },
    {
      steps: {
        lanes: ["Working directory", "Stash"],
        stack: [1],
        frames: [
          { lanes: [["login.js edit", "notes.txt edit"], []], note: "You are halfway through a feature. Two files have changes that are not committed." },
          { lanes: [[], ["login.js edit", "notes.txt edit"]], mark: ["login.js edit", "notes.txt edit"], note: "`git stash` puts both changes on the shelf. The working directory is clean again." },
          { lanes: [["bugfix.js edit"], ["login.js edit", "notes.txt edit"]], mark: ["bugfix.js edit"], note: "Now you can fix the urgent bug on a clean working directory." },
          { lanes: [[], ["login.js edit", "notes.txt edit"]], note: "You commit the fix. Your half-done work is still safe on the shelf." },
          { lanes: [["login.js edit", "notes.txt edit"], []], mark: ["login.js edit", "notes.txt edit"], note: "`git stash pop` brings your changes back and removes them from the stash. You carry on where you stopped." },
        ],
      },
    },

    { heading: "Saving work" },
    { syntax: `git stash
git stash push -m "<label>"` },
    {
      table: [
        ["Part", "What it means"],
        ["`git stash`", "Saves your changes to tracked files and cleans the working directory"],
        ["`git stash push -m`", "Does the same, with a label so you remember what it is"],
        ["`\"<label>\"`", "A short note, such as `wip on search feature`"],
      ],
    },
    {
      code: `git stash

# with a label so you remember what it is
git stash push -m "wip on search feature"`,
    },
    "A new file that Git has never tracked is not stashed by default. Stage it first, or the file stays where it is.",

    { heading: "Viewing stashes" },
    { code: `git stash list`, output: `stash@{0}: On feature/login: half-done login form
stash@{1}: On feature/search: wip on search feature` },
    "The newest stash is `stash@{0}`. Older ones have higher numbers.",

    { heading: "Restoring a stash" },
    "There are two ways to bring work back. They differ in whether the stash stays on the shelf.",
    {
      table: [
        ["Command", "What it does"],
        ["`git stash apply`", "Applies the most recent stash and keeps it in the list"],
        ["`git stash apply stash@{1}`", "Applies a specific stash"],
        ["`git stash pop`", "Applies the most recent stash and removes it from the list"],
        ["`git stash drop stash@{0}`", "Deletes one stash you no longer need"],
        ["`git stash clear`", "Deletes all stashes"],
      ],
    },
    {
      code: `# apply: keeps the stash in the list
git stash apply

# apply a specific stash
git stash apply stash@{1}

# pop: applies and removes the stash
git stash pop`,
    },

    { heading: "A real example" },
    {
      code: `# save current work
git stash push -m "half-done login form"

# switch to fix a bug
git switch main
git switch -c hotfix/typo

# fix, commit, merge...

# return to your feature
git switch feature/login
git stash pop

# delete a stash you no longer need
git stash drop stash@{0}

# clear all stashes
git stash clear`,
    },
    "`pop` is the one you will use most. Use `apply` when you want to try the same change on more than one branch before deleting it.",

    { heading: "Common mistakes" },
    {
      list: [
        "Stashing and forgetting. A stash is not a backup. Run `git stash list` now and then, and finish or drop old ones.",
        "Using `git stash clear` without looking at the list. It removes every stash at once.",
        "Stashing for days. If the work is worth keeping, commit it on a branch.",
        "Popping onto a different branch than the one you meant, then getting a conflict.",
      ],
    },
    { note: "Always add a label with `-m`. A list of stashes called `WIP on main` tells you nothing a week later." },
  ],
  quiz: [
    ask("What is `git stash` for?", ["Saving uncommitted work temporarily", "Pushing to GitHub", "Deleting a branch"], 0, "It parks your changes so you can switch tasks."),
    ask("What is the difference between `apply` and `pop`?", ["`pop` keeps the stash, `apply` removes it", "`apply` keeps the stash, `pop` removes it", "There is none"], 1, "`pop` is apply followed by a drop."),
    ask("Which command lists your stashes?", ["`git stash list`", "`git stash show --all`", "`git log --stash`"], 0, "The newest one is `stash@{0}`."),
    ask("Which command deletes every stash?", ["`git stash drop`", "`git stash pop`", "`git stash clear`"], 2, "`clear` removes them all, so use it carefully."),
  ],
};

export default lesson;
