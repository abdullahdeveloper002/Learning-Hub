import { ask } from "@/content/ask";

const lesson = {
  id: "tags",
  title: "Tags",
  minutes: 6,
  body: [
    { definition: "A tag is a fixed label on one commit. It marks an important point in history, usually a release such as `v1.0.0`." },
    "A branch moves forward every time you commit. A tag never moves. That is what makes it useful: `v1.0.0` always points to exactly the code you released.",

    {
      steps: {
        indexes: false,
        frames: [
          { cells: ["C1", "C2", "C3"], mark: ["C3"], labels: { main: 2 }, note: "main points at the newest commit, C3. This is the version you are about to release." },
          { cells: ["C1", "C2", "C3"], mark: ["C3"], labels: { main: 2, "v1.0": 2 }, note: "You tag C3 as v1.0. A tag is a fixed name for one commit." },
          { cells: ["C1", "C2", "C3", "C4", "C5"], mark: ["C4", "C5"], labels: { "v1.0": 2, main: 4 }, note: "You keep working. The main label moves forward to C5." },
          { cells: ["C1", "C2", "C3", "C4", "C5"], mark: ["C3"], labels: { "v1.0": 2, main: 4 }, note: "The tag stays on C3. You can always return to exactly what you released." },
        ],
      },
    },

    { heading: "Why tags exist" },
    {
      list: [
        "To mark version releases, such as `v1.0.0`.",
        "To bookmark stable checkpoints.",
        "To refer to one commit permanently, without remembering its ID.",
      ],
    },
    {
      commits: {
        lanes: [""],
        nodes: { A: [0, 0], B: [1, 0], C: [2, 0], D: [3, 0], E: [4, 0], F: [5, 0] },
        edges: [["A", "B"], ["B", "C"], ["C", "D"], ["D", "E"], ["E", "F"]],
        mark: ["C"],
        labels: { C: "v1.0.0", F: "main" },
      },
      caption: "The tag `v1.0.0` was made on C. After two more commits, `main` is at F, but the tag still points at C.",
    },

    { heading: "Two kinds of tag" },
    {
      table: [
        ["Kind", "What it is", "Command"],
        ["Lightweight", "A simple pointer to a commit. No extra information", "`git tag v1.0.0`"],
        ["Annotated", "Also stores the author, the date and a message. Recommended for releases", "`git tag -a v1.0.0 -m \"first stable release\"`"],
      ],
    },

    { heading: "Creating tags" },
    { syntax: `git tag <name> [<commit>]
git tag -a <name> -m "<message>"` },
    {
      table: [
        ["Part", "What it means"],
        ["`<name>`", "The label, often a version such as `v1.0.0`"],
        ["`<commit>`", "A commit ID. Leave it out to tag the current commit"],
        ["`-a`", "Makes an annotated tag"],
        ["`-m \"<message>\"`", "The message stored with an annotated tag"],
      ],
    },
    {
      code: `# tag the current commit
git tag v1.0.0

# tag a specific commit
git tag v0.9.0 a1b2c3d

# annotated tag with a message
git tag -a v1.0.0 -m "release version 1.0.0"`,
    },

    { heading: "Listing and inspecting tags" },
    {
      code: `# list all tags
git tag

# list tags matching a pattern
git tag -l "v1.*"

# see tag details
git show v1.0.0`,
    },

    { heading: "Sharing tags" },
    "`git push` does not send tags. You must push them on purpose.",
    {
      code: `# push one tag
git push origin v1.0.0

# push all tags
git push origin --tags`,
    },

    { heading: "Deleting a tag" },
    "Delete it locally, and then on the remote if you pushed it.",
    {
      code: `git tag -d v1.0.0
git push origin --delete v1.0.0`,
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Expecting `git push` to send tags. Push them with `git push origin <tag>` or `--tags`.",
        "Using lightweight tags for releases. An annotated tag records who made it and why.",
        "Tagging the wrong commit. Check with `git log --oneline` first.",
        "Reusing a version name for a different commit. A released version should keep its meaning.",
      ],
    },
    { note: "Use a version number scheme and keep to it. A name like `v1.2.0` tells everyone what changed at a glance." },
  ],
  quiz: [
    ask("What does a tag do?", ["Moves with every commit", "Stays fixed on one commit", "Deletes old commits"], 1, "Unlike a branch, a tag does not move."),
    ask("Which tag is recommended for releases?", ["Lightweight", "Annotated", "Hidden"], 1, "It stores the author, the date and a message."),
    ask("Which command sends every tag to GitHub?", ["`git tag -l`", "`git push origin --tags`", "`git push`"], 1, "A plain `git push` does not send tags."),
    ask("Which command deletes a local tag?", ["`git tag -d v1.0.0`", "`git branch -d v1.0.0`", "`git restore v1.0.0`"], 0, "`-d` deletes the tag."),
  ],
};

export default lesson;
