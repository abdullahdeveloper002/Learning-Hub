import { ask } from "@/content/ask";

const lesson = {
  id: "classes-ids",
  title: "Classes and ids",
  minutes: 6,
  body: [
    { definition: "A `class` is a name that many elements can share. An `id` is a name for one single element on the page." },
    "CSS and JavaScript use these names to find elements. In CSS a class starts with `.` and an id with `#`.",
    "One element can have several classes, separated by spaces. It can have only one `id`.",

    {
      compare: [
        {
          title: "class",
          lines: [
            "Can be used on many elements",
            "An element can have several",
            "In CSS: `.card`"
          ]
        },
        {
          title: "id",
          lines: [
            "Must be used once per page",
            "An element can have only one",
            "In CSS: `#top`",
            "A link can jump to it: `#top`"
          ]
        }
      ],
      caption: "A class names a group. An id names one element."
    },

    { heading: "Syntax" },
    {
      syntax: `<p class="note big" id="intro">Hello</p>

.note { color: green; }
#intro { color: black; }`,
    },
    {
      table: [
        ["Part", "What it means"],
        ["`class=\"note big\"`", "Two classes: `note` and `big`"],
        ["`id=\"intro\"`", "The unique name of this element"],
        ["`.note`", "In CSS: every element with the class `note`"],
        ["`#intro`", "In CSS: the element with the id `intro`"],
      ],
    },
    "If a class rule and an id rule set the same property on one element, the id rule wins.",

    { heading: "When to use each" },
    {
      list: [
        "A class to give the same style to several elements.",
        "An id to jump to a place with a link such as `href=\"#intro\"`.",
        "An id to connect a `<label>` to its field.",
        "Either one to find elements with JavaScript.",
      ],
    },

    { heading: "Examples" },
    "Two cards share one class, so one CSS rule styles both.",
    {
      code: `<style>
  .card { border: 1px solid #ccc; padding: 1rem; }
</style>

<div class="card">Tea</div>
<div class="card">Coffee</div>`,
    },
    "A link jumps to the heading that has the matching `id`.",
    {
      code: `<a href="#contact">Go to contact</a>

<h2 id="contact">Contact</h2>`,
    },
    "JavaScript can find one element by its `id` and change its text.",
    {
      code: `<p id="status">Waiting</p>
<script>
  document.getElementById("status").textContent = "Ready";
</script>`,
    },

    { heading: "class and id compared" },
    {
      table: [
        ["Question", "class", "id"],
        ["How many elements may share the name?", "Any number", "One"],
        ["How many may one element have?", "Several", "One"],
        ["CSS selector", "`.name`", "`#name`"],
        ["Can a link jump to it?", "No", "Yes, with `#name`"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Writing `class=\".note\"`. The dot belongs in CSS only, not in the HTML.",
        "Using the same `id` twice on one page.",
        "Putting a space in an `id`. Use `main-title`, not `main title`.",
        "Writing two `class` attributes. Put both names in one: `class=\"note big\"`.",
        "Mixing capital letters. `Note` and `note` are different names.",
      ],
    },
    { note: "Name things by what they are, such as `warning`, not by how they look, such as `red-text`." },
  ],
  code: `<style>
  .note { color: #2e8b57; }
  #title { text-transform: uppercase; }
  .big { font-size: 1.4rem; }
</style>

<h2 id="title">Only one of me</h2>
<p class="note">First note</p>
<p class="note big">Second note, with two classes</p>`,
  quiz: [
    ask("How many elements may share one `id`?", ["One", "Any number"], 0, "An `id` must be unique on the page."),
    ask("How do you select a class in CSS?", ["`#name`", "`.name`"], 1, "A dot means class, `#` means id."),
    ask("Which gives one element two classes?", ["`class=\"a\" class=\"b\"`", "`class=\"a, b\"`", "`class=\"a b\"`"], 2, "Class names are separated by spaces inside one attribute."),
    ask("Which link jumps to the element with `id=\"menu\"`?", ["`href=\"#menu\"`", "`href=\".menu\"`", "`href=\"menu\"`"], 0, "`#` followed by the id points to that element."),
  ],
};

export default lesson;
