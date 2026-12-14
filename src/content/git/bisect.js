import { ask } from "@/content/ask";

const lesson = {
  id: "bisect",
  title: "Bisect: find the commit that broke it",
  minutes: 8,
  body: [
    { definition: "`git bisect` finds the exact commit that introduced a bug. You tell Git one good commit and one bad commit, and it checks the commits in between by binary search." },
    "The app worked last week. Today it is broken. Between then and now there are 200 commits. Reading them all would take hours. Bisect cuts the list in half again and again, so you test only about eight commits.",

    {
      steps: {
        indexes: false,
        frames: [
          { cells: ["c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8"], labels: { good: 0, bad: 7 }, note: "c1 worked and c8 is broken. The bug came in somewhere between them." },
          { cells: ["c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8"], mark: ["c4"], labels: { good: 0, test: 3, bad: 7 }, note: "Git picks the middle commit, c4, and checks it out. You test it." },
          { cells: ["c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8"], labels: { good: 3, bad: 7 }, note: "c4 works, so you say `git bisect good`. The bug came later. Half of the commits are ruled out." },
          { cells: ["c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8"], mark: ["c6"], labels: { good: 3, test: 5, bad: 7 }, note: "Git picks the middle again: c6. You test it." },
          { cells: ["c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8"], labels: { good: 3, bad: 5 }, note: "c6 is broken, so you say `git bisect bad`. The bug is in c6 or earlier." },
          { cells: ["c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8"], mark: ["c5"], labels: { good: 3, test: 4, bad: 5 }, note: "One commit is left to test: c5." },
          { cells: ["c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8"], mark: ["c6"], labels: { good: 4, bad: 5 }, note: "c5 works. So c6 is the first bad commit. Three tests found it among eight commits." },
        ],
      },
    },

    { heading: "How the search works" },
    {
      cells: ["c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8"],
      labels: { 0: "good", 7: "bad", 3: "test this" },
      mark: [3],
      caption: "Step 1: c1 worked and c8 is broken. Git jumps to the middle, c4, and you test it.",
    },
    {
      cells: ["c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8"],
      labels: { 3: "good", 7: "bad", 5: "test this" },
      mark: [5],
      caption: "Step 2: c4 works, so the bug is later. Git checks the middle of c5 to c8.",
    },
    {
      cells: ["c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8"],
      labels: { 4: "good", 5: "first bad" },
      mark: [5],
      caption: "Step 3: c5 works and c6 does not. c6 is the commit that broke it.",
    },
    "Each step halves the list. Two thousand commits need only about eleven tests.",

    { heading: "Running a bisect" },
    { syntax: `git bisect start
git bisect bad
git bisect good <commit>` },
    {
      table: [
        ["Command", "What it does"],
        ["`git bisect start`", "Begins the search"],
        ["`git bisect bad`", "Marks the current commit as broken (you can name another commit)"],
        ["`git bisect good <commit>`", "Marks a commit you know worked"],
        ["`git bisect reset`", "Ends the search and returns you to your branch"],
      ],
    },
    {
      code: `git bisect start
git bisect bad
git bisect good v1.0.0`,
      output: `Bisecting: 3 revisions left to test after this (roughly 2 steps)
[9c8b7a6] add cart total`,
    },
    "Git checks out a commit in the middle. Run your app or test. Then tell Git what you saw.",
    { code: `# the bug is still there
git bisect bad

# the bug is gone
git bisect good`, output: `9c8b7a6d is the first bad commit
commit 9c8b7a6d
    add discount code` },
    "When Git says `is the first bad commit`, read that commit with `git show`. Then end the search.",
    { code: `git show 9c8b7a6d
git bisect reset` },

    { heading: "Let Git test for you" },
    "If you have a command that fails when the bug is present, such as a test, Git can run the whole search alone.",
    { syntax: `git bisect run <command>` },
    { code: `git bisect start
git bisect bad
git bisect good v1.0.0
git bisect run npm test` },
    "The command must exit with `0` when the commit is good and a non-zero number when it is bad. Git marks each commit by itself and prints the first bad one.",

    { heading: "Good habits" },
    {
      list: [
        "Commit or stash your own work first. Bisect moves you between old commits.",
        "Small, focused commits make the answer clearer. One bad commit with 40 changes is hard to read.",
        "Always finish with `git bisect reset`, or you stay on an old commit.",
        "If you cannot test a commit, run `git bisect skip` to ignore it.",
      ],
    },
    { note: "Bisect only works because history is a clear list of commits. Good commit habits make this tool possible." },
  ],
  quiz: [
    ask("What does `git bisect` do?", ["Finds the commit that introduced a bug", "Splits a branch in two", "Deletes bad commits"], 0, "It uses binary search over the history."),
    ask("About how many tests do 1,000 commits need?", ["About 10", "About 500", "All 1,000"], 0, "Each step halves the list, so it is about log2 of 1,000."),
    ask("Which command ends the search and takes you back to your branch?", ["`git bisect reset`", "`git bisect stop`", "`git reset --hard`"], 0, "Always run it when you are done."),
    ask("How does `git bisect run` know if a commit is bad?", ["The command exits with a non-zero number", "You type it in", "It reads the commit message"], 0, "Exit `0` means good, anything else means bad."),
  ],
};

export default lesson;
