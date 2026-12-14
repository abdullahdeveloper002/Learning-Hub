import { ask } from "@/content/ask";

const lesson = {
  id: "teamwork",
  title: "Working with a team",
  minutes: 8,
  body: [
    { definition: "In a team, everyone works on their own local copy and shares changes through one remote repository. Each piece of work lives on its own branch and reaches `main` through a pull request." },
    "Git was built for this. Nobody edits the same folder at the same time. Each person commits locally, then pushes and pulls.",

    {
      steps: {
        lanes: ["main", "feature branch", "Pull request"],
        frames: [
          { lanes: [["A", "B"], [], []], note: "The team's main branch has two commits, A and B." },
          { lanes: [["A", "B"], ["C"], []], mark: ["C"], note: "You make a feature branch and commit your work, C. main is not touched." },
          { lanes: [["A", "B"], ["C"], ["PR: add C"]], mark: ["PR: add C"], note: "You push the branch and open a pull request. Teammates can now read your work." },
          { lanes: [["A", "B"], ["C"], ["PR approved"]], mark: ["PR approved"], note: "The team reviews it and approves." },
          { lanes: [["A", "B", "C"], [], ["PR merged"]], mark: ["C"], note: "The pull request is merged. C is now on main. The feature branch can be deleted." },
        ],
      },
    },

    { heading: "Sharing code" },
    {
      table: [
        ["Command", "What it does"],
        ["`git pull origin main`", "Brings the latest team changes to your machine"],
        ["`git push origin main`", "Sends your commits to the team"],
      ],
    },
    { code: `# get the latest team changes
git pull origin main

# send your commits to the team
git push origin main` },
    "Always pull before you push. If someone pushed first, Git rejects your push until you have their commits.",

    { heading: "The feature branch routine" },
    "The best practice is one branch per piece of work. Your branch holds the unfinished work, and `main` stays stable.",
    {
      list: [
        "Start: pull the latest changes from `main` before beginning anything new.",
        "Branch: create a feature branch, for example `git checkout -b feature/login`.",
        "Work: edit, then `git add .` and commit with a clear message such as `add login page`.",
        "Push: send the branch with `git push -u origin feature/login`.",
        "Review: open a pull request on GitHub and let the team read it.",
        "Merge: after approval, merge the pull request into `main` and delete the branch.",
      ],
    },
    { code: `git pull origin main
git checkout -b feature/login
# make changes
git add .
git commit -m "add login page"
git push -u origin feature/login` },
    { flow: ["Pull main", "Create branch", "Commit", "Push branch", "Pull request", "Merge"], caption: "The team workflow from start to finish." },

    { heading: "Keeping the code organised" },
    {
      table: [
        ["Part", "Role"],
        ["`main`", "Holds stable, working code. Never put experiments here directly"],
        ["Feature branches", "Hold work in progress. Each feature or fix gets its own branch"],
        ["Pull requests", "Let the team review and discuss changes before they are merged into `main`"],
      ],
    },
    "Two commands help you see what is going on.",
    { code: `# see all branches, local and remote
git branch -a

# see who changed what recently
git log --oneline --author="name" -10` },

    { heading: "Why pull requests matter" },
    {
      list: [
        "A second pair of eyes catches bugs before they reach everyone.",
        "The discussion stays attached to the change, so the reason is not lost.",
        "Automatic checks, such as tests, can run before the merge.",
        "Small, focused pull requests are easy to review. Large ones are skipped or rubber-stamped.",
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Committing straight to `main`. The team cannot review it, and a mistake reaches everyone.",
        "Keeping a branch alive for weeks. The longer it lives, the more it conflicts with `main`.",
        "Putting several unrelated fixes in one branch. Review and undo both become hard.",
        "Pushing without pulling, then being surprised by a rejected push.",
      ],
    },
    { note: "Tell your team before you edit a shared file that many people touch. A two-line message prevents a long conflict." },
  ],
  quiz: [
    ask("What should you do before you push to a shared branch?", ["Delete the branch", "Pull the latest changes", "Rename `origin`"], 1, "Pulling first brings in what others pushed and avoids a rejected push."),
    ask("What is a feature branch for?", ["Work in progress for one feature or fix", "Storing passwords", "Replacing `main`"], 0, "Each piece of work gets its own branch."),
    ask("What does a pull request let the team do?", ["Review and discuss changes before merging", "Download the whole project", "Undo a commit"], 0, "It is the review step before a merge into `main`."),
    ask("What do you do with a feature branch after its pull request is merged?", ["Keep it forever", "Delete it", "Merge it twice"], 1, "Deleting keeps the branch list clean. The commits stay in history."),
  ],
};

export default lesson;
