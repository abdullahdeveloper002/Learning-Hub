import { ask } from "@/content/ask";

const lesson = {
  id: "box-model",
  title: "The box model",
  minutes: 11,
  body: [
    { definition: "The box model is the way CSS treats every element as a rectangle made of content, padding, border and margin." },
    "Every element is a box made of four layers, from the inside out: content, `padding`, `border` and `margin`.",
    "`padding` is space inside the border. `margin` is space outside it. With `box-sizing: border-box`, the width you set includes padding and border, which is almost always what you want.",
    { layers: ["margin", "border", "padding", "content"], caption: "The four layers of every box, from the outside to the middle." },

    "Drag the picture to turn it, and move the sliders to change the padding, the border and the margin. The code under it changes with you.",
    { scene: "box-model" },

    { heading: "Syntax" },
    { syntax: "selector {\n  width: length;\n  padding: top right bottom left;\n  border: width style colour;\n  margin: top right bottom left;\n}" },
    { table: [
        ["Layer", "What it is", "Shows the background"],
        ["Content", "The text or image itself", "Yes"],
        ["`padding`", "Space between the content and the border", "Yes"],
        ["`border`", "A line around the padding", "Behind the line"],
        ["`margin`", "Space between this box and others", "No"],
    ] },

    { heading: "Width, height and total size" },
    "`width` and `height` set the size of a box. By default they measure only the content, so padding and border are added around it.",
    { code: "#box {\n  width: 70px;\n  height: 70px;\n}" },
    "The space a box takes from top to bottom is: height + top and bottom padding + top and bottom border + top and bottom margin. The width works the same way with left and right.",
    "For example, a `height` of 70px with 10px of padding, a 2px border and a 5px margin takes 70 + 20 + 4 + 10 = 104px.",
    { heading: "Writing padding and margin" },
    "You can give one to four values. With four values they go clockwise: top, right, bottom, left.",
    { table: [
        ["Written", "What it means"],
        ["`margin: 10px;`", "All four sides"],
        ["`margin: 10px 20px;`", "Top and bottom 10px, left and right 20px"],
        ["`margin: 10px 20px 30px;`", "Top 10px, left and right 20px, bottom 30px"],
        ["`margin: 10px 20px 30px 40px;`", "Top, right, bottom, left"],
        ["`margin-top: 10px;`", "One side only. The same works for `padding`"],
    ] },

    "Each side also has its own property. The same names work for `padding`.",
    { code: ".box {\n  margin-top: 70px;\n  margin-right: 9px;\n  margin-bottom: 3px;\n  margin-left: 8px;\n}" },
    "One value sets all four sides, so `margin: 3px; padding: 4px;` gives 3px of space outside and 4px inside on every side.",
    { heading: "When to use padding or margin" },
    { list: [
        "Use `padding` to give content room inside its own box, for example in a button or card.",
        "Use `margin` to push a box away from other boxes.",
        "Use `margin: 0 auto` to centre a block that has a width.",
    ] },

    { heading: "Examples" },
    "By default (`content-box`), the width is only the content. This box takes 250px on screen: 200 plus 20 of padding on each side plus 5 of border on each side.",
    { code: ".box {\n  width: 200px;\n  padding: 20px;\n  border: 5px solid gray;\n}" },
    "With `border-box`, the same box is exactly 200px wide, and the content area gets smaller instead.",
    { code: ".box {\n  box-sizing: border-box;\n  width: 200px;\n  padding: 20px;\n  border: 5px solid gray;\n}" },
    "Automatic left and right margins share the free space, so this column sits in the middle of the page.",
    { code: ".column {\n  max-width: 600px;\n  margin: 0 auto;\n}" },

    { bars: [["content-box: on screen", 250], ["border-box: on screen", 200], ["border-box: content area", 150]], unit: "px", caption: "The widths of the .box above: width 200px, padding 20px, border 5px." },
    { heading: "When margins join" },
    "When one block is above another, their top and bottom margins join into one. The gap is the larger margin, not the sum. This is called margin collapsing.",
    "In the playground each box has a 30px margin, but the space between the two boxes is 30px, not 60px. Margins do not collapse between Flexbox or Grid items.",
    "With unequal margins the bigger one wins. Here the top box has a bottom margin of 3px and the box under it has a top margin of 7px.",
    { bars: [["Top box margin", 3], ["Bottom box margin", 7], ["Gap you see", 7]], unit: "px", caption: "The two margins overlap, so the gap is 7px, not 10px." },

    { heading: "Common mistakes" },
    { list: [
        "Forgetting `box-sizing: border-box`, then finding that a box is wider than expected.",
        "Expecting two vertical margins to add up.",
        "Giving `padding` a negative value. Only `margin` can be negative.",
        "Setting `width` or a top margin on an inline element such as `span`. They have no effect.",
    ] },
    { heading: "Practice" },
    { list: [
        "Build a simple page layout with a header box, a content box and a footer box.",
        "Give the three boxes borders and margins.",
        "Do the margins of the content box and the footer join into one? Measure the gap.",
        "Add `box-sizing: border-box` to a content box that has a width and padding. What changes?",
    ] },
    { note: "Many sites start with `* { box-sizing: border-box; }`, so that all boxes are measured the same way." },
  ],
  code: `<style>
  * { box-sizing: border-box; }
  .box {
    width: 220px;
    padding: 20px;
    border: 4px solid darkorange;
    margin: 30px;
    background: #fff3e6;
    border-radius: 10px;
  }
</style>

<div class="box">I am a box.</div>
<div class="box">So am I.</div>`,
  quiz: [
    ask("Which is space inside the border?", ["`margin`", "`padding`", "`outline`"], 1, "Padding is inside, `margin` is outside."),
    ask("What does `border-box` do?", ["Width includes padding and border", "Adds a border", "Removes margin"], 0, "The box stays the width you asked for."),
    ask("In `margin: 5px 10px`, what is the left margin?", ["`5px`", "`0`", "`10px`"], 2, "With two values, the second one is for left and right."),
    ask("A box has `width: 100px` and `padding: 10px`, with the default box sizing and no border. How wide is it on screen?", ["`120px`", "`100px`", "`110px`"], 0, "Padding is added on both the left and the right."),
  ],
};

export default lesson;
