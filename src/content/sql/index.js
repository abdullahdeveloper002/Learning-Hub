import introductionLesson from "@/content/sql/introduction";
import tablesAndKeysLesson from "@/content/sql/tables-and-keys";
import syntaxLesson from "@/content/sql/syntax";
import selectLesson from "@/content/sql/select";
import distinctLesson from "@/content/sql/distinct";
import whereLesson from "@/content/sql/where";
import andOrNotLesson from "@/content/sql/and-or-not";
import inAndBetweenLesson from "@/content/sql/in-and-between";
import likeLesson from "@/content/sql/like";
import nullValuesLesson from "@/content/sql/null-values";
import orderByLesson from "@/content/sql/order-by";
import limitLesson from "@/content/sql/limit";
import aliasesLesson from "@/content/sql/aliases";
import caseLesson from "@/content/sql/case";
import textAndDatesLesson from "@/content/sql/text-and-dates";
import aggregateFunctionsLesson from "@/content/sql/aggregate-functions";
import groupByLesson from "@/content/sql/group-by";
import havingLesson from "@/content/sql/having";
import innerJoinLesson from "@/content/sql/inner-join";
import leftJoinLesson from "@/content/sql/left-join";
import unionLesson from "@/content/sql/union";
import subqueriesLesson from "@/content/sql/subqueries";
import withLesson from "@/content/sql/with";
import windowFunctionsLesson from "@/content/sql/window-functions";
import insertLesson from "@/content/sql/insert";
import updateLesson from "@/content/sql/update";
import deleteLesson from "@/content/sql/delete";
import transactionsLesson from "@/content/sql/transactions";
import createTableLesson from "@/content/sql/create-table";
import constraintsLesson from "@/content/sql/constraints";
import indexesLesson from "@/content/sql/indexes";
import sqlInjectionLesson from "@/content/sql/sql-injection";
import cheatSheetLesson from "@/content/sql/cheat-sheet";
import interviewQuestionsLesson from "@/content/sql/interview-questions";

// The SQL course: its topics, in order, under their headings. To add a topic,
// add a file in this folder and list it here.
//
// Every example runs on the practice database in modules/learn/lib/sql.js.
// test/sql.test.js runs them all.
const course = {
  id: "sql",
  name: "SQL",
  tagline: "Ask questions of your data",
  description: "Read, join, change and protect data in a real database.",
  sections: [
    {
      title: "Start here",
      lessons: [introductionLesson, tablesAndKeysLesson, syntaxLesson, selectLesson, distinctLesson],
    },
    {
      title: "Choose rows",
      lessons: [whereLesson, andOrNotLesson, inAndBetweenLesson, likeLesson, nullValuesLesson],
    },
    {
      title: "Shape the result",
      lessons: [orderByLesson, limitLesson, aliasesLesson, caseLesson, textAndDatesLesson],
    },
    {
      title: "Count and group",
      lessons: [aggregateFunctionsLesson, groupByLesson, havingLesson],
    },
    {
      title: "Join tables",
      lessons: [innerJoinLesson, leftJoinLesson, unionLesson],
    },
    {
      title: "Bigger questions",
      lessons: [subqueriesLesson, withLesson, windowFunctionsLesson],
    },
    {
      title: "Change data",
      lessons: [insertLesson, updateLesson, deleteLesson, transactionsLesson],
    },
    {
      title: "Build a database",
      lessons: [createTableLesson, constraintsLesson, indexesLesson],
    },
    {
      title: "Use it well",
      lessons: [sqlInjectionLesson, cheatSheetLesson, interviewQuestionsLesson],
    },
  ],
};

export default course;
