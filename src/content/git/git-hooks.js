import { ask } from "@/content/ask";

const lesson = {
  id: "git-hooks",
  title: "Git hooks",
  minutes: 7,
  body: [
    { definition: "A Git hook is a small script that Git runs automatically at a certain moment, such as just before a commit is saved. If the script fails, Git can stop the action." },
    "Rules in a document are easy to forget. A hook turns a rule into something that happens every time. For example: do not allow a commit if the tests fail, or if a `.env` file is included.",

    {
      sequence: {
        actors: ["You", "Git", "pre-commit hook"],
        steps: [
          ["You", "Git", "git commit"],
          ["Git", "pre-commit hook", "run the script"],
          ["pre-commit hook", "Git", "exit 0 = ok, exit 1 = stop", "reply"],
          ["Git", "You", "commit saved, or refused", "reply"],
        ],
      },
      caption: "The hook runs before the commit exists. A non-zero exit code cancels it.",
    },

    {
      steps: {
        lanes: ["You", "The pre-commit hook", "Result"],
        frames: [
          { lanes: [["git commit"], [], []], note: "You run `git commit`." },
          { lanes: [["git commit"], ["run tests"], []], mark: ["run tests"], note: "Before it makes the commit, Git runs your pre-commit hook. Here the hook runs the tests." },
          { lanes: [["git commit"], ["exit 1"], ["cancelled"]], mark: ["cancelled"], note: "A test fails, so the hook ends with exit code 1. Git cancels the commit." },
          { lanes: [["git commit"], ["run tests"], []], mark: ["run tests"], note: "You fix the code and commit again. The hook runs again." },
          { lanes: [["git commit"], ["exit 0"], ["commit saved"]], mark: ["commit saved"], note: "This time everything passes. The hook ends with 0, and the commit is saved." },
        ],
      },
    },

    { heading: "Where hooks live" },
    "Every repository has a hidden folder `.git/hooks`. It comes with example files ending in `.sample`. Git ignores a file until you remove `.sample` from its name and make it runnable.",
    { code: ".git/\n  hooks/\n    pre-commit.sample\n    commit-msg.sample\n    pre-push.sample", language: "text" },
    {
      table: [
        ["Hook", "When it runs", "Typical use"],
        ["`pre-commit`", "Before a commit is created", "Run a linter or the tests, block secret files"],
        ["`commit-msg`", "After you write the message", "Check the message follows your team's style"],
        ["`pre-push`", "Before `git push` sends anything", "Run the full test suite"],
        ["`post-merge`", "After a merge finishes", "Reinstall packages when they changed"],
      ],
    },

    { heading: "Your first hook" },
    "Create a file named `pre-commit` (no extension) inside `.git/hooks`. This one stops you from committing a `.env` file.",
    {
      code: `#!/bin/sh
# stop the commit if .env is staged
if git diff --cached --name-only | grep -q '^\\.env$'; then
  echo "Do not commit .env"
  exit 1
fi`,
      language: "text",
    },
    "The first line says which program runs the script. `exit 1` tells Git something is wrong. On macOS and Linux, also run `chmod +x .git/hooks/pre-commit`. Git for Windows runs the script for you.",
    { code: `git add .env
git commit -m "add settings"`, output: `Do not commit .env` },

    { heading: "Skipping a hook" },
    "You can bypass the hooks once with `--no-verify`. Use it only in a real emergency, because the hook exists to protect you.",
    { code: `git commit --no-verify -m "wip"` },

    { heading: "Hooks and teams" },
    "The `.git` folder is not part of the history, so hooks are not copied when someone clones the project. Teams solve this in two ways.",
    {
      list: [
        "Keep hooks in a normal folder, such as `.githooks`, commit it, and run `git config core.hooksPath .githooks` once per clone.",
        "Use a tool made for this, such as Husky for JavaScript projects or the `pre-commit` tool for Python projects.",
      ],
    },
    { note: "A hook is a convenience, not security. Anyone can skip it. Important rules should be repeated on the server, with checks on GitHub." },
  ],
  quiz: [
    ask("When does a `pre-commit` hook run?", ["Before the commit is created", "After you push", "When you clone"], 0, "It can stop the commit."),
    ask("How does a hook tell Git to cancel the action?", ["It exits with a non-zero number", "It prints an error word", "It deletes itself"], 0, "`exit 1` means stop."),
    ask("Are hooks copied when someone clones the repository?", ["Yes", "No, `.git/hooks` is not shared", "Only on Windows"], 1, "Teams use `core.hooksPath` or tools such as Husky."),
    ask("Which flag skips the hooks for one commit?", ["`--no-verify`", "`--force`", "`--skip`"], 0, "Use it rarely."),
  ],
};

export default lesson;
