import { ask } from "@/content/ask";

const lesson = {
  id: "flexbox",
  title: "Flexbox",
  minutes: 12,
  body: [
    { definition: "Flexbox is a layout method that places the children of a container in one direction, a row or a column, and shares the free space between them." },
    "Flexbox lays items out in one direction: a row or a column. Set `display: flex` on the parent.",
    "The parent is called the flex container and its children are flex items. The direction of the items is the main axis. The other direction is the cross axis.",
    { graph: { nodes: { start: [0, 0], "main axis": [3, 0], "cross axis": [0, 2] }, edges: [["start", "main axis"], ["start", "cross axis"]], directed: true }, caption: "With flex-direction: row. With column, the main axis points down and the cross axis points across." },

    { heading: "Syntax" },
    { syntax: ".container {\n  display: flex;\n  flex-direction: direction;\n  justify-content: main-axis-value;\n  align-items: cross-axis-value;\n  gap: length;\n}\n\n.item {\n  flex: grow shrink basis;\n}" },
    { table: [
        ["Part", "What it means"],
        ["`display: flex`", "Turns the element into a flex container"],
        ["`direction`", "`row` (default) or `column`"],
        ["`justify-content`", "Places items along the main axis"],
        ["`align-items`", "Places items across the main axis"],
        ["`gap`", "Space between the items"],
        ["`grow`, `shrink`, `basis`", "How much an item may grow, may shrink, and its starting size"],
    ] },

    { heading: "When to use Flexbox" },
    { list: [
        "A navigation bar with a logo on one side and links on the other.",
        "Centring something both across and down.",
        "A row of buttons or tags that wraps onto new lines.",
        "A column of items with even spacing.",
    ] },

    { heading: "Examples" },
    "The child sits exactly in the middle of the box, across and down.",
    { code: ".box {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  height: 200px;\n}" },
    "The sidebar stays 200px wide, and the content takes all the space that is left.",
    { code: ".layout { display: flex; gap: 16px; }\n.sidebar { flex: 0 0 200px; }\n.content { flex: 1; }" },
    "Cards sit side by side and move to a new line when there is not enough room. Each is at least about 150px wide.",
    { code: ".cards {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px;\n}\n.cards > div { flex: 1 1 150px; }" },

    "`flex-direction` chooses which way the items are laid out. `row` is the default, and the `-reverse` values start from the other end.",
    { code: ".row      { display: flex; flex-direction: row; }            /* 1 2 3 */\n.backward { display: flex; flex-direction: row-reverse; }    /* 3 2 1 */\n.column   { display: flex; flex-direction: column; }         /* 1 on top */\n.upward   { display: flex; flex-direction: column-reverse; } /* 3 on top */" },
    { heading: "Container properties" },
    { table: [
        ["Property", "Values", "What it does"],
        ["`flex-direction`", "`row`, `column`, `row-reverse`, `column-reverse`", "Sets the main axis"],
        ["`flex-wrap`", "`nowrap`, `wrap`, `wrap-reverse`", "Allows more than one line. The default is `nowrap`"],
        ["`justify-content`", "`flex-start`, `center`, `flex-end`, `space-between`, `space-around`, `space-evenly`", "Shares space along the main axis"],
        ["`align-items`", "`stretch`, `flex-start`, `center`, `flex-end`, `baseline`", "Lines items up on the cross axis. They stretch by default"],
        ["`align-content`", "`center`, `space-between` and others", "Places the lines when items wrap"],
        ["`gap`", "`12px`, `1rem 2rem`", "Space between items"],
    ] },
    "With `flex-wrap: wrap`, items that do not fit on a line move to a new line. Watch what happens as the container gets narrower.",
    {
      steps: {
        lanes: ["Line 1", "Line 2", "Line 3", "Line 4"],
        frames: [
          { lanes: [["A", "B", "C", "D"], [], [], []], note: "The container is wide, so all four items fit on one line." },
          { lanes: [["A", "B", "C"], ["D"], [], []], mark: ["D"], note: "The container gets narrower. D no longer fits, so it wraps to a new line." },
          { lanes: [["A", "B"], ["C", "D"], [], []], mark: ["C"], note: "Narrower again. Now only two items fit on a line." },
          { lanes: [["A"], ["B"], ["C"], ["D"]], mark: ["B", "C", "D"], note: "Very narrow: one item on each line. With `nowrap`, the default, the items would stay on one line and shrink instead." },
        ],
      },
    },

    "Change the menus and the sliders. The three boxes have different heights, so you can see what `align-items` does. Try `column` to turn the main axis.",
    {
      live: {
        label: "Three flex items in a flex container",
        parent: "display:flex; flex-direction:{direction}; justify-content:{justify}; align-items:{align}; gap:{gap}px; height:190px; background:var(--surface); border-radius:6px; padding:6px",
        items: [["1", "padding:4px 10px"], ["2", "padding:16px 10px"], ["3", "padding:28px 10px"]],
        controls: [
          {
            key: "direction",
            label: "flex-direction",
            options: ["row", "row-reverse", "column", "column-reverse"],
          },
          {
            key: "justify",
            label: "justify-content",
            options: ["flex-start", "center", "flex-end", "space-between", "space-around", "space-evenly"],
          },
          {
            key: "align",
            label: "align-items",
            options: ["stretch", "flex-start", "center", "flex-end", "baseline"],
          },
          { key: "gap", label: "gap", min: 0, max: 30, step: 2, value: 8, unit: "px" },
        ],
        code: ".container {\n  display: flex;\n  flex-direction: {direction};\n  justify-content: {justify};\n  align-items: {align};\n  gap: {gap}px;\n}",
      },
    },

    { heading: "Item properties" },
    { table: [
        ["Property", "Example", "What it does"],
        ["`flex`", "`flex: 1`", "Lets the item take a share of the free space"],
        ["`flex-grow`", "`flex-grow: 2`", "Size of its share when growing. The default is 0"],
        ["`flex-shrink`", "`flex-shrink: 0`", "Stops or allows shrinking. The default is 1"],
        ["`flex-basis`", "`flex-basis: 200px`", "Size before space is shared"],
        ["`align-self`", "`align-self: flex-end`", "Cross-axis position for one item"],
        ["`order`", "`order: -1`", "Changes where the item appears"],
    ] },

    { heading: "Growing and shrinking" },
    "`flex-grow` says how big a share of the free space an item gets. In a 600px container, three items that start at 100px leave 300px free. With `flex-grow` values of 1, 1 and 2, the third item gets twice as much of it.",
    { code: ".container { display: flex; width: 600px; }\n.a, .b { flex: 1 1 100px; }\n.c     { flex: 2 1 100px; }" },
    { bars: [["a (grow 1)", 175], ["b (grow 1)", 175], ["c (grow 2)", 250]], unit: "px", caption: "The final widths of the three items." },
    "`flex-shrink` is the opposite: it says how much an item gives up when there is not enough room, compared with the other items. `0` means the item never shrinks.",
    "`align-self` changes the cross-axis position of one item, so it can differ from what `align-items` set for all of them.",
    { code: ".container { display: flex; align-items: flex-start; height: 150px; }\n.special   { align-self: flex-end; }" },
    "Now give each box its own `flex-grow`. A box with `2` gets twice the share of the free space that a box with `1` gets. A box with `0` keeps its starting size.",
    {
      live: {
        label: "Three flex items that grow by different amounts",
        parent: "display:flex; gap:8px; background:var(--surface); border-radius:6px; padding:6px",
        items: [
          ["A", "flex-grow:{a}; flex-basis:60px"],
          ["B", "flex-grow:{b}; flex-basis:60px"],
          ["C", "flex-grow:{c}; flex-basis:60px"],
        ],
        controls: [
          { key: "a", label: "A flex-grow", min: 0, max: 4, step: 1, value: 1, unit: "" },
          { key: "b", label: "B flex-grow", min: 0, max: 4, step: 1, value: 1, unit: "" },
          { key: "c", label: "C flex-grow", min: 0, max: 4, step: 1, value: 2, unit: "" },
        ],
        code: ".a { flex-grow: {a}; }\n.b { flex-grow: {b}; }\n.c { flex-grow: {c}; }",
      },
    },

    { heading: "Common mistakes" },
    { list: [
        "Putting `display: flex` on the items. It goes on their parent.",
        "Forgetting that with `flex-direction: column`, `justify-content` works up and down.",
        "Expecting to centre things down the box when the container has no extra height.",
        "A long word or wide table keeping an item from shrinking. Add `min-width: 0` to that item.",
    ] },
    { heading: "Practice" },
    { list: [
        "Build your `float` layout again, this time with Flexbox.",
        "Make a navigation bar with a round logo and the links Home, About and Contact, with two boxes below it, one on the left and one on the right.",
        "Make a page with a logo on the left of the bar and the links on the right, then a wide picture area, then a row of three profile cards.",
    ] },
    { note: "`order` changes only what you see. Keyboard and screen reader users still follow the order in the HTML." },
  ],
  code: `<style>
  .bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    padding: 12px;
    background: #fff3e6;
    font-family: system-ui, sans-serif;
  }
  button { padding: 8px 14px; }
</style>

<div class="bar">
  <strong>Logo</strong>
  <span>Home · Courses · About</span>
  <button>Sign up</button>
</div>`,
  quiz: [
    ask("What goes on the parent to use Flexbox?", ["`display: flex`", "`flex: parent`", "`position: flex`"], 0, "The parent becomes a flex container."),
    ask("Which property adds space between items?", ["`spacing`", "`gap`", "`between`"], 1, "`gap` works in Flexbox and Grid."),
    ask("With `flex-direction: row`, which property centres items up and down?", ["`justify-content`", "`align-items`", "`text-align`"], 1, "`align-items` works on the cross axis."),
    ask("Which value lets items move to a new line?", ["`flex-wrap: wrap`", "`flex-direction: row`", "`flex: 1`"], 0, "By default all items stay on one line."),
  ],
};

export default lesson;
