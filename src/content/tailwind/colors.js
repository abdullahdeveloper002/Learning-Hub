import { ask } from "@/content/ask";

const lesson = {
  id: "colors",
  title: "Colors",
  minutes: 7,
  body: [
    { definition: "Tailwind has a built-in palette: a fixed set of named colors. Each color comes in 11 shades, numbered from 50 (the lightest) to 950 (the darkest)." },
    "You do not write hex codes. You name a color and a shade, and put a word in front that says what to color: `bg-emerald-500` is a background, `text-emerald-700` is text.",
    {
      cells: ["50", "100", "200", "300", "400", "500", "600", "700", "800", "900", "950"],
      under: ["", "", "", "", "", "", "", "", "", "", ""],
      labels: { 0: "lightest", 5: "middle", 10: "darkest" },
      caption: "The 11 shades of every color. A bigger number is darker.",
    },

    { heading: "Syntax" },
    { syntax: "what-color-shade\nwhat-color-shade/opacity" },
    {
      table: [
        ["Part", "What it means"],
        ["`what`", "The thing to color: `text`, `bg`, `border` and a few more"],
        ["`color`", "A palette name such as `slate`, `emerald` or `amber`"],
        ["`shade`", "`50`, `100` to `900` in hundreds, or `950`"],
        ["`/opacity`", "Optional. A number from 0 to 100 that makes the color see-through"],
      ],
    },

    { heading: "The palette" },
    "The colorful names include `red`, `orange`, `amber`, `yellow`, `green`, `emerald`, `teal`, `sky`, `blue`, `indigo`, `violet`, `purple`, `pink` and `rose`. The gray names include `slate`, `gray`, `zinc`, `neutral` and `stone`. There are also `black`, `white` and `transparent`, which have no shade number.",
    {
      code: `<p class="p-2 bg-emerald-100">100</p>
<p class="p-2 bg-emerald-300">300</p>
<p class="p-2 bg-emerald-500">500</p>
<p class="p-2 bg-emerald-700 text-white">700</p>
<p class="p-2 bg-emerald-900 text-white">900</p>`,
    },
    "You get five bars, from a very pale green to a very dark green. The dark bars need white text.",

    { heading: "Text, background and border" },
    {
      table: [
        ["Class", "CSS property"],
        ["`text-slate-700`", "`color`"],
        ["`bg-amber-100`", "`background-color`"],
        ["`border-emerald-600`", "`border-color`"],
      ],
    },
    { code: `<p class="p-4 border-2 border-emerald-600 bg-emerald-50 text-emerald-900">Saved. Your profile is up to date.</p>` },
    "This is a pale green box with a green border and dark green text. One color name in three shades makes a matching set. `border-2` draws the border line. A later lesson covers borders.",

    { heading: "Opacity with a slash" },
    "Add a slash and a number from 0 to 100 after a color to make it partly see-through. `bg-black/50` is black at 50 percent.",
    {
      code: `<div class="p-4 bg-emerald-600">
  <p class="p-3 bg-white/80 text-slate-900">White at 80 percent</p>
  <p class="mt-2 p-3 bg-white/40 text-slate-900">White at 40 percent</p>
  <p class="mt-2 p-3 bg-black/50 text-white">Black at 50 percent</p>
</div>`,
    },
    "The green behind shows through each box by a different amount. The slash works on any color class, so `text-white/70` and `border-slate-900/10` are fine too.",

    { heading: "Which shade for what" },
    {
      table: [
        ["Use", "Shades that usually work"],
        ["Page background", "`white` or `slate-50`"],
        ["Soft colored box", "`50` or `100`"],
        ["Border", "`200` or `300`"],
        ["Button background with white text", "`700`"],
        ["Normal text", "`slate-700` to `slate-900`"],
        ["Less important text", "`slate-500` or `slate-600`"],
      ],
    },
    {
      compare: [
        { title: "Hard to read", tone: "bad", lines: ["`text-slate-300` on `bg-white`", "`text-white` on `bg-amber-300`", "Light on light."] },
        { title: "Clear", tone: "good", lines: ["`text-slate-700` on `bg-white`", "`text-slate-900` on `bg-amber-300`", "Dark on light, or light on dark."] },
      ],
      caption: "Text and background need shades that are far apart.",
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Leaving out the shade. `bg-emerald` is not a class. Write `bg-emerald-500`.",
        "Using a shade that does not exist, such as `bg-emerald-550`.",
        "Adding a shade to `black` or `white`. Write `bg-white`, not `bg-white-500`.",
        "Putting pale text on a pale background. Check that people can read it.",
      ],
    },
    { note: "`text-` has two jobs. `text-lg` is a size and `text-red-600` is a color. One element can have both." },
  ],
  code: `<!-- Change emerald to amber in the three classes of the first box. -->
<!-- Change text-white/60 to text-white/30, then to text-white. -->
<div class="p-6 bg-slate-100">
  <p class="p-4 border-2 border-emerald-600 bg-emerald-50 text-emerald-900">Saved. Your profile is up to date.</p>
  <p class="mt-4 p-4 bg-slate-800 text-white">A dark box with white text.</p>
  <p class="mt-4 p-4 bg-slate-800 text-white/60">The same box with the text at 60 percent.</p>
</div>`,
  quiz: [
    ask("Which shade is the darkest?", ["`50`", "`500`", "`950`"], 2, "Shades go from 50, the lightest, to 950, the darkest."),
    ask("Which class makes text dark gray?", ["`text-slate-800`", "`bg-slate-800`", "`color-slate-800`"], 0, "`text-` with a color sets the text color."),
    ask("What does `bg-black/50` mean?", ["Black with a 50 pixel border", "A black background at 50 percent opacity", "Shade 50 of black"], 1, "The number after the slash is the opacity in percent."),
    ask("Which of these is a real class?", ["`bg-white-500`", "`bg-emerald`", "`bg-amber-200`"], 2, "A palette color needs a shade. `white` and `black` take none."),
  ],
};

export default lesson;
