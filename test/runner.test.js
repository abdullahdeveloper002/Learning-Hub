import assert from "node:assert/strict";
import test from "node:test";
import { pageDocument } from "@/modules/learn/lib/runner";

test("a playground page keeps its own code, with the console before any of its scripts", () => {
  const style = "<style>h1 { color: red; } /* $& stays as typed */</style>";
  const script = '<script>console.log("$& hello");</script>';
  for (const code of [`<!DOCTYPE html><html><head>${style}${script}</head><body></body></html>`, `<h1>Hi</h1>${style}${script}`]) {
    const doc = pageDocument(code);
    assert.ok(doc.includes(style));
    assert.ok(doc.indexOf("window.parent") < doc.indexOf(script), "the console comes first");
    assert.ok(doc.includes('<link media="print"'), "fonts must not hold up the scripts");
  }
});
