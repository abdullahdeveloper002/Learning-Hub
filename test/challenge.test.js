import assert from "node:assert/strict";
import test from "node:test";
import challenges from "@/content/challenges";
import { testCases } from "@/modules/learn/lib/challenge";

test("every challenge test is one call with one expected answer", () => {
  for (const challenge of challenges.filter((item) => item.tests)) {
    const cases = testCases(challenge);
    assert.equal(cases.length, challenge.expect.split("\n").length, challenge.id);
    for (const { call, expected } of cases) {
      assert.match(call, /^\w+\(.*\)$/, challenge.id);
      assert.doesNotMatch(call, /^(?:print|console)/, challenge.id);
      assert.ok(expected, challenge.id);
    }
  }
});
