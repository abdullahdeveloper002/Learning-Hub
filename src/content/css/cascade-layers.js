import { ask } from "@/content/ask";

const lesson = {
  id: "cascade-layers",
  title: "Cascade layers",
  minutes: 8,
  body: [
    { definition: "A cascade layer, made with `@layer`, is a named group of rules. A rule in a later layer beats a rule in an earlier layer, whatever their specificity." },
    "You already know that when two rules style the same thing, the cascade picks a winner, and a more specific selector usually wins. That is why big sites end up with long selectors and `!important`. Layers give you a calmer way: you decide the order of groups, and that order comes first.",
    {
      flow: [["reset", "weakest"], ["base", "plain tags"], ["components", "cards, buttons"], ["utilities", "strongest"]],
      via: ["then", "then", "then"],
      caption: "Layers are listed from weakest to strongest. A later layer wins over an earlier one.",
    },

    { heading: "Syntax" },
    { syntax: "@layer first, second, third;\n\n@layer second {\n  selector {\n    property: value;\n  }\n}" },
    { table: [
        ["Part", "What it means"],
        ["`@layer a, b, c;`", "Sets the order of the layers. The last one is the strongest"],
        ["`@layer name { }`", "Puts the rules inside that layer"],
        ["`@layer { }`", "An unnamed layer. It cannot be reached again"],
        ["Rules with no layer", "Beat every layer, in normal rules"],
    ] },

    { heading: "How the cascade decides" },
    "The browser asks a few questions in order, and stops at the first one that gives a winner:",
    { list: [
        "Where does the rule come from, and is it `!important`?",
        "Which layer is it in? A later layer wins. Rules with no layer beat all layers.",
        "How specific is the selector?",
        "Which rule is written last?",
    ] },
    "So specificity only matters between rules in the same layer. A simple `p` rule in a later layer beats an `#id` rule in an earlier one.",
    {
      compare: [
        { title: "Without layers", tone: "bad", lines: ["A library rule `.nav ul li a` is very specific.", "To change it you write an even longer selector, or use `!important`."] },
        { title: "With layers", tone: "good", lines: ["Put the library in an early layer.", "Your own short rule `a { }` in a later layer wins."] },
      ],
      caption: "Layers are most useful when you must work with code you did not write.",
    },

    { heading: "When to use layers" },
    { list: [
        "To use a CSS library and still override it with short selectors.",
        "To keep a reset, base styles, components and utilities in a clear order.",
        "To avoid specificity fights and `!important`.",
        "To let a team add styles without breaking each other's rules.",
    ] },

    { heading: "Examples" },
    "First list the order once, at the top. Then each file only needs to name its layer.",
    { code: "@layer reset, base, components, utilities;" },
    "Here the `a` rule is in a later layer, so it wins, even though `#main a` is more specific.",
    { code: "@layer base, components;\n\n@layer base {\n  #main a { color: blue; }\n}\n\n@layer components {\n  a { color: green; }\n}" },
    "You can load a library into a layer straight from `@import`.",
    { code: "@import url(\"library.css\") layer(library);\n\n@layer library, mine;" },
    "Add rules to a layer again later. The rules join the same layer, in its place in the order.",
    { code: "@layer components {\n  .card { padding: 16px; }\n}\n\n/* in another file */\n@layer components {\n  .card { border-radius: 8px; }\n}" },

    { heading: "Common mistakes" },
    { list: [
        "Not listing the layer order first. Then the order is the order of first appearance, which is easy to lose track of.",
        "Expecting `!important` to work the same. In `!important` rules, the order flips, and the earlier layer wins.",
        "Forgetting that rules with no layer beat every layer.",
        "Putting a whole page into layers at once. Start with one library or one reset.",
    ] },
    { note: "Layers do not replace specificity. They sit above it, so you stop needing long selectors." },
  ],
  code: `<style>
  @layer base, components;

  @layer base {
    #main p { color: crimson; }
  }

  @layer components {
    p { color: #2f6b4f; font-weight: 600; }
  }
  body { font-family: system-ui, sans-serif; }
</style>

<div id="main">
  <p>This is green, because the components layer comes later.</p>
</div>`,
  quiz: [
    ask("Which layer wins when the layer order is `@layer a, b;`?", ["`a`", "`b`", "The one with the longer selector"], 1, "The last layer in the list is the strongest."),
    ask("A simple `p` rule is in a later layer than an `#id p` rule. Which wins?", ["The `p` rule", "The `#id p` rule", "Neither"], 0, "Layers are checked before specificity."),
    ask("What happens to rules that are in no layer?", ["They lose to all layers", "They beat all layers", "They are ignored"], 1, "Unlayered rules are the strongest of the normal ones."),
    ask("Why list the layers first with `@layer a, b, c;`?", ["It sets their order in one place", "It loads the files faster", "It makes them important"], 0, "Then the order is clear and does not depend on file order."),
  ],
};

export default lesson;
