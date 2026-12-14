import { ask } from "@/content/ask";

const lesson = {
  id: "transitions",
  title: "Transitions",
  minutes: 9,
  body: [
    { definition: "A CSS transition makes a property change smoothly over a period of time instead of at once." },
    "A transition needs a change to happen, for example when the mouse moves over an element or a script adds a class. It then draws the steps in between for you.",
    "`transition: background-color 0.3s ease;` names the property, how long, and the speed curve.",

    { heading: "Syntax" },
    { syntax: "selector {\n  transition: property duration timing-function delay;\n}" },
    { table: [
        ["Part", "What it means"],
        ["`property`", "Which property to animate, such as `background-color`"],
        ["`duration`", "How long it takes, such as `0.3s` or `300ms`"],
        ["`timing-function`", "How the speed changes. Optional, the default is `ease`"],
        ["`delay`", "How long to wait before starting. Optional"],
    ] },

    "The shorthand takes up to four parts. When there are two time values, the first is the duration and the second is the delay.",
    { code: ".box {\n  transition: width 3s ease-in 2s;\n}" },
    { cells: ["width", "3s", "ease-in", "2s"], under: ["property", "duration", "timing", "delay"], caption: "Wait 2 seconds, then change the width over 3 seconds, starting slowly." },
    "Separate several properties with commas. Each one has its own times, and the delay can be left out.",
    { code: ".panel {\n  transition: opacity 1s ease-out 1s, transform 2s ease-in;\n}" },
    { heading: "When to use transitions" },
    { list: [
        "To soften colour changes on buttons and links.",
        "To lift or grow a card when the mouse is over it.",
        "To fade something in or out.",
        "To slide a menu or panel when a class is added.",
    ] },

    { heading: "Examples" },
    "The button colour changes gently, both when the mouse arrives and when it leaves.",
    { code: "button {\n  background: #2f6b4f;\n  transition: background-color 0.3s;\n}\nbutton:hover {\n  background: #24553e;\n}" },
    "Separate several transitions with commas. The card moves up and its shadow grows.",
    { code: ".card {\n  transition: transform 0.2s ease-out, box-shadow 0.2s ease-out;\n}\n.card:hover {\n  transform: translateY(-4px);\n  box-shadow: 0 8px 20px rgb(0 0 0 / 0.15);\n}" },
    "The tooltip fades in after a short delay. The second time value is the delay.",
    { code: ".tip { opacity: 0; transition: opacity 0.2s linear 0.4s; }\n.help:hover .tip { opacity: 1; }" },

    "Change the width below. The box does not jump: it slides to the new size over the time you choose, in the way you choose.",
    {
      live: {
        label: "A box that slides to a new width",
        parent: "background:var(--surface); border-radius:6px; padding:6px",
        items: [["box", "width:{w}px; height:50px; transition:width {dur}ms {ease}"]],
        controls: [
          { key: "w", label: "width (px)", options: ["80", "240", "160"] },
          { key: "dur", label: "duration", min: 100, max: 2000, step: 100, value: 600, unit: "ms" },
          {
            key: "ease",
            label: "timing function",
            options: ["ease", "linear", "ease-in", "ease-out", "ease-in-out"],
          },
        ],
        code: ".box {\n  width: {w}px;\n  transition: width {dur}ms {ease};\n}",
      },
    },

    { heading: "Properties and values" },
    { table: [
        ["Property", "Values", "What it does"],
        ["`transition-property`", "A property name, `all`", "What to animate"],
        ["`transition-duration`", "`0.3s`, `300ms`", "Length of the change. The default is `0s`"],
        ["`transition-timing-function`", "`ease`, `linear`, `ease-in`, `ease-out`, `ease-in-out`, `cubic-bezier()`", "The speed curve"],
        ["`transition-delay`", "`0.2s`", "Wait before starting"],
        ["`transition`", "All of the above", "Shorthand"],
    ] },
    "`ease-in` starts slowly, `ease-out` ends slowly, and `linear` keeps the same speed.",

    { chart: { x: ["0%", "25%", "50%", "75%", "100%"], series: [["linear", [0, 25, 50, 75, 100]], ["ease-in", [0, 9, 32, 62, 100]], ["ease-out", [0, 38, 68, 91, 100]], ["ease-in-out", [0, 13, 50, 87, 100]]], xLabel: "Time passed", yLabel: "Percent of the change done" }, caption: "How far each timing function has moved at each moment." },
    { heading: "Common mistakes" },
    { list: [
        "Writing the transition only in the `:hover` rule. The change back then happens at once.",
        "Leaving out the unit. Write `0.3s`, not `0.3`.",
        "Expecting a change to or from `height: auto` to be smooth. In many browsers it jumps.",
        "Expecting `display` or `font-family` to fade. They have no steps in between.",
    ] },
    { heading: "Practice" },
    { list: [
        "Make a thin progress bar that grows from 0% to 100% width with a transition when you hover its track.",
        "Change two properties at once, giving one of them a delay.",
        "Try each timing function on the same box and watch the difference.",
    ] },
    { note: "Short transitions, around 0.2s to 0.4s, feel quick. `transform` and `opacity` are the smoothest to animate." },
  ],
  code: `<style>
  .box {
    width: 120px; padding: 20px; background: #2f6b4f; color: white;
    transition: width 0.4s ease, background-color 0.4s ease;
  }
  .box:hover { width: 220px; background: #24553e; }
</style>

<div class="box">Hover me</div>`,
  quiz: [
    ask("What does a transition need to run?", ["A change in a value", "A video"], 0, "For example on hover."),
    ask("In `width 0.4s`, what is `0.4s`?", ["The delay before the page loads", "How long the change takes"], 1, "It is the duration."),
    ask("Where should `transition` usually go?", ["Only in the `:hover` rule", "In the normal rule of the element", "Inside `@media`"], 1, "Then it works both on the way in and on the way out."),
    ask("In `opacity 0.2s linear 0.4s`, what is `0.4s`?", ["The duration", "The number of repeats", "The delay"], 2, "The first time is the duration and the second is the delay."),
  ],
};

export default lesson;
