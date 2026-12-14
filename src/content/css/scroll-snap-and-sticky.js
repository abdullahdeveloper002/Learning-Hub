import { ask } from "@/content/ask";

const lesson = {
  id: "scroll-snap-and-sticky",
  title: "Scroll snap and sticky",
  minutes: 7,
  body: [
    { definition: "Scroll snap makes a scrolling box stop neatly on each item, and `position: sticky` keeps an element in view while you scroll past it." },
    "Sliders, photo rows and table headers used to need JavaScript. Now a few lines of CSS give you the same, and it works with touch, mouse and keyboard.",
    {
      cells: ["1", "2", "3", "4", "5"],
      mark: [1],
      under: ["", "snaps here", "", "", ""],
      braces: [[1, 2, "visible part"]],
      caption: "A scrolling row. When you let go, the box slides to the nearest snap point, so a card is never cut in half.",
    },

    { heading: "Syntax" },
    { syntax: ".scroller {\n  overflow-x: auto;\n  scroll-snap-type: x mandatory;\n  scroll-behavior: smooth;\n}\n\n.item {\n  scroll-snap-align: start;\n}\n\n.header {\n  position: sticky;\n  top: 0;\n}" },
    { table: [
        ["Part", "What it means"],
        ["`scroll-snap-type`", "On the box. The direction, and how strict: `mandatory` or `proximity`"],
        ["`scroll-snap-align`", "On each item. Which edge snaps: `start`, `center` or `end`"],
        ["`scroll-behavior`", "`smooth` makes jumps to a link glide"],
        ["`scroll-padding`", "Space kept at the edge, so a fixed header does not cover the target"],
        ["`position: sticky`", "Scrolls normally, then sticks at the `top` you give"],
    ] },

    "Scroll the row sideways. With `mandatory`, it always stops exactly on a box. With `proximity`, it only snaps when you stop close to one. Choose which edge of the box it snaps to.",
    {
      live: {
        label: "A row of boxes you can scroll sideways",
        parent: "display:flex; gap:8px; overflow-x:auto; scroll-snap-type:{snap}; background:var(--surface); border-radius:6px; padding:6px",
        child: "flex:0 0 70%; height:80px; scroll-snap-align:{align}",
        items: ["1", "2", "3", "4", "5"],
        controls: [
          { key: "snap", label: "scroll-snap-type", options: ["x mandatory", "x proximity", "none"] },
          { key: "align", label: "scroll-snap-align", options: ["start", "center", "end"] },
        ],
        code: ".row {\n  overflow-x: auto;\n  scroll-snap-type: {snap};\n}\n\n.box {\n  scroll-snap-align: {align};\n}",
      },
    },

    { heading: "When to use them" },
    { list: [
        "For a row of cards or photos that you swipe.",
        "For full-screen sections, one after another.",
        "For a table header or a section title that stays on screen.",
        "For a table of contents that follows the reader.",
    ] },

    { heading: "Examples" },
    "A row of cards. Each card snaps to the left edge of the box.",
    { code: ".row {\n  display: flex;\n  gap: 12px;\n  overflow-x: auto;\n  scroll-snap-type: x mandatory;\n}\n\n.row > * {\n  flex: 0 0 80%;\n  scroll-snap-align: start;\n}" },
    "`mandatory` always snaps. `proximity` snaps only when you stop close to a point. Use `proximity` for long, free content so people are not forced.",
    { code: ".page {\n  overflow-y: auto;\n  scroll-snap-type: y proximity;\n}" },
    "A sticky header scrolls with the page until it reaches `top: 0`, and then it stays.",
    { code: "thead th {\n  position: sticky;\n  top: 0;\n  background: white;\n}" },
    {
      flow: [["Normal", "scrolls with the page"], ["Reaches top: 0", "starts to stick"], ["Parent ends", "scrolls away with it"]],
      via: ["scroll", "scroll more"],
      caption: "A sticky element stays inside its parent. When the parent ends, the element goes with it.",
    },
    "Smooth scrolling makes `#links` glide. Add `scroll-margin-top` on the targets, so a sticky header does not hide the title.",
    { code: "html {\n  scroll-behavior: smooth;\n}\n\nh2[id] {\n  scroll-margin-top: 72px;\n}" },

    { heading: "Ways to write it" },
    { table: [
        ["Written", "Result"],
        ["`scroll-snap-type: x mandatory`", "Sideways, always snap"],
        ["`scroll-snap-type: y proximity`", "Up and down, snap only when close"],
        ["`scroll-snap-align: center`", "The middle of the item snaps"],
        ["`scroll-snap-stop: always`", "A quick swipe cannot skip an item"],
        ["`position: sticky; top: 1rem`", "Sticks 1rem from the top"],
        ["`position: sticky; bottom: 0`", "Sticks at the bottom edge"],
    ] },

    { heading: "Common mistakes" },
    { list: [
        "Putting `overflow: hidden` on a parent of a sticky element. It stops sticking.",
        "Forgetting `top` on a sticky element. It needs at least one edge.",
        "Using `mandatory` on very tall items. People cannot scroll to the middle of them.",
        "Using `scroll-behavior: smooth` without a way out for people who dislike motion. Wrap it in `@media (prefers-reduced-motion: no-preference)`.",
    ] },
    { note: "Check that the sticky element has a parent taller than itself. If the parent is the same height, there is nothing to scroll through." },
  ],
  code: `<style>
  body { font-family: system-ui, sans-serif; margin: 0; padding: 12px; }
  .row {
    display: flex; gap: 10px; overflow-x: auto;
    scroll-snap-type: x mandatory; padding-bottom: 8px;
  }
  .row div {
    flex: 0 0 70%; height: 90px; border-radius: 10px; color: white;
    display: grid; place-items: center; font-weight: 600;
    scroll-snap-align: start; background: #2f6b4f;
  }
  .row div:nth-child(even) { background: #3b6fb6; }

  .list { height: 150px; overflow-y: auto; border: 1px solid #cccccc; margin-top: 12px; }
  .list h3 { position: sticky; top: 0; margin: 0; padding: 6px 10px; background: #fff3e6; }
  .list p { margin: 0; padding: 8px 10px; }
</style>

<div class="row"><div>One</div><div>Two</div><div>Three</div><div>Four</div></div>

<div class="list">
  <h3>Fruit</h3><p>Apple</p><p>Banana</p><p>Cherry</p>
  <h3>Vegetables</h3><p>Carrot</p><p>Leek</p><p>Onion</p>
</div>`,
  quiz: [
    ask("Which property goes on each item to choose its snap edge?", ["`scroll-snap-type`", "`scroll-snap-align`", "`scroll-behavior`"], 1, "`scroll-snap-type` goes on the box, and `scroll-snap-align` on the items."),
    ask("What does `position: sticky` need to work?", ["An edge such as `top`", "`z-index: 99`", "`display: flex`"], 0, "Without `top` (or another edge) there is nothing to stick to."),
    ask("What is `proximity` in `scroll-snap-type`?", ["Snaps only when you stop near a point", "Always snaps", "Turns snapping off"], 0, "It is gentler than `mandatory`."),
    ask("Why does a sticky header sometimes not stick?", ["A parent has `overflow: hidden`", "The header has a background", "The page is too short to print"], 0, "An `overflow` value on a parent can take away the scrolling it needs."),
  ],
};

export default lesson;
