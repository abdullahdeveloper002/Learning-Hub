import { ask } from "@/content/ask";

const lesson = {
  id: "forking",
  title: "Forks and pull requests",
  minutes: 7,
  body: [
    { definition: "A fork is your own copy of someone else's GitHub repository, stored under your account. A pull request is a request to the owners to take your changes into their project." },
    "Most open source projects do not let strangers write to them. A fork solves that. You copy the project, change your copy freely, and then ask the maintainers to review your work.",

    {
      steps: {
        lanes: ["Original project", "Your fork", "Your computer"],
        frames: [
          { lanes: [["C1", "C2"], [], []], note: "A project on GitHub that belongs to someone else." },
          { lanes: [["C1", "C2"], ["C1​", "C2​"], []], mark: ["C1​", "C2​"], note: "You fork it. GitHub copies the whole project into your own account." },
          { lanes: [["C1", "C2"], ["C1​", "C2​"], ["C1‌", "C2‌"]], mark: ["C1‌", "C2‌"], note: "You clone your fork to your computer." },
          { lanes: [["C1", "C2"], ["C1​", "C2​"], ["C1‌", "C2‌", "C3‌"]], mark: ["C3‌"], note: "You make a change and commit it, C3. It is only on your computer so far." },
          { lanes: [["C1", "C2"], ["C1​", "C2​", "C3​"], ["C1‌", "C2‌", "C3‌"]], mark: ["C3​"], note: "You push to your fork. Your fork now has C3. The original project does not." },
          { lanes: [["C1", "C2", "C3"], ["C1​", "C2​", "C3​"], ["C1‌", "C2‌", "C3‌"]], mark: ["C3"], note: "You open a pull request. If the owner accepts it, C3 joins the original project." },
        ],
      },
    },

    { heading: "What a fork gives you" },
    {
      list: [
        "Your own copy of an existing repository.",
        "A way to work on projects where you have no write access.",
        "Freedom to change things without touching the original.",
        "A way to send your improvements back later with a pull request.",
      ],
    },
    "For example, you find a bug in an open source library. You cannot edit it directly. You fork it, fix the bug in your copy, and open a pull request. The maintainers decide whether to merge it.",

    { heading: "How to fork and contribute" },
    {
      list: [
        "Open the repository you want to contribute to on GitHub.",
        "Click the Fork button in the top-right corner. GitHub creates a copy under your account.",
        "Clone your fork to your computer, for example with GitHub Desktop or `git clone`.",
        "Make a branch, commit your changes and push them to your fork.",
        "Open a pull request so the maintainers can review your improvements.",
      ],
    },
    { flow: ["Original repository", "Your fork", "Your computer", "Pull request"], via: ["Fork", "git clone", "git push"], caption: "Fork on GitHub, clone to your machine, push to your fork, then ask for a merge." },
    { syntax: `git clone git@github.com:<your-username>/<repo-name>.git
git switch -c <branch-name>
git push -u origin <branch-name>` },
    {
      table: [
        ["Part", "What it means"],
        ["`<your-username>`", "Your own GitHub name, because you clone your fork, not the original"],
        ["`git switch -c`", "Creates a branch for this one change"],
        ["`git push -u origin`", "Pushes to your fork, which is `origin`"],
      ],
    },

    { heading: "Fork or clone?" },
    {
      table: [
        ["", "Fork", "Clone"],
        ["Where the copy lives", "On GitHub", "On your computer"],
        ["Who owns it", "You own the copy", "It is a copy of whatever remote you cloned"],
        ["Used for", "Contributing to projects you do not own", "Everyday development"],
      ],
    },
    "They work together. You fork on GitHub, then clone your fork to work on it.",

    { heading: "What a pull request contains" },
    {
      list: [
        "A title and a short description of what changed and why.",
        "The commits and the changed files, line by line.",
        "A place for comments, requested changes and approval.",
      ],
    },

    { heading: "Good practice" },
    "Fork when you really want to learn, fix a bug or add something useful. Do not open pull requests only to collect activity. Spam wastes the time of maintainers and can lead them to ignore your later work.",
    {
      list: [
        "Read the project's contributing notes before you start.",
        "Keep a pull request small and about one thing.",
        "Explain the problem in the description, not only the solution.",
        "Answer review comments politely and promptly.",
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Cloning the original repository and trying to push to it. You have no write access, so the push fails. Clone your fork.",
        "Working on `main` of your fork. Use a branch for each change.",
        "Opening large pull requests that mix many changes.",
        "Forking a project and never reading its rules for contributors.",
      ],
    },
    { note: "A fork does not update itself when the original changes. Before a new contribution, bring your fork up to date so your branch starts from the latest code." },
  ],
  quiz: [
    ask("What is a fork?", ["A branch on your computer", "Your own copy of someone else's repository on GitHub", "A kind of commit"], 1, "A fork lives on GitHub under your account."),
    ask("Why fork a project?", ["To contribute when you have no write access", "To delete the original", "To avoid using Git"], 0, "You change your copy, then ask for a merge with a pull request."),
    ask("Which repository do you clone to contribute?", ["The original one", "Your fork", "Neither"], 1, "You can push to your fork, but not to the original."),
    ask("Which is good practice?", ["Opening many tiny pull requests for attention", "Keeping each pull request small and focused", "Pushing to `main` of the original"], 1, "Focused pull requests are easier to review."),
  ],
};

export default lesson;
