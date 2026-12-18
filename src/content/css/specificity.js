import { ask } from "@/content/ask";

const lesson = {
  id: "specificity",
  title: "Which rule wins",
  minutes: 7,
  body: [
    { definition: "Specificity is the score a browser gives to a selector, to decide which rule wins when two rules set the same property." },
    "The higher score wins. If the scores are equal, the rule written later wins.",
    {
      flow: [["p", "(0, 0, 1)"], [".note", "(0, 1, 0)"], ["#main", "(1, 0, 0)"], ["style=\"...\"", "inline"]],
      via: ["loses to", "loses to", "loses to"],
      mark: [3],
      caption: "From weakest to strongest. One step to the right beats any number of the steps to its left.",
    },

    { heading: "How the score works" },
    "The score has three numbers. The browser compares the first number, then the second, then the third.",
    { syntax: "(ids, classes, elements)\n\np              (0, 0, 1)\n.note          (0, 1, 0)\n#main          (1, 0, 0)\n#main p.note   (1, 1, 1)" },
    { table: [
        ["Number", "What it counts"],
        ["First", "Id selectors, like `#main`"],
        ["Second", "Classes, attributes and pseudo-classes, like `.note`, `[type]` and `:hover`"],
        ["Third", "Element names and pseudo-elements, like `p` and `::before`"],
    ] },
    "A higher column always wins. Even eleven classes cannot beat one id.",

    { heading: "When it matters" },
    { list: [
        "A style you wrote does not show, because a stronger rule sets the same property.",
        "You want one special version of a component, such as a red warning button.",
        "You use styles from another library and need to override them.",
    ] },

    { heading: "Examples" },
    "Both rules match the paragraph. It becomes green, because a class is stronger than an element, even though the `p` rule comes later.",
    { code: ".note { color: green; }\np { color: gray; }\n\n<p class=\"note\">I am green.</p>" },
    "Here both selectors have the same score, so the last one wins. The heading is navy.",
    { code: "h2 { color: teal; }\nh2 { color: navy; }" },
    "Add a class to a selector to make it stronger. Inside the `menu`, links are dark orange, and elsewhere they are blue.",
    { code: ".menu a { color: darkorange; }\na { color: blue; }" },

    { heading: "Strength from weakest to strongest" },
    { table: [
        ["Selector", "Strength"],
        ["`*` and `:where()`", "Adds nothing"],
        ["element, like `p`", "Weakest"],
        ["class, like `.note`", "Stronger"],
        ["id, like `#main`", "Stronger still"],
        ["`style` attribute", "Beats any selector"],
        ["`!important`", "Beats normal declarations, including the `style` attribute"],
    ] },
    "`:is()`, `:not()` and `:has()` count as the strongest selector written inside their brackets.",

    { heading: "Common mistakes" },
    { list: [
        "Expecting the later rule to win when an earlier selector is stronger.",
        "Styling everything with ids. The rules become very hard to override.",
        "Fixing a clash with `!important`. The next clash then needs another `!important`.",
        "Forgetting that a rule on the element itself beats a colour inherited from its parent, even if the parent rule uses an id.",
    ] },
    { note: "Avoid `!important`. It beats normal rules, even strong ones, and makes bugs hard to find." },
  ],
  code: `<style>
  #special { color: #c2570c; }
  .note { color: #2e8b57; }
  p { color: gray; }
</style>

<p>Only an element rule</p>
<p class="note">A class beats the element</p>
<p class="note" id="special">An id beats the class</p>`,
  quiz: [
    ask("Which is strongest?", ["`.menu`", "`#menu`"], 1, "An id outranks a class."),
    ask("Two equal selectors: which wins?", ["The later one", "The earlier one"], 0, "Order decides a tie."),
    ask("Which is stronger: `.menu a` or `a`?", ["`a`", "They are equal", "`.menu a`"], 2, "`.menu a` has a class and an element."),
    ask("Can many classes beat one id?", ["No", "Yes, three are enough", "Yes, ten are enough"], 0, "The id column is compared first."),
  ],
};

export default lesson;
