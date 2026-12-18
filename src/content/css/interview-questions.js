import { ask } from "@/content/ask";

const lesson = {
  id: "interview-questions",
  title: "CSS interview questions",
  minutes: 10,
  body: [
    "These are questions that junior web developers are often asked about CSS. Read a question, cover the answer and say your own answer out loud. Then compare. Saying it out loud is the practice, because that is what you do in an interview.",

    { heading: "Basics" },
    {
      qa: [
        ["What is CSS, and what does cascading mean?", "CSS (Cascading Style Sheets) is the language that describes how a web page looks. Cascading is the way the browser picks one winner when several rules set the same property on an element."],
        ["What are the three ways to add CSS to a page?", "An external `.css` file joined with `<link>`, a `<style>` block in the page, and the `style` attribute on one element. An external file is best for real websites, because many pages can share it."],
        ["What is the difference between a class selector and an id selector?", "A class selector starts with a dot and can match many elements. An id selector starts with `#` and matches one element. Style with classes, because an id is much stronger and hard to override."],
        ["What is the difference between `div p` and `div > p`?", "`div p` matches paragraphs anywhere inside a `div`, however deep. `div > p` matches only paragraphs that are direct children of a `div`."],
        ["What is inheritance?", "Some properties, such as `color` and `font-family`, pass down from an element to the elements inside it. Others, such as `margin`, `padding` and `border`, do not."],
      ],
    },

    { heading: "The box model" },
    {
      qa: [
        ["Explain the box model.", "CSS treats every element as a rectangle made of four layers. From the inside out they are content, padding, border and margin."],
        ["What is the difference between `margin` and `padding`?", "`padding` is space inside the border, between the content and the border, and the background shows there. `margin` is space outside the border, between this box and other boxes."],
        ["What does `box-sizing: border-box` do?", "By default, `width` measures only the content, so padding and border are added around it. With `border-box`, the width you set includes padding and border. A box with `width: 200px` is then exactly 200px wide on screen."],
        ["What is margin collapsing?", "When one block is above another, their top and bottom margins join into one. The gap is the larger margin, not the sum. It does not happen between Flexbox or Grid items."],
        ["What is the difference between `block`, `inline` and `inline-block`?", "A `block` element starts on a new line and fills the width. An `inline` element stays in the line and ignores `width` and `height`. An `inline-block` element stays in the line, but accepts width, height, margin and padding on every side."],
        ["What is the difference between `display: none` and `visibility: hidden`?", "`display: none` takes the element out of the layout, so the others close the gap. `visibility: hidden` only makes it invisible, and its place stays empty."],
      ],
    },

    { heading: "Specificity and the cascade" },
    {
      qa: [
        ["What is specificity?", "It is the score the browser gives a selector, to decide which rule wins when two rules set the same property. Ids count first, then classes, attributes and pseudo-classes, then element names. One id beats any number of classes."],
        ["Two rules have the same specificity. Which one wins?", "The one written later in the CSS."],
        ["What does `!important` do, and why avoid it?", "It makes a declaration beat normal declarations, even the `style` attribute. Avoid it, because the next clash then needs another `!important` and bugs become hard to find. A slightly stronger selector is usually the better fix."],
        ["In the code below, which colour is the paragraph, and why?", "Green. Both rules match, but `.note` is a class and `p` is an element name, and a class is stronger. The order of the two rules does not matter here."],
      ],
    },
    { code: ".note { color: green; }\np { color: gray; }\n\n<p class=\"note\">Which colour am I?</p>" },

    { heading: "Layout" },
    {
      qa: [
        ["When do you use Flexbox, and when Grid?", "Flexbox places items in one direction, a row or a column, such as a navigation bar. Grid places items in rows and columns together, such as a gallery or a whole page layout. Many pages use both."],
        ["In Flexbox, what is the difference between `justify-content` and `align-items`?", "`justify-content` places items along the main axis, which is the direction the items go in. `align-items` places them on the cross axis. In a row, that means across for the first and up and down for the second."],
        ["Explain the values of `position`.", "The default is `static`. `relative` moves a box from its normal place and keeps its space. `absolute` places it against the nearest positioned ancestor, `fixed` against the window, and `sticky` scrolls with the page and then stays at an edge."],
        ["Why does `z-index` sometimes do nothing?", "It works only on positioned elements and on Flexbox and Grid items. On a normal `static` element it has no effect, so add `position: relative`."],
        ["How do you centre a box in the middle of its parent?", "Make the parent a flex container, then set `justify-content: center` and `align-items: center`. The parent needs some height, or there is no room to centre up and down."],
      ],
    },
    { code: ".parent {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  min-height: 200px;\n}" },

    { heading: "Units and responsive design" },
    {
      qa: [
        ["What is the difference between `px`, `em` and `rem`?", "`px` is a fixed CSS pixel. `rem` follows the font size of the `html` element, so it means the same everywhere on the page. `em` follows the font size of the element itself, so it changes from place to place."],
        ["What is the difference between `%` and `vw`?", "`%` usually follows the size of the parent. `vw` is 1% of the width of the window, whatever the parent is."],
        ["How do you stop a picture from being wider than its parent?", "Give it `max-width: 100%` and `height: auto`. The picture then shrinks with its parent and keeps its shape."],
        ["What is a media query, and what does mobile first mean?", "A media query applies rules only while a condition is true, such as a window at least 600px wide. Mobile first means you write the phone layout as the normal rules, then add rules for wider screens with `min-width`."],
      ],
    },
    { code: ".products { display: grid; gap: 16px; }\n\n@media (min-width: 600px) {\n  .products { grid-template-columns: repeat(2, 1fr); }\n}" },

    { heading: "More styling" },
    {
      qa: [
        ["What is the difference between a pseudo-class and a pseudo-element?", "A pseudo-class picks an element in a certain state or position and has one colon, such as `:hover` or `:first-child`. A pseudo-element styles one part of an element, or adds an extra piece, and has two colons, such as `::before`."],
        ["What are CSS variables?", "They are named values that you set once and reuse, also called custom properties. Set one with `--brand: navy;` and read it with `var(--brand)`. Change it in one place and everything that uses it follows."],
        ["How would you add a dark theme to a page?", "Keep the colours in variables on `:root`. Inside `@media (prefers-color-scheme: dark)`, change only the variables. The other rules stay the same."],
        ["What is the difference between a transition and an animation?", "A transition needs a change, such as a hover, and goes smoothly from one state to another. An animation is described with `@keyframes`, can have many steps, and can start and repeat by itself."],
      ],
    },

    { heading: "Tips for the interview" },
    {
      list: [
        "Draw the box model or the two Flexbox axes on paper while you explain them. A drawing shows that you understand.",
        "When you are asked why a style does not show, say how you would look for the cause: right-click the element, choose Inspect, and see which rule wins.",
        "Give the reason with the answer. For example: Flexbox here, because the items go in one direction.",
        "If you do not know an answer, say so, and say how you would find out. An honest answer is better than a guess.",
        "Practise the classic tasks until you can write them from memory: centre a box, build a navigation bar, and make a grid of cards that works on a phone.",
      ],
    },
  ],
  code: `<style>
  /* Task: put the card in the middle of the page, across and down.
     It is solved here with Flexbox on the parent.
     Try: take out the three flex lines of .page and write
     display: grid; place-items: center; in their place. */
  * { box-sizing: border-box; }
  body { margin: 0; font-family: system-ui, sans-serif; }

  .page {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 240px;
    background: #f1f4f2;
    color: #1f2a24;
  }

  .card {
    width: 220px;
    padding: 20px;
    border-radius: 10px;
    background: white;
    box-shadow: 0 4px 12px rgb(0 0 0 / 0.15);
    text-align: center;
  }
</style>

<div class="page">
  <div class="card">
    <strong>Ayesha Malik</strong>
    <p>Junior web developer</p>
  </div>
</div>`,
  quiz: [
    ask("A box has `box-sizing: border-box`, `width: 200px` and `padding: 20px`. How wide is it on screen?", ["240px", "160px", "200px"], 2, "With `border-box`, the width you set already includes the padding."),
    ask("Which answer about Flexbox and Grid is right?", ["Flexbox works in one direction, Grid in rows and columns together", "Grid is the old way and Flexbox replaced it", "Flexbox is only for text"], 0, "Pick by the shape of the layout. Many pages use both."),
    ask("Which has two colons?", ["A pseudo-class, such as `:hover`", "A pseudo-element, such as `::before`", "A class selector, such as `.card`"], 1, "One colon marks a state or position. Two colons mark a part of an element."),
  ],
};

export default lesson;
