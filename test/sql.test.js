import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import test from "node:test";
import sql from "@/content/sql/index";
import { PRACTICE_DATABASE, sqlProgram } from "@/modules/learn/lib/sql";

const lessons = sql.sections.flatMap((section) => section.lessons);

function open() {
  const db = new DatabaseSync(":memory:");
  db.exec(PRACTICE_DATABASE);
  db.exec("PRAGMA foreign_keys = ON");
  return db;
}

// An example that shows an error on purpose has it in its output.
test("every SQL example runs on the practice database, or fails as its output says", () => {
  let count = 0;
  for (const lesson of lessons) {
    const examples = lesson.body.filter((block) => block.code && !block.language);
    for (const { code, output } of examples) {
      const expected = output.match(/^Error: (.*)$/m)?.[1];
      const db = open();
      if (expected) assert.throws(() => db.exec(code), (error) => error.message.includes(expected), `${lesson.id}: ${code}`);
      else assert.doesNotThrow(() => db.exec(code), `${lesson.id}: ${code}`);
      db.close();
      count += 1;
    }
  }
  assert.ok(count > 60);
});

test("the code in each SQL editor runs (the constraints lesson breaks a rule on purpose)", () => {
  for (const { id, code } of lessons) {
    const db = open();
    if (id === "constraints") assert.throws(() => db.exec(code), /CHECK constraint failed/);
    else assert.doesNotThrow(() => db.exec(code), id);
    db.close();
  }
});

test("quotes and new lines in the learner's SQL stay inside the Python string", () => {
  const program = sqlProgram(`SELECT "a", 'b\\';\n-- end`);
  assert.ok(program.endsWith(`"SELECT \\"a\\", 'b\\\\';\\n-- end")\n`));
});
