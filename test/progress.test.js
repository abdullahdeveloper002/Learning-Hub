import assert from "node:assert/strict";
import test from "node:test";
import { returnPath } from "@/modules/account/lib/return-path";

const store = new Map();
globalThis.localStorage = {
  getItem: (key) => store.get(key) ?? null,
  setItem: (key, value) => store.set(key, String(value)),
  removeItem: (key) => store.delete(key),
};

test("resetting progress keeps saved lessons, notes and solved challenges", async () => {
  const { currentProgress, replaceProgress, resetProgress } = await import("@/modules/learn/lib/progress");
  const kept = { saved: ["html/lists"], notes: { "html/lists": "my note" }, challenges: { "js-hello": "2026-12-17" } };
  replaceProgress({ ...kept, done: { "html/lists": "2026-12-17" }, days: ["2026-12-17"], last: "html/lists", scores: { "html/lists": { right: 1, total: 2, missed: [0] } } });
  resetProgress();
  assert.deepEqual(currentProgress(), { ...kept, done: {}, days: [], last: null, scores: {} });
});

test("logging in only ever returns to the dashboard", () => {
  assert.equal(returnPath("/dashboard/courses/html/lists"), "/dashboard/courses/html/lists");
  for (const from of [undefined, ["/dashboard"], "https://example.com", "//example.com", "/dashboard//example.com", "/dashboard/../login", "/dashboardx", "/api/auth/me"]) {
    assert.equal(returnPath(from), "/dashboard", String(from));
  }
});
