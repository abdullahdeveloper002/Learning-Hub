import { ask } from "@/content/ask";

const lesson = {
  id: "git-vs-github",
  title: "Git vs GitHub",
  minutes: 6,
  body: [
    { definition: "Git is the version control tool that runs on your computer. GitHub is a website that hosts Git repositories online and adds tools for working together." },
    "People often say the two names as if they mean one thing. They do not. You can use Git for years without ever opening GitHub, but GitHub cannot work without Git.",

    {
      steps: {
        lanes: ["Your computer (Git)", "GitHub (online)"],
        frames: [
          { lanes: [["C1", "C2"], []], note: "Git runs on your computer and keeps two commits, C1 and C2. GitHub has nothing yet." },
          { lanes: [["C1", "C2"], ["C1​", "C2​"]], mark: ["C1​", "C2​"], note: "You push. GitHub stores a copy of your commits online." },
          { lanes: [["C1", "C2"], ["C1​", "C2​", "C3​"]], mark: ["C3​"], note: "A teammate pushes a new commit, C3, to GitHub. Your computer does not have it yet." },
          { lanes: [["C1", "C2", "C3"], ["C1​", "C2​", "C3​"]], mark: ["C3"], note: "You pull. Git on your computer gets C3. Git does the work. GitHub is the place where people meet." },
        ],
      },
    },

    { heading: "What each one does" },
    "Git lives on your machine. It tracks changes, creates commits and manages branches, even when you have no internet.",
    "GitHub is a service on the web. It keeps a shared copy of your project and adds team features such as pull requests, issues and code review.",
    {
      table: [
        ["Topic", "Git", "GitHub"],
        ["What it is", "A tool", "A hosting service"],
        ["Where it runs", "Your computer", "The cloud"],
        ["Needs internet", "No, for local work", "Yes, to sync"],
        ["Stores history", "Yes, on your machine", "Yes, as a remote copy"],
      ],
    },

    { heading: "Repositories" },
    "A repository, or repo, is a project folder that Git tracks. It holds your files and a hidden `.git` folder where the whole history is kept.",
    {
      layers: ["GitHub (remote repository)", "Your computer (local repository)", "Working files"],
      caption: "The same project exists in two places: a local repo where you do your daily work, and a remote repo that you share.",
    },
    {
      list: [
        "Local repository: on your machine. You commit here every day.",
        "Remote repository: on GitHub or a similar host. You `push` to upload and `pull` to download.",
      ],
    },

    { heading: "Other hosting services" },
    "GitHub is the most popular host, but it is not the only one. Any of these works with the same Git commands.",
    {
      table: [
        ["Service", "Note"],
        ["GitHub", "The largest community, used for open source and for work"],
        ["GitLab", "Hosting with built-in project tools"],
        ["Bitbucket", "Hosting from Atlassian"],
        ["Codeberg", "A community-run host for open source"],
      ],
    },
    "Because the history lives in Git itself, you can move a project from one host to another without losing it.",

    { heading: "Common mistakes" },
    {
      list: [
        "Saying \"I pushed to Git\". You push to a remote, such as GitHub. Git is the tool, not the place.",
        "Thinking you need GitHub to start. Run `git init` in a folder and you already have a working repository.",
        "Deleting the `.git` folder to \"clean up\". That deletes the entire local history.",
      ],
    },
    { note: "A good habit: learn Git on its own first. Once local commits feel natural, adding GitHub is only one extra step, connecting a remote." },
  ],
  quiz: [
    ask("Which one is a hosting service for repositories?", ["GitHub", "Git", "A commit"], 0, "GitHub stores repositories online. Git is the tool on your computer."),
    ask("Do you need internet to make a commit?", ["Yes, always", "No, commits are saved locally", "Only on Windows"], 1, "Git works on your machine. You only need internet to sync with a remote."),
    ask("What does the hidden `.git` folder contain?", ["Only your passwords", "The full history of the project", "A copy of GitHub"], 1, "All commits and settings of the repository live there."),
    ask("Which is NOT an alternative to GitHub?", ["GitLab", "Bitbucket", "Linux kernel"], 2, "The Linux kernel is a project, not a hosting platform."),
  ],
};

export default lesson;
