import { ask } from "@/content/ask";

const lesson = {
  id: "transactions",
  title: "Transactions",
  minutes: 6,
  body: [
    { definition: "A transaction joins several statements into one unit. Either all of them happen, or none of them do." },
    "Think of moving money. You take 100 from one account and add 100 to another. If the power goes off in the middle, the money must not be lost.",
    {
      table: [
        ["Command", "What it does"],
        ["`BEGIN`", "Starts the transaction"],
        ["`COMMIT`", "Saves all the changes"],
        ["`ROLLBACK`", "Throws all the changes away"],
      ],
    },

    { heading: "COMMIT" },
    {
      code: `CREATE TABLE accounts (owner TEXT, money INTEGER CHECK (money >= 0));
INSERT INTO accounts VALUES ('Sara', 300), ('Tom', 50);

BEGIN;
UPDATE accounts SET money = money - 100 WHERE owner = 'Sara';
UPDATE accounts SET money = money + 100 WHERE owner = 'Tom';
COMMIT;

SELECT * FROM accounts;`,
      output: `CREATE done.

2 rows added.

BEGIN done.

1 row changed.

1 row changed.

COMMIT done.

owner  money
-----  -----
Sara   200
Tom    150`,
    },

    { heading: "ROLLBACK" },
    "Inside a transaction you can look at the result and change your mind.",
    {
      code: `BEGIN;
DELETE FROM enrollments;
SELECT COUNT(*) AS inside FROM enrollments;
ROLLBACK;

SELECT COUNT(*) AS after_rollback FROM enrollments;`,
      output: `BEGIN done.

10 rows deleted.

inside
------
0

ROLLBACK done.

after_rollback
--------------
10`,
    },

    { heading: "ACID" },
    "Databases make four promises about transactions. The first letters spell ACID.",
    {
      table: [
        ["Promise", "In plain words"],
        ["Atomic", "All or nothing"],
        ["Consistent", "The rules of the tables are always kept"],
        ["Isolated", "Two transactions at once do not mix up each other's work"],
        ["Durable", "After `COMMIT` the change stays, even if the power goes off"],
      ],
    },
    { note: "Keep transactions short. While one is open, others may have to wait." },
  ],
  code: `-- Change ROLLBACK to COMMIT and run it again.
BEGIN;
UPDATE courses SET price = 0;
ROLLBACK;

SELECT title, price FROM courses;`,
  quiz: [
    ask("What does `ROLLBACK` do?", ["Saves the changes", "Throws the changes away", "Runs them again"], 1, "The data is as it was before `BEGIN`."),
    ask("Why put a money transfer in a transaction?", ["So both changes happen, or neither", "To make it faster", "To hide it"], 0, "Half a transfer would lose money."),
    ask("Which command saves the work?", ["`BEGIN`", "`SAVE`", "`COMMIT`"], 2, "After `COMMIT` the changes stay."),
  ],
};

export default lesson;
