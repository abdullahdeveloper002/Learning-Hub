import { ask } from "@/content/ask";

const lesson = {
  id: "submodules-and-worktrees",
  title: "Worktrees and submodules",
  minutes: 7,
  body: [
    { definition: "A worktree lets you open a second branch in a second folder from the same repository. A submodule lets one repository contain a fixed version of another repository." },
    "These are two advanced tools. You will not need them every day, but you will meet them in real projects, so it is good to know what they do.",

    { heading: "Worktrees: two branches at once" },
    "Usually, switching branches changes the files in one folder. If you are in the middle of work and need to fix a bug on `main`, you must stash or commit first. A worktree gives the other branch its own folder, so nothing needs to be saved or switched.",
    {
      commits: {
        lanes: ["main", "hotfix/typo"],
        nodes: { A: [0, 0], B: [1, 0], C: [2, 0], H: [2, 1] },
        edges: [["A", "B"], ["B", "C"], ["B", "H"]],
        mark: ["C", "H"],
        labels: { C: "folder: my-project", H: "folder: my-project-hotfix" },
      },
      caption: "One repository, two folders. Each folder has a different branch open at the same time.",
    },
    { syntax: `git worktree add -b <new-branch> <folder> <start-point>` },
    {
      table: [
        ["Part", "What it means"],
        ["`-b <new-branch>`", "Create a new branch with this name"],
        ["`<folder>`", "Where the new folder goes, for example `../my-project-hotfix`"],
        ["`<start-point>`", "The commit or branch to start from, such as `main`"],
      ],
    },
    { code: `git worktree add -b hotfix/typo ../my-project-hotfix main
git worktree list`, output: `/home/you/my-project         3c4d5e6 [feature/login]
/home/you/my-project-hotfix  9a8b7c6 [hotfix/typo]` },
    "Open the new folder, fix the bug, commit and push as usual. When you finish, remove it.",
    { code: `git worktree remove ../my-project-hotfix` },
    "Git does not allow the same branch in two worktrees at once. That protects you from editing one branch in two places.",

    { heading: "Submodules: a repository inside a repository" },
    "Sometimes your project depends on another repository, such as a shared library owned by your team. A submodule places that repository inside yours at a fixed commit.",
    {
      flow: [["Your project", "one repository"], ["libs/tool", "another repository"]],
      via: ["points at one commit"],
      caption: "Your project does not copy the library. It stores only which commit of it to use.",
    },
    { code: `git submodule add https://github.com/team/tool.git libs/tool
git commit -m "add tool as a submodule"` },
    "Git creates a small file called `.gitmodules`, and your project remembers the exact commit of the library. Everyone who uses your project gets the same version.",
    {
      table: [
        ["Command", "What it does"],
        ["`git clone --recurse-submodules <url>`", "Clones the project and fills in the submodules"],
        ["`git submodule update --init --recursive`", "Fills in submodules in a project you cloned without the flag"],
        ["`git submodule update --remote`", "Moves a submodule to the newest commit of its branch"],
      ],
    },
    "A plain `git clone` leaves the submodule folders empty. This surprises many people.",

    { heading: "When to choose them" },
    {
      compare: [
        { title: "Worktree", tone: "plain", lines: ["Same project, several branches", "Quick fix while you keep working", "Reviewing a teammate's branch side by side"] },
        { title: "Submodule", tone: "plain", lines: ["Another project, pinned at one version", "A shared library used by several repositories", "Often replaced by a package manager"] },
      ],
      caption: "A worktree is about branches. A submodule is about dependencies.",
    },
    { note: "For ordinary dependencies, a package manager such as npm or pip is usually simpler than a submodule. Use a submodule when you need the library's full Git history in the same project." },
  ],
  quiz: [
    ask("What does a worktree give you?", ["A second folder with another branch open", "A copy of GitHub", "A backup"], 0, "Both branches are open at the same time."),
    ask("Can one branch be open in two worktrees at once?", ["Yes", "No, Git prevents it", "Only on `main`"], 1, "This protects you from editing one branch in two places."),
    ask("What does your project store for a submodule?", ["The exact commit to use", "A full copy of the files only", "Nothing"], 0, "Everyone gets the same version."),
    ask("A plain `git clone` of a project with submodules gives you what?", ["Empty submodule folders", "Everything filled in", "An error"], 0, "Use `--recurse-submodules` to fill them in."),
  ],
};

export default lesson;
