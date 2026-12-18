// Lets `node --test` load the app's server code the way Next.js does:
// "@/..." imports, ".js" files as ES modules, and the "server-only" marker.
import fs from "node:fs";
import { registerHooks } from "node:module";
import { fileURLToPath } from "node:url";

const src = new URL("../src/", import.meta.url);
const tests = new URL("./", import.meta.url);

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier === "server-only") return { url: "data:text/javascript,", shortCircuit: true };
    if (!specifier.startsWith("@/")) return nextResolve(specifier, context);
    const file = new URL(specifier.slice(2), src);
    const place = fileURLToPath(file);
    // "@/x" is the file x.js, or the folder x with an index.js in it.
    const found = fs.existsSync(`${place}.js`) ? `${file.href}.js` : fs.existsSync(`${place}/index.js`) ? `${file.href}/index.js` : file.href;
    return nextResolve(found, context);
  },
  load(url, context, nextLoad) {
    const ours = url.startsWith(src.href) || url.startsWith(tests.href);
    return nextLoad(url, ours && url.endsWith(".js") ? { ...context, format: "module" } : context);
  },
});
