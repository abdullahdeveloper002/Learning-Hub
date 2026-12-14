import { ask } from "@/content/ask";

const lesson = {
  id: "what-is-git",
  title: "What is Git?",
  minutes: 6,
  body: [
    { definition: "Git is a version control system. It records the changes you make to your files over time, so you can look back at any earlier version." },
    "Think of Git as a timeline for your project. Each saved point on that timeline is called a commit. You can read the timeline, compare two points on it, and go back when something breaks.",

    {
      commits: {
        lanes: [""],
        nodes: { A: [0, 0], B: [1, 0], C: [2, 0] },
        edges: [["A", "B"], ["B", "C"]],
        mark: ["C"],
        labels: { A: "commit 1", B: "commit 2", C: "commit 3" },
      },
      caption: "Each circle is one commit. New commits are added to the right, so the newest one is on the end." },

    "Git is often used together with GitHub, a website where you keep a copy of your project online, share it and work on it with other people. You will meet GitHub in its own lesson.",

    {
      steps: {
        indexes: false,
        frames: [
          { cells: ["C1"], mark: ["C1"], labels: { HEAD: 0 }, note: "You make your first commit, C1. HEAD is a label that shows where you are now." },
          { cells: ["C1", "C2"], mark: ["C2"], labels: { HEAD: 1 }, note: "You save again. A new commit, C2, is added on the right, and HEAD moves to it." },
          { cells: ["C1", "C2", "C3"], mark: ["C3"], labels: { HEAD: 2 }, note: "A third commit. The newest commit is always on the end of the timeline." },
          { cells: ["C1", "C2", "C3"], mark: ["C1"], labels: { HEAD: 2 }, note: "You can look at any earlier commit, such as C1. Nothing is lost, because the timeline keeps every point." },
        ],
      },
    },

    { heading: "Why use Git" },
    {
      list: [
        "You get a clear history of every change, and who made it.",
        "You get safe save points that you can return to at any time.",
        "Many people can work on the same project without overwriting each other.",
        "You can undo a mistake without losing the good work around it.",
      ],
    },

    { heading: "The basic loop" },
    "Almost everything you do with Git is this loop. You will learn each step properly in the next lessons.",
    {
      flow: ["Edit your files", "Stage the changes", "Commit them", "Push to GitHub"],
      via: ["git add", "git commit", "git push"],
      caption: "The everyday workflow. Staging and committing are explained in How Git works.",
    },

    { heading: "A short history" },
    "Linus Torvalds created Git in 2005, while he was working on the Linux kernel. He needed a fast and reliable way to manage changes made by a very large team.",
    "The older tools of that time were slower and made branching painful. Git was designed for speed, for safe data and for work that is spread over many computers. That design is the reason it became the standard tool for software teams.",
    {
      table: [
        ["Reason Git won", "What it means for you"],
        ["Handles large projects", "It stays fast with many files and many contributors"],
        ["Cheap branching", "You can try an idea on a separate line of work without cost"],
        ["Fast and reliable", "Even big codebases feel quick, and the history is protected"],
        ["Free and open source", "No licence to buy, and anyone can read how it works"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Thinking Git and GitHub are the same thing. Git is the tool on your computer; GitHub is a website that hosts repositories.",
        "Thinking a commit saves automatically. A commit only happens when you ask for it, so save your files first and then commit.",
        "Waiting a week before the first commit. Small, frequent commits are what make the history useful.",
      ],
    },
    { note: "You do not need to memorise any command yet. First understand the idea: a project is a line of commits, and you decide when to add the next one." },
  ],
  quiz: [
    ask("What does Git do?", ["It hosts websites", "It tracks changes to files over time", "It compiles code"], 1, "Git is a version control system. It keeps the history of your files."),
    ask("What is a commit?", ["A saved point in the project's timeline", "A copy of GitHub", "A type of branch"], 0, "Each commit is a snapshot you can return to later."),
    ask("Who created Git, and when?", ["Linus Torvalds, in 2005", "GitHub, in 2015", "Microsoft, in 1995"], 0, "It was built for the Linux kernel."),
    ask("Which is a reason Git became so popular?", ["It only works on one computer", "Branching is cheap and it is fast", "It needs no files"], 1, "Fast, reliable and easy branching made it the standard."),
  ],
};

export default lesson;
