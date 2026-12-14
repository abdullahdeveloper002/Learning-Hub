import { ask } from "@/content/ask";

const lesson = {
  id: "pull-request-reviews",
  title: "Pull requests and code review",
  minutes: 9,
  body: [
    { definition: "A pull request (PR) is a request to merge your branch into another one. Code review is when teammates read your changes, comment, and approve them before they are merged." },
    "On a team, nobody pushes straight to `main`. You work on a branch, open a pull request, and others check it. This catches bugs early, spreads knowledge, and keeps `main` working.",

    {
      sequence: {
        actors: ["Author", "GitHub", "Reviewer"],
        steps: [
          ["Author", "GitHub", "git push + open PR"],
          ["GitHub", "Reviewer", "review requested"],
          ["Reviewer", "GitHub", "comments or approval", "reply"],
          ["Author", "GitHub", "push fixes to the same branch"],
          ["Reviewer", "GitHub", "approve", "reply"],
          ["Author", "GitHub", "merge"],
        ],
      },
      caption: "A pull request is a conversation. Fixes go onto the same branch, and the PR updates itself.",
    },

    {
      steps: {
        lanes: ["Your branch", "Pull request", "main"],
        frames: [
          { lanes: [["C1"], [], ["A", "B"]], note: "You have a fix, C1, on your branch. main has A and B." },
          { lanes: [["C1"], ["opened"], ["A", "B"]], mark: ["opened"], note: "You open a pull request so others can review it." },
          { lanes: [["C1"], ["opened", "changes asked"], ["A", "B"]], mark: ["changes asked"], note: "A reviewer asks for a change." },
          { lanes: [["C1", "C2"], ["opened", "changes asked"], ["A", "B"]], mark: ["C2"], note: "You add another commit, C2, to the same branch. The pull request updates by itself." },
          { lanes: [["C1", "C2"], ["opened", "approved"], ["A", "B"]], mark: ["approved"], note: "The reviewer is happy and approves." },
          { lanes: [[], ["merged"], ["A", "B", "C1", "C2"]], mark: ["merged"], note: "The pull request is merged. The commits are now on main." },
        ],
      },
    },

    { heading: "A good pull request" },
    {
      compare: [
        { title: "Hard to review", tone: "bad", lines: ["40 files, three unrelated changes", "Title: `updates`", "No description", "Open for two weeks"] },
        { title: "Easy to review", tone: "good", lines: ["One purpose, a few files", "Title: `add password reset email`", "Says what, why and how to test", "Small enough to read in 15 minutes"] },
      ],
      caption: "A small, clear PR gets a faster and better review.",
    },
    {
      list: [
        "Keep it small. Aim for a change a person can read in one sitting.",
        "Write a clear title and say why the change is needed, not only what changed.",
        "Explain how to test it, and add a screenshot for visual changes.",
        "Read your own diff on GitHub first. You will catch things before anyone else does.",
        "Open a draft PR early if you want feedback on work in progress.",
      ],
    },

    { heading: "Giving a review" },
    "A review is about the code, never the person. Be specific and kind.",
    {
      table: [
        ["Instead of", "Try"],
        ["`This is wrong.`", "`This returns null when the list is empty. Could we return an empty list?`"],
        ["`Bad name.`", "`Could we call this userCount? It counts users, not rows.`"],
        ["`Why did you do it like this?`", "`I would have used a Map here. Was there a reason for the loop?`"],
      ],
    },
    {
      table: [
        ["Review choice", "Use it when"],
        ["Comment", "You have a question or a thought, but no decision"],
        ["Approve", "The change is good to merge"],
        ["Request changes", "Something must be fixed before it can merge"],
      ],
    },
    "Mark small preferences as `nit:` (short for nitpick), so the author knows they are optional.",

    { heading: "Receiving a review" },
    {
      list: [
        "Do not take comments personally. They are about the code.",
        "Fix what you agree with and push the changes to the same branch.",
        "If you disagree, explain your reasons calmly. Ask a question if something is unclear.",
        "Say when a comment is done, for example with a short `fixed`.",
      ],
    },

    { heading: "Protecting main" },
    "On GitHub, an owner can add a branch protection rule to `main`. It turns your team's habits into rules the website enforces.",
    {
      flow: [["Open PR", "from a branch"], ["Checks pass", "tests and lint"], ["Approval", "at least one reviewer"], ["Merge", "into main"]],
      via: ["automatic", "required", "allowed"],
      caption: "With branch protection, `main` only accepts changes that passed every gate.",
    },
    {
      table: [
        ["Rule", "What it does"],
        ["Require a pull request", "Nobody can push directly to `main`"],
        ["Require approvals", "At least one person must approve first"],
        ["Require status checks", "Tests must pass before the merge button works"],
        ["Block force pushes", "History on `main` cannot be rewritten"],
      ],
    },

    { heading: "Ways to merge" },
    {
      table: [
        ["Button", "Result"],
        ["Create a merge commit", "Keeps every commit and adds one merge commit"],
        ["Squash and merge", "Combines the whole PR into one commit on `main`"],
        ["Rebase and merge", "Replays each commit on `main` in a straight line"],
      ],
    },
    { note: "After the merge, delete the branch on GitHub and locally with `git branch -d <name>`. A PR is one idea, finished." },
  ],
  quiz: [
    ask("What is a pull request?", ["A request to merge your branch after review", "A way to download a repository", "A GitHub setting"], 0, "Others read and approve it first."),
    ask("A reviewer finds a bug. Where do you push the fix?", ["The same branch, and the PR updates", "A new PR from scratch", "Directly to `main`"], 0, "The pull request follows the branch."),
    ask("What does branch protection do?", ["Enforces rules such as required reviews and passing tests", "Hides the branch", "Backs up the branch"], 0, "GitHub refuses merges that break the rules."),
    ask("What does Squash and merge do?", ["Combines the PR into one commit", "Deletes the PR", "Merges without review"], 0, "The branch's commits become one commit on `main`."),
  ],
};

export default lesson;
