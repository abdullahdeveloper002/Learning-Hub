import { ask } from "@/content/ask";

const lesson = {
  id: "cheat-sheet",
  title: "CSS cheat sheet",
  minutes: 8,
  body: [
    { definition: "One page with the CSS from this course, grouped by what you want to do, to keep open while you practise." },

    { heading: "Adding CSS" },
    {
      table: [
        ["Code", "What it does"],
        ["`<link rel=\"stylesheet\" href=\"style.css\">`", "Connects a CSS file. It goes in `<head>`"],
        ["`<style> p { color: green; } </style>`", "CSS for one page"],
        ["`<p style=\"color: green\">`", "CSS for one element only"],
        ["`/* note */`", "A comment. The browser ignores it"],
        ["`@import url(\"other.css\");`", "Loads another CSS file. It must come before your style rules"],
      ],
    },

    { heading: "Picking elements" },
    {
      table: [
        ["Code", "What it does"],
        ["`p`", "Picks every paragraph"],
        ["`.card`", "Picks elements with class `card`"],
        ["`#title`", "Picks the element with id `title`"],
        ["`*`", "Picks every element"],
        ["`h1, h2`", "Picks both. A comma joins selectors"],
        ["`p.note`", "Picks paragraphs that also have class `note`"],
        ["`div p`", "Picks paragraphs anywhere inside a `div`"],
        ["`div > p`", "Picks paragraphs that are direct children of a `div`"],
        ["`h2 + p`", "Picks the paragraph that comes right after an `h2`"],
        ["`h2 ~ p`", "Picks all later paragraphs next to an `h2`, in the same parent"],
        ["`[href^=\"https\"]`", "Picks elements whose `href` starts with `https`"],
        ["`input[type=\"email\"]`", "Picks only email fields"],
      ],
    },

    { heading: "States and parts" },
    {
      table: [
        ["Code", "What it does"],
        ["`a:hover`", "A link while the pointer is over it"],
        ["`:focus-visible`", "Focus that should be shown, such as from the keyboard"],
        ["`:first-child`, `:last-child`", "The first and the last child of a parent"],
        ["`:nth-child(odd)`", "The 1st, 3rd, 5th child and so on"],
        ["`:checked`, `:disabled`", "A ticked checkbox, a control that is switched off"],
        ["`:not(.done)`", "Elements that do not have the class `done`"],
        ["`:has(img)`", "An element with an image inside it"],
        ["`:is(h1, h2, h3)`", "A heading of any of these levels"],
        ["`::before`, `::after`", "A new piece at the start or the end, inside the element. It needs `content`"],
        ["`::placeholder`", "The hint text in an empty field"],
        ["`::marker`", "The bullet or number of a list item"],
        ["`&:hover { }`", "Nesting. Inside `.card { }` it means `.card:hover { }`"],
      ],
    },

    { heading: "Which rule wins" },
    "The first six rows go from weakest to strongest. When two rules are equally strong, the one written later wins.",
    {
      table: [
        ["Code", "What it does"],
        ["`:where(.note)`", "Adds nothing to the score"],
        ["`p`", "An element name scores (0, 0, 1)"],
        ["`.note`, `[type]`, `:hover`", "A class, an attribute or a pseudo-class scores (0, 1, 0)"],
        ["`#main`", "An id scores (1, 0, 0). It beats any number of classes"],
        ["`style=\"...\"`", "Beats any selector"],
        ["`!important`", "Beats normal declarations, including the `style` attribute. Avoid it"],
        ["`@layer base, components;`", "Sets the order of layers. A later layer beats an earlier one, whatever the score"],
      ],
    },

    { heading: "Colours and backgrounds" },
    {
      table: [
        ["Code", "What it does"],
        ["`color: navy`", "Text colour, by name"],
        ["`color: #2f6b4f`", "A hex code: two characters each for red, green and blue"],
        ["`color: rgb(194 65 12)`", "Red, green and blue from 0 to 255"],
        ["`color: rgb(0 0 0 / 0.5)`", "Black that is half see-through"],
        ["`color: hsl(25 10% 35%)`", "Hue, saturation and lightness"],
        ["`background-color: #f1f4f2`", "The colour behind the element"],
        ["`background-image: url(\"photo.jpg\")`", "A picture behind the content"],
        ["`background-size: cover`", "The picture fills the whole box. Parts may be cut off"],
        ["`background-repeat: no-repeat`", "The picture appears once"],
        ["`opacity: 0.5`", "Makes the whole element half see-through"],
      ],
    },

    { heading: "Text and fonts" },
    {
      table: [
        ["Code", "What it does"],
        ["`font-family: Georgia, serif`", "Which font. The browser uses the first one it has"],
        ["`font-size: 1.25rem`", "The size of the text"],
        ["`font-weight: 700`", "Thickness. `400` is normal and `700` is bold"],
        ["`font-style: italic`", "Slanted letters"],
        ["`line-height: 1.5`", "The height of each line, as a multiple of the font size"],
        ["`text-align: center`", "Lines up the text in the middle"],
        ["`text-decoration: none`", "Removes the line under a link"],
        ["`text-transform: uppercase`", "Shows capital letters without changing the HTML"],
        ["`letter-spacing: 0.05em`", "Extra space between letters"],
      ],
    },

    { heading: "The box" },
    {
      table: [
        ["Code", "What it does"],
        ["`width: 300px`", "The width of the content"],
        ["`max-width: 600px`", "The box may be narrower than this, never wider"],
        ["`padding: 16px`", "Space inside the border"],
        ["`border: 1px solid gray`", "A line around the box: width, style and colour"],
        ["`margin: 10px 20px`", "Space outside the border: top and bottom 10px, left and right 20px"],
        ["`margin: 0 auto`", "Centres a block that has a width"],
        ["`box-sizing: border-box`", "The width you set now includes padding and border"],
        ["`border-radius: 8px`", "Rounds the corners"],
        ["`box-shadow: 0 4px 12px gray`", "A shadow: sideways, down, blur and colour"],
        ["`outline: 2px solid navy`", "A line outside the border that takes no space"],
        ["`overflow: auto`", "Adds a scrollbar only when the content does not fit"],
        ["`aspect-ratio: 16 / 9`", "Keeps a shape, such as a video frame"],
      ],
    },

    { heading: "Units and values" },
    {
      table: [
        ["Code", "What it does"],
        ["`px`", "A fixed CSS pixel. Good for borders and shadows"],
        ["`rem`", "The font size of the `html` element. Good for text and spacing"],
        ["`em`", "The font size of the element itself"],
        ["`%`", "Usually a share of the parent's size"],
        ["`vw`, `vh`", "1% of the width and of the height of the window"],
        ["`fr`", "A share of the free space, in Grid only"],
        ["`calc(100% - 40px)`", "A sum that can mix units. Keep the spaces around `-`"],
        ["`clamp(1rem, 4vw, 2rem)`", "Uses the middle value, but never less than the first or more than the last"],
        ["`--space: 12px`", "Sets a variable"],
        ["`var(--space)`", "Uses its value"],
        ["`var(--space, 8px)`", "Uses 8px if `--space` is not set"],
      ],
    },

    { heading: "Showing, hiding and floating" },
    {
      table: [
        ["Code", "What it does"],
        ["`display: block`", "Starts on a new line and fills the width"],
        ["`display: inline`", "Stays in the line of text. `width` and `height` are ignored"],
        ["`display: inline-block`", "Stays in the line, but accepts width and height"],
        ["`display: none`", "Removes the element from the page. No space is kept"],
        ["`visibility: hidden`", "Makes it invisible, but its space is kept"],
        ["`float: left`", "Moves the element to the left. Text flows on its right"],
        ["`clear: both`", "Starts below floats on both sides"],
      ],
    },

    { heading: "Position" },
    {
      table: [
        ["Code", "What it does"],
        ["`position: relative`", "Moved from its normal spot. Its space is kept"],
        ["`position: absolute`", "Placed against the nearest positioned ancestor. No space is kept"],
        ["`position: fixed`", "Placed against the window. It stays while the page scrolls"],
        ["`position: sticky; top: 0`", "Scrolls with the page, then sticks at the top"],
        ["`top: 8px; right: 8px`", "The distance from those edges"],
        ["`inset: 0`", "Top, right, bottom and left are all `0`"],
        ["`z-index: 10`", "Which box is on top. A higher number is nearer to you"],
      ],
    },

    { heading: "Flexbox" },
    "The first six rows go on the parent. The last three go on an item.",
    {
      table: [
        ["Code", "What it does"],
        ["`display: flex`", "Lays out the children in a row"],
        ["`flex-direction: column`", "Lays them out in a column"],
        ["`justify-content: space-between`", "Shares the free space along the main axis"],
        ["`align-items: center`", "Lines the items up on the cross axis"],
        ["`flex-wrap: wrap`", "Items that do not fit move to a new line"],
        ["`gap: 12px`", "Space between the items"],
        ["`flex: 1`", "The item takes a share of the free space"],
        ["`flex: 0 0 200px`", "The item starts at 200px and does not grow or shrink"],
        ["`align-self: flex-end`", "A different cross-axis position for one item"],
      ],
    },

    { heading: "Grid" },
    "The first five rows go on the parent. The last three go on an item.",
    {
      table: [
        ["Code", "What it does"],
        ["`display: grid`", "Places the children in rows and columns"],
        ["`grid-template-columns: 200px 1fr`", "A 200px column and one that takes the rest"],
        ["`grid-template-columns: repeat(3, 1fr)`", "Three equal columns"],
        ["`repeat(auto-fit, minmax(150px, 1fr))`", "A value for `grid-template-columns`: as many columns of at least 150px as the width allows"],
        ["`gap: 16px`", "Space between rows and columns"],
        ["`grid-column: 1 / 3`", "From line 1 to line 3, so two columns wide"],
        ["`grid-column: span 2`", "Two columns wide, from where the item is"],
        ["`grid-area: header`", "Puts the item in the part named `header` in `grid-template-areas`"],
      ],
    },

    { heading: "Every screen size" },
    {
      table: [
        ["Code", "What it does"],
        ["`<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">`", "A line of HTML. Phones then use their real screen width"],
        ["`@media (min-width: 600px) { }`", "Rules for windows 600px wide or wider"],
        ["`@media (max-width: 599px) { }`", "Rules for windows 599px wide or narrower"],
        ["`@media (prefers-color-scheme: dark) { }`", "Rules for when the user chose a dark theme"],
        ["`@media (prefers-reduced-motion: reduce) { }`", "Rules for when the user asked for less movement"],
        ["`img { max-width: 100%; height: auto; }`", "A picture is never wider than its parent and keeps its shape"],
        ["`container-type: inline-size`", "On a parent: lets `@container` watch its width"],
        ["`@container (min-width: 400px) { }`", "Rules for when the container is at least 400px wide"],
      ],
    },

    { heading: "Motion" },
    {
      table: [
        ["Code", "What it does"],
        ["`transition: background-color 0.3s ease`", "Changes that property smoothly: what, how long and the speed curve"],
        ["`transform: translate(20px, 10px)`", "Moves the box right and down. The neighbours do not move"],
        ["`transform: rotate(45deg)`", "Turns the box clockwise"],
        ["`transform: scale(1.1)`", "Makes the box 10% bigger"],
        ["`@keyframes fade { from { opacity: 0; } to { opacity: 1; } }`", "Describes the steps of an animation named `fade`"],
        ["`animation: fade 1s`", "Runs those steps once, over one second"],
        ["`animation: spin 2s linear infinite`", "Runs the steps named `spin` for ever, at a steady speed"],
      ],
    },
    { note: "When a style does not show, the cause is usually one of three things: a spelling mistake, a missing semicolon, or a stronger rule that sets the same property." },
  ],
  code: `<style>
  /* Try: change --brand to another colour.
     Then change 480px and make the preview wider and narrower. */
  :root { --brand: #2f6b4f; --space: 12px; }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: system-ui, sans-serif; line-height: 1.5; }

  header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: var(--space);
    background: var(--brand);
    color: white;
  }

  .cards { display: grid; gap: var(--space); padding: var(--space); }
  .card {
    padding: var(--space);
    border: 1px solid #ccd5cf;
    border-radius: 8px;
    transition: transform 0.2s ease;
  }
  .card:hover { transform: translateY(-4px); }

  @media (min-width: 480px) {
    .cards { grid-template-columns: repeat(3, 1fr); }
  }
</style>

<header>
  <strong>Study plan</strong>
  <span>Week 3</span>
</header>

<div class="cards">
  <div class="card">HTML</div>
  <div class="card">CSS</div>
  <div class="card">JavaScript</div>
</div>`,
  quiz: [
    ask("Which selector picks only paragraphs that are direct children of a `div`?", ["`div p`", "`div > p`", "`div + p`"], 1, "`>` means a direct child. A space means anywhere inside."),
    ask("Which declaration makes `width` include padding and border?", ["`box-sizing: border-box`", "`display: inline-block`", "`overflow: auto`"], 0, "With `border-box`, the width you set is the width you see."),
    ask("Which line makes three equal columns in Grid?", ["`flex-wrap: wrap`", "`grid-column: span 3`", "`grid-template-columns: repeat(3, 1fr)`"], 2, "`repeat(3, 1fr)` writes `1fr` three times."),
  ],
};

export default lesson;
