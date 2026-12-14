import { ask } from "@/content/ask";

const lesson = {
  id: "github-essentials",
  title: "GitHub essentials",
  minutes: 9,
  body: [
    { definition: "A remote is a copy of your repository that lives somewhere else, usually on GitHub. You connect your local repository to it, then send commits with `git push` and receive commits with `git pull`." },
    "Until now everything stayed on your computer. GitHub gives your project a second home online. That is a backup, a way to share, and the place where teams review each other's work.",

    {
      steps: {
        lanes: ["Your computer", "GitHub"],
        frames: [
          { lanes: [["C1", "C2"], []], note: "Your project, with two commits, is only on your computer." },
          { lanes: [["C1", "C2"], ["empty repo"]], mark: ["empty repo"], note: "You make an empty repository on GitHub and link it with `git remote add origin`. The link is named origin." },
          { lanes: [["C1", "C2"], ["C1​", "C2​"]], mark: ["C1​", "C2​"], note: "`git push -u origin main` sends your commits to GitHub." },
          { lanes: [["C1", "C2", "C3"], ["C1​", "C2​"]], mark: ["C3"], note: "You make a new commit, C3. GitHub does not know about it yet." },
          { lanes: [["C1", "C2", "C3"], ["C1​", "C2​", "C3​"]], mark: ["C3​"], note: "`git push` sends it. Now both sides match." },
        ],
      },
    },

    { heading: "Set up GitHub" },
    {
      list: [
        "Sign up at `github.com`. Pick a username you would be happy to put on a CV.",
        "Click New repository, give it a name and choose public or private.",
        "If you already have a local repository, do not tick the option that adds a README. An empty remote is easier to connect.",
      ],
    },
    {
      table: [
        ["Kind", "Who can see it", "Good for"],
        ["Public", "Anyone", "A portfolio and open source work"],
        ["Private", "You and the people you invite", "Client work and unfinished ideas"],
      ],
    },

    { heading: "Connect your project" },
    "Copy the repository address from GitHub, then tell your local repository about it.",
    { syntax: `git remote add <name> <url>
git remote -v
git branch -M main
git push -u <name> <branch>` },
    {
      table: [
        ["Part", "What it means"],
        ["`git remote add`", "Saves the address of a remote under a short name"],
        ["`<name>`", "The short name. Almost everyone uses `origin`"],
        ["`git remote -v`", "Lists your remotes with their fetch and push addresses"],
        ["`git branch -M main`", "Renames the current branch to `main`"],
        ["`-u`", "Remembers this remote branch, so later you can type only `git push`"],
      ],
    },
    {
      code: `git remote add origin https://github.com/username/repo-name.git
git remote -v
git branch -M main
git push -u origin main`,
      output: `origin  https://github.com/username/repo-name.git (fetch)
origin  https://github.com/username/repo-name.git (push)`,
    },
    "`origin` is only the default name of your remote. You can rename it, but most people keep it. `main` is the default branch name today. Older repositories may still use `master`.",
    { code: "git remote rename origin upstream" },

    { heading: "Everyday pushing" },
    "After the first push with `-u`, sharing new work is short.",
    { code: `git add .
git commit -m "update homepage"
git push` },

    { heading: "Fetch and pull" },
    "Your teammate pushed commit D while your own `main` still ends at C. There are two ways to get it.",
    {
      commits: {
        lanes: ["origin/main", "main (yours)"],
        nodes: { A: [0, 0], B: [1, 0], C: [2, 0], D: [3, 0], A2: [0, 1, "A"], B2: [1, 1, "B"], C2: [2, 1, "C"] },
        edges: [["A", "B"], ["B", "C"], ["C", "D"], ["A2", "B2"], ["B2", "C2"]],
        mark: ["D"],
      },
      caption: "The remote has A, B, C and D. Your machine has only A, B and C until you fetch or pull.",
    },
    {
      table: [
        ["Command", "What it does", "Changes your files?"],
        ["`git fetch origin`", "Downloads D, but leaves your branch where it is", "No"],
        ["`git pull origin main`", "Downloads D and merges it into your branch", "Yes"],
      ],
    },
    { code: `# download only, then look before you decide
git fetch origin

# download and merge in one step
git pull origin main` },
    "A good habit is to fetch when you want to see what changed before it touches your work. `git pull` is simply a fetch followed by a merge.",

    { heading: "Common mistakes" },
    {
      list: [
        "Creating the GitHub repository with a README and then pushing a local repository. The two histories differ, and Git refuses the push.",
        "Typing the wrong remote address. Check it with `git remote -v` before you push.",
        "Forgetting `-u` on the first push, then wondering why `git push` asks for more details.",
        "Pushing without pulling first. If someone else pushed, your push is rejected until you bring their commits in.",
      ],
    },
    { note: "Pull before you start work and before you push. Most conflicts come from working on an old copy." },
  ],
  quiz: [
    ask("What is `origin`?", ["A type of branch", "The usual name of your remote repository", "A Git command"], 1, "It is just the default short name for the remote. You can rename it."),
    ask("What does `-u` do in `git push -u origin main`?", ["Undoes the push", "Remembers the remote branch so later you can type `git push`", "Uploads only one file"], 1, "It sets the upstream branch."),
    ask("Which command downloads new commits but does not change your branch?", ["`git pull`", "`git merge`", "`git fetch`"], 2, "`fetch` only downloads. `pull` also merges."),
    ask("Which pair of habits avoids most conflicts?", ["Pull before you work and before you push", "Never commit", "Always use `--force`"], 0, "Starting from the latest commits keeps your copy close to the remote."),
  ],
};

export default lesson;
