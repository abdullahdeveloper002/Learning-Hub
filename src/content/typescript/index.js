import introductionLesson from "@/content/typescript/introduction";
import setupLesson from "@/content/typescript/setup";
import typeAnnotationsLesson from "@/content/typescript/type-annotations";
import typeInferenceLesson from "@/content/typescript/type-inference";
import primitiveTypesLesson from "@/content/typescript/primitive-types";
import arraysAndTuplesLesson from "@/content/typescript/arrays-and-tuples";
import objectTypesLesson from "@/content/typescript/object-types";
import anyUnknownNeverLesson from "@/content/typescript/any-unknown-never";
import unionTypesLesson from "@/content/typescript/union-types";
import literalTypesLesson from "@/content/typescript/literal-types";
import typeAliasesLesson from "@/content/typescript/type-aliases";
import interfacesLesson from "@/content/typescript/interfaces";
import interfacesVsTypesLesson from "@/content/typescript/interfaces-vs-types";
import enumsLesson from "@/content/typescript/enums";
import functionsLesson from "@/content/typescript/functions";
import functionTypesLesson from "@/content/typescript/function-types";
import narrowingLesson from "@/content/typescript/narrowing";
import discriminatedUnionsLesson from "@/content/typescript/discriminated-unions";
import typeAssertionsLesson from "@/content/typescript/type-assertions";
import genericsLesson from "@/content/typescript/generics";
import genericConstraintsLesson from "@/content/typescript/generic-constraints";
import keyofAndTypeofLesson from "@/content/typescript/keyof-and-typeof";
import utilityTypesLesson from "@/content/typescript/utility-types";
import mappedAndConditionalTypesLesson from "@/content/typescript/mapped-and-conditional-types";
import classesLesson from "@/content/typescript/classes";
import modulesLesson from "@/content/typescript/modules";
import tsconfigLesson from "@/content/typescript/tsconfig";
import nullAndUndefinedLesson from "@/content/typescript/null-and-undefined";
import typingApiDataLesson from "@/content/typescript/typing-api-data";
import declarationFilesLesson from "@/content/typescript/declaration-files";
import readingErrorsLesson from "@/content/typescript/reading-errors";
import cheatSheetLesson from "@/content/typescript/cheat-sheet";
import interviewQuestionsLesson from "@/content/typescript/interview-questions";

// The TypeScript course: its topics, in order, under their headings. To add a
// topic, add a file in this folder and list it here.
//
// The editor takes the types out and runs what is left as JavaScript
// (modules/learn/lib/typescript.js). It does not check the types: lessons say so,
// and show a type error as a comment under the line that causes it.
const course = {
  id: "typescript",
  name: "TypeScript",
  tagline: "JavaScript with types",
  description: "Add types to JavaScript and catch mistakes before the code runs, from annotations to generics.",
  sections: [
    {
      title: "Start here",
      lessons: [introductionLesson, setupLesson, typeAnnotationsLesson, typeInferenceLesson],
    },
    {
      title: "Everyday types",
      lessons: [primitiveTypesLesson, arraysAndTuplesLesson, objectTypesLesson, anyUnknownNeverLesson, unionTypesLesson, literalTypesLesson],
    },
    {
      title: "Describing shapes",
      lessons: [typeAliasesLesson, interfacesLesson, interfacesVsTypesLesson, enumsLesson],
    },
    {
      title: "Functions",
      lessons: [functionsLesson, functionTypesLesson],
    },
    {
      title: "Narrowing",
      lessons: [narrowingLesson, discriminatedUnionsLesson, typeAssertionsLesson],
    },
    {
      title: "Reusable types",
      lessons: [genericsLesson, genericConstraintsLesson, keyofAndTypeofLesson, utilityTypesLesson, mappedAndConditionalTypesLesson],
    },
    {
      title: "Classes and modules",
      lessons: [classesLesson, modulesLesson],
    },
    {
      title: "Real projects",
      lessons: [tsconfigLesson, nullAndUndefinedLesson, typingApiDataLesson, declarationFilesLesson, readingErrorsLesson],
    },
    {
      title: "Review",
      lessons: [cheatSheetLesson, interviewQuestionsLesson],
    },
  ],
};

export default course;
