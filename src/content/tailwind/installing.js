import { ask } from "@/content/ask";

const lesson = {
  id: "installing",
  title: "Adding Tailwind to a project",
  minutes: 8,
  body: [
    { definition: "To use Tailwind, a page needs the CSS that Tailwind makes from your class names. There are two common ways to get it: a script in the browser for trying things, and a build tool for real projects." },
    "The editor on this site already has Tailwind loaded, so you can do this whole course without installing anything. Read this lesson now, and come back to it when you start your own project.",
    {
      compare: [
        { title: "Browser script", lines: ["One script tag. Nothing to install.", "The CSS is made again in every visitor's browser.", "For learning and small tests."] },
        { title: "Build with Vite", tone: "good", lines: ["Needs Node.js on your computer.", "The CSS is made once, before the site goes online.", "For real sites."] },
      ],
      caption: "Both ways understand the same classes. They differ in where the CSS is made.",
    },

    { heading: "Way 1: the browser script" },
    "Add one script tag to the `<head>` of an HTML file. The script watches the page and makes the CSS for the classes it finds.",
    {
      code: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
  </head>
  <body>
    <h1 class="text-3xl font-bold text-emerald-700">It works</h1>
  </body>
</html>`,
    },
    "Open the file in a browser and you see a large green heading. Do not use this way for a real site. Every visitor has to download the script and wait while it makes the CSS, which is slow.",

    { heading: "Way 2: a real project with Vite" },
    "Vite is a build tool: a program that prepares your files for the browser. Tailwind has a plugin for it. A plugin is an add-on that gives a tool a new skill.",
    {
      flow: [["Your files", "HTML with classes"], ["Vite + Tailwind", "scan and build"], ["One CSS file", "only used rules"]],
      caption: "The build runs on your computer. Visitors download only the finished CSS file.",
    },
    "Step 1. Make a Vite project, go into its folder, and install Tailwind with its Vite plugin.",
    {
      code: `npm create vite@latest my-site -- --template vanilla
cd my-site
npm install tailwindcss @tailwindcss/vite`,
      language: "terminal",
    },
    "Step 2. Tell Vite to use the plugin. Create a file named `vite.config.js` in the project folder.",
    {
      code: `import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [tailwindcss()],
});`,
      language: "js",
    },
    "Step 3. Open your main CSS file, for example `src/style.css`. Remove what is in it and write this one line.",
    { code: `@import "tailwindcss";`, language: "css" },
    "Step 4. Make sure `index.html` loads that CSS file, then use Tailwind classes in it.",
    {
      code: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <link href="/src/style.css" rel="stylesheet">
  </head>
  <body>
    <h1 class="text-3xl font-bold text-emerald-700">It works</h1>
  </body>
</html>`,
    },
    "Step 5. Start the project.",
    {
      table: [
        ["Command", "What it does"],
        ["`npm run dev`", "Starts a local server and prints its address. The page updates each time you save a file"],
        ["`npm run build`", "Makes the finished files in a folder named `dist`, ready to put online"],
      ],
    },

    { heading: "No config file in version 4" },
    "Version 3 needed a file named `tailwind.config.js` that listed the files to scan. Version 4 finds your files by itself, and skips the ones listed in `.gitignore`. Settings such as your own colors go in the CSS file. A later lesson shows how.",

    { heading: "Common mistakes" },
    {
      list: [
        "Putting the browser script on a real site. Use a build for anything visitors will see.",
        "Forgetting the line `@import \"tailwindcss\";`. Without it no Tailwind CSS is made, and the classes do nothing.",
        "Following a version 3 tutorial. `@tailwind base;` and `npx tailwindcss init` are from version 3. Version 4 uses the import line and has no `init` command.",
        "Not loading the CSS file in the page. The `<link>` must point to the file that has the import line.",
      ],
    },
    { note: "The steps are the same when you use React with Vite. Other tools, such as Next.js, have their own Tailwind plugin, but the import line in the CSS file stays the same." },
  ],
  code: `<!-- Tailwind is already loaded in this editor. -->
<!-- Change text-emerald-700 to text-amber-700, then text-3xl to text-5xl. -->
<div class="p-6 bg-white">
  <h1 class="text-3xl font-bold text-emerald-700">It works</h1>
  <p class="mt-2 text-slate-600">If this heading is large and green, Tailwind is running.</p>
</div>`,
  quiz: [
    ask("What is the browser script good for?", ["Real sites with many visitors", "Trying Tailwind and small tests", "Making images load faster"], 1, "It builds the CSS in each visitor's browser, which is too slow for a real site."),
    ask("Which line goes in the CSS file of a version 4 project?", ["`@import \"tailwindcss\";`", "`@tailwind start;`", "`@use tailwind;`"], 0, "One import line loads all of Tailwind."),
    ask("Which packages do you install for a Vite project?", ["Only `vite`", "`tailwind` and `tailwind-cli`", "`tailwindcss` and `@tailwindcss/vite`"], 2, "The first is Tailwind and the second is its plugin for Vite."),
    ask("Does a version 4 project need a `tailwind.config.js` file?", ["Yes, always", "No, it finds your files by itself", "Only when you use Vite"], 1, "Version 4 scans the project automatically and keeps settings in the CSS file."),
  ],
};

export default lesson;
