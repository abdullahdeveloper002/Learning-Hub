import { ask } from "@/content/ask";

const lesson = {
  id: "transforms",
  title: "Transforms",
  minutes: 9,
  body: [
    { definition: "The `transform` property moves, turns, resizes or slants an element's box visually." },
    "`transform` moves, turns or resizes a box without moving its neighbours. The space the box had in the layout stays the same.",

    "Turn the card with the sliders. CSS does the same with `rotateX`, `rotateY` and `rotateZ`. The thin lines are the three axes. Notice that y points down in CSS.",
    { scene: "transform-3d" },
    "A cube makes the idea of `perspective` clear. Make the perspective small and the near face looks huge and the far face tiny. Make it large and the cube looks flat, like a drawing.",
    { scene: "cube" },


    { heading: "Syntax" },
    { syntax: "selector {\n  transform: function(value) function(value);\n  transform-origin: x y;\n}" },
    { table: [
        ["Part", "What it means"],
        ["`function(value)`", "One change, such as `rotate(10deg)`. Separate several with spaces"],
        ["`transform-origin`", "The point the box turns or grows around. The default is the centre"],
    ] },

    { heading: "When to use transforms" },
    { list: [
        "To lift or enlarge a card on hover.",
        "To turn an arrow icon when a menu opens.",
        "To centre or nudge a positioned element.",
        "To animate movement, because transforms are smooth and do not shift the layout.",
    ] },

    { heading: "Examples" },
    "The picture grows by 5% on hover. The transition makes it smooth.",
    { code: ".photo { transition: transform 0.2s; }\n.photo:hover { transform: scale(1.05); }" },
    "The arrow points right, and turns to point down when its parent has the class `open`.",
    { code: ".arrow { display: inline-block; }\n.open .arrow { transform: rotate(90deg); }" },
    "This centres a box in its parent. `translate` uses percentages of the box's own size. The parent needs `position: relative`.",
    { code: ".popup {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -50%);\n}" },

    { heading: "Transform functions" },
    { table: [
        ["Function", "What it does"],
        ["`translate(x, y)`", "Moves right by `x` and down by `y`"],
        ["`translateX()` / `translateY()`", "Moves in one direction"],
        ["`rotate(45deg)`", "Turns clockwise. A negative angle turns the other way"],
        ["`scale(2)`", "Twice the size. Below 1 it shrinks"],
        ["`scaleX(-1)`", "Mirrors the element left to right"],
        ["`skew(x, y)`", "Slants the box"],
        ["`rotateY(180deg)`", "Turns it around in 3D"],
    ] },
    "Modern browsers also have separate `translate`, `rotate` and `scale` properties, for example `scale: 1.1;`.",

    "Move, turn, grow and tilt the box with the sliders. The origin is the point it turns around.",
    {
      live: {
        label: "A box moved, turned, scaled and skewed",
        parent: "display:flex; justify-content:center; align-items:center; height:170px; background:var(--surface); border-radius:6px; padding:6px",
        items: [
          [
            "box",
            "width:90px; height:56px; transform-origin:{origin}; transform:translate({tx}px, {ty}px) rotate({rot}deg) scale({sc}) skew({sk}deg)",
          ],
        ],
        controls: [
          { key: "tx", label: "translate x", min: -60, max: 60, step: 5, value: 0, unit: "px" },
          { key: "ty", label: "translate y", min: -30, max: 30, step: 5, value: 0, unit: "px" },
          { key: "rot", label: "rotate", min: -180, max: 180, step: 5, value: 0, unit: "deg" },
          { key: "sc", label: "scale", min: 0.5, max: 1.5, step: 0.1, value: 1, unit: "" },
          { key: "sk", label: "skew", min: -45, max: 45, step: 5, value: 0, unit: "deg" },
          { key: "origin", label: "transform-origin", options: ["center", "top left", "bottom right"] },
        ],
        code: ".box {\n  transform-origin: {origin};\n  transform: translate({tx}px, {ty}px) rotate({rot}deg)\n             scale({sc}) skew({sk}deg);\n}",
      },
    },

    { heading: "2D and 3D" },
    "2D transforms work on the x axis (across) and the y axis (down). 3D transforms also use the z axis, which points towards you.",
    { table: [
        ["2D function", "Example"],
        ["`translate()`", "`translate(20px, 10px)`"],
        ["`rotate()`", "`rotate(45deg)`"],
        ["`scale()`", "`scale(1.5)`"],
        ["`scaleX()`, `scaleY()`", "`scaleY(2)` makes the box twice as tall"],
        ["`skew()`", "`skew(10deg, 5deg)`"],
        ["`matrix()`", "`matrix(1, 0, 0, 1, 20, 10)` writes any 2D transform as six numbers. This one only moves the box"],
    ] },
    { table: [
        ["3D function", "What it does"],
        ["`rotateX()`", "Tips the top or bottom away from you"],
        ["`rotateY()`", "Turns the left or right side away, like a door"],
        ["`rotateZ()`", "Turns flat on the screen, like `rotate()`"],
    ] },
    "Add `perspective()` first to make a 3D turn look deep.",
    { code: ".card:hover {\n  transform: perspective(500px) rotateY(30deg);\n}" },
    { bars: [["scale(0.5)", 50], ["scale(1)", 100], ["scale(2)", 200]], unit: "px", caption: "How wide a 100px box looks after each scale." },

    { heading: "Changing the origin" },
    "`transform-origin` moves the point that a box turns or grows around. It does not move the box by itself. In 3D it can also take a z value.",
    { code: ".door {\n  transform-origin: left center;\n  transform: rotate(20deg);\n}" },
    { heading: "Common mistakes" },
    { list: [
        "Writing two `transform` lines in one rule. The second replaces the first.",
        "Changing the order by accident. Moving then turning can give a different result from turning then moving.",
        "Using `transform` on an inline element such as `span`. Make it `inline-block` first.",
        "Forgetting that neighbours do not move, so a larger box may cover them.",
    ] },
    { heading: "Practice" },
    { list: [
        "Rotate, scale, skew and move four boxes, one change each.",
        "Turn a box by 20 degrees with `transform-origin: center`, then with `top left`, and compare.",
    ] },
    { note: "To keep a transform on hover and add another, write both: `transform: rotate(-8deg) scale(1.1);`." },
  ],
  code: `<style>
  div { display: inline-block; margin: 24px; padding: 16px; background: #e8f1ec; }
  .a { transform: rotate(-8deg); }
  .b { transform: scale(1.25); }
  .c { transform: translateY(16px); }
</style>

<div class="a">rotate</div>
<div class="b">scale</div>
<div class="c">translate</div>`,
  quiz: [
    ask("Which makes a box bigger?", ["`scale`", "`rotate`"], 0, "`scale(1.2)` is 20% bigger."),
    ask("Do transforms push other elements away?", ["No", "Yes"], 0, "The space in the layout stays the same."),
    ask("What does `translateY(16px)` do?", ["Moves the box down", "Moves the box right", "Turns the box"], 0, "`Y` is the vertical direction, and positive values go down."),
    ask("Around which point does a box turn by default?", ["The top left corner", "The bottom edge", "Its centre"], 2, "Change it with `transform-origin`."),
  ],
};

export default lesson;
