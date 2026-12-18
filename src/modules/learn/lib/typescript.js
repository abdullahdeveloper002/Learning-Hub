// Turns the TypeScript a learner wrote into JavaScript the "js" runner can run:
// the types are taken out, enums and the like become plain code. Nothing checks
// the types here (that is the job of an editor such as VS Code, or of `tsc`).

// Babel is large, so it is only downloaded when someone runs TypeScript.
export async function toJavaScript(code) {
  let transform;
  try {
    ({ transform } = await import("@babel/standalone"));
  } catch {
    throw new Error("TypeScript code needs internet. Connect, then press Run again.");
  }
  return transform(code, { filename: "main.ts", presets: ["typescript"] }).code;
}
