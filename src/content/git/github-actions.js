import { ask } from "@/content/ask";

const lesson = {
  id: "github-actions",
  title: "GitHub Actions and CI",
  minutes: 8,
  body: [
    { definition: "GitHub Actions runs your own scripts on GitHub's computers when something happens in your repository, such as a push or a pull request. Using it to test every change is called continuous integration (CI)." },
    "People forget to run the tests. Machines do not. With CI, every push is built and tested automatically, and the result appears next to your pull request as a green tick or a red cross.",

    {
      sequence: {
        actors: ["You", "GitHub", "Runner"],
        steps: [
          ["You", "GitHub", "git push"],
          ["GitHub", "Runner", "start the workflow"],
          ["Runner", "Runner", "install, test, build"],
          ["Runner", "GitHub", "pass or fail", "reply"],
          ["GitHub", "You", "green tick or red cross", "reply"],
        ],
      },
      caption: "A runner is a temporary computer that GitHub starts for each run and throws away afterwards.",
    },

    {
      steps: {
        lanes: ["Event", "Steps on the runner", "Result"],
        frames: [
          { lanes: [["push"], [], []], mark: ["push"], note: "You push code to GitHub. A push is an event that can start a workflow." },
          { lanes: [["push"], ["checkout"], []], mark: ["checkout"], note: "A workflow starts on a fresh runner. Step one: get a copy of your code." },
          { lanes: [["push"], ["checkout", "install"], []], mark: ["install"], note: "Step two: install what the project needs." },
          { lanes: [["push"], ["checkout", "install", "test"], []], mark: ["test"], note: "Step three: run the tests." },
          { lanes: [["push"], ["checkout", "install", "test"], ["green tick"]], mark: ["green tick"], done: ["checkout", "install", "test"], note: "All steps passed. A green tick appears next to your commit. A failed step would show a red cross." },
        ],
      },
    },

    { heading: "The parts" },
    {
      table: [
        ["Word", "Meaning"],
        ["Workflow", "One automation, written in a YAML file"],
        ["Event", "What starts it: a `push`, a `pull_request`, a schedule"],
        ["Job", "A group of steps that run on one runner"],
        ["Step", "One command, or one ready-made action"],
        ["Runner", "The machine that runs the job, such as `ubuntu-latest`"],
      ],
    },
    {
      layers: ["Workflow (a .yml file)", "Job (runs on one runner)", "Step (one command or action)"],
      caption: "A workflow contains jobs. A job contains steps.",
    },

    { heading: "Your first workflow" },
    "Workflows live in the folder `.github/workflows` of your repository. Create a file called `ci.yml`. This example is for a Node.js project.",
    {
      code: `name: CI

on:
  push:
    branches: [main]
  pull_request:

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
      - run: npm ci
      - run: npm test`,
      language: "text",
    },
    "This file is configuration, not something you run in a terminal. Read it from the top.",
    {
      table: [
        ["Line", "What it does"],
        ["`on:`", "Run on every push to `main` and on every pull request"],
        ["`runs-on: ubuntu-latest`", "Use a fresh Linux machine"],
        ["`actions/checkout@v4`", "Downloads your code onto the runner"],
        ["`actions/setup-node@v4`", "Installs Node.js"],
        ["`run: npm ci`", "Installs your packages exactly as locked"],
        ["`run: npm test`", "Runs your tests. If they fail, the job fails"],
      ],
    },
    "YAML uses spaces for structure. Two spaces per level, never tabs. A wrong indent is the most common error.",

    { heading: "Publish it" },
    { code: `git add .github/workflows/ci.yml
git commit -m "add CI workflow"
git push` },
    "Open the Actions tab of your repository on GitHub to watch the run. On a pull request, the result shows at the bottom of the page.",

    { heading: "Working with branch protection" },
    {
      flow: [["Push", "your branch"], ["CI runs", "tests"], ["Green tick", "required check"], ["Merge", "allowed"]],
      via: ["triggers", "passes", "unlocks"],
      caption: "Mark the CI job as a required check, and nobody can merge code that fails the tests.",
    },

    { heading: "Keep secrets safe" },
    {
      list: [
        "Never write passwords or API keys in a workflow file. It is public history.",
        "Store them in the repository's Settings, under Secrets and variables, then read them from the workflow.",
        "Be careful with workflows from forks. Run only trusted code with secrets.",
      ],
    },
    { note: "Start small: one workflow that runs your tests. Add a build, a lint check and deployment later, one step at a time." },
  ],
  quiz: [
    ask("What does CI mean?", ["Continuous integration: testing every change automatically", "Code inspection", "Cloud install"], 0, "A machine checks each change."),
    ask("Where do workflow files live?", ["`.github/workflows`", "`.git/hooks`", "`src`"], 0, "GitHub looks only in that folder."),
    ask("What starts a workflow?", ["An event such as `push`", "Only you, by hand", "A timer only"], 0, "Events include `push`, `pull_request` and schedules."),
    ask("Where should an API key for a workflow be stored?", ["In repository Secrets", "In the YAML file", "In the commit message"], 0, "Workflow files are part of the visible history."),
  ],
};

export default lesson;
