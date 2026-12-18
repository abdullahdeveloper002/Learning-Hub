import introductionLesson from "@/content/python/introduction";
import firstProgramLesson from "@/content/python/first-program";
import modulesLesson from "@/content/python/modules";
import variablesLesson from "@/content/python/variables";
import dataTypesLesson from "@/content/python/data-types";
import numbersLesson from "@/content/python/numbers";
import booleansOperatorsLesson from "@/content/python/booleans-operators";
import userInputLesson from "@/content/python/user-input";
import stringsLesson from "@/content/python/strings";
import stringFormattingLesson from "@/content/python/string-formatting";
import listsLesson from "@/content/python/lists";
import tuplesLesson from "@/content/python/tuples";
import dictionariesLesson from "@/content/python/dictionaries";
import setsLesson from "@/content/python/sets";
import conditionsLesson from "@/content/python/conditions";
import loopsLesson from "@/content/python/loops";
import functionsLesson from "@/content/python/functions";
import recursionLesson from "@/content/python/recursion";
import filesLesson from "@/content/python/files";
import classesLesson from "@/content/python/classes";
import classAttributesLesson from "@/content/python/class-attributes";
import inheritanceLesson from "@/content/python/inheritance";
import propertiesOperatorsLesson from "@/content/python/properties-operators";
import iteratorsGeneratorsLesson from "@/content/python/iterators-generators";
import errorsLesson from "@/content/python/errors";
import scopeLesson from "@/content/python/scope";
import comprehensionsLesson from "@/content/python/comprehensions";
import lambdaSortingLesson from "@/content/python/lambda-sorting";
import mapFilterReduceLesson from "@/content/python/map-filter-reduce";
import virtualEnvironmentsLesson from "@/content/python/virtual-environments";
import datesLesson from "@/content/python/dates";
import jsonLesson from "@/content/python/json";
import regularExpressionsLesson from "@/content/python/regular-expressions";
import snakeWaterGunLesson from "@/content/python/snake-water-gun";
import perfectGuessLesson from "@/content/python/perfect-guess";
import studentLibraryLesson from "@/content/python/student-library";
import typeHintsLesson from "@/content/python/type-hints";
import decoratorsLesson from "@/content/python/decorators";
import contextManagersLesson from "@/content/python/context-managers";
import dataclassesEnumsLesson from "@/content/python/dataclasses-enums";
import testingLesson from "@/content/python/testing";
import concurrencyLesson from "@/content/python/concurrency";
import packagesPipLesson from "@/content/python/packages-pip";
import loggingLesson from "@/content/python/logging";
import cheatSheetLesson from "@/content/python/cheat-sheet";
import interviewQuestionsLesson from "@/content/python/interview-questions";

// The Python course: its topics, in order, under their headings. To add a topic,
// add a file in this folder and list it here.
const course = {
  id: "python",
  name: "Python",
  tagline: "Write clear, useful programs",
  description: "From your first line to data, functions, classes and files.",
  sections: [
    {
      title: "Getting started",
      lessons: [introductionLesson, firstProgramLesson, modulesLesson],
    },
    {
      title: "Basics",
      lessons: [variablesLesson, dataTypesLesson, numbersLesson, booleansOperatorsLesson, userInputLesson, stringsLesson, stringFormattingLesson],
    },
    {
      title: "Collections",
      lessons: [listsLesson, tuplesLesson, dictionariesLesson, setsLesson],
    },
    {
      title: "Choices, loops and functions",
      lessons: [conditionsLesson, loopsLesson, functionsLesson, recursionLesson],
    },
    {
      title: "Files",
      lessons: [filesLesson],
    },
    {
      title: "Objects",
      lessons: [classesLesson, classAttributesLesson, inheritanceLesson, propertiesOperatorsLesson, iteratorsGeneratorsLesson],
    },
    {
      title: "Going deeper",
      lessons: [errorsLesson, scopeLesson, comprehensionsLesson, lambdaSortingLesson, mapFilterReduceLesson, virtualEnvironmentsLesson],
    },
    {
      title: "Working with data",
      lessons: [datesLesson, jsonLesson, regularExpressionsLesson],
    },
    {
      title: "Going further",
      lessons: [typeHintsLesson, decoratorsLesson, contextManagersLesson, dataclassesEnumsLesson, testingLesson, concurrencyLesson, packagesPipLesson, loggingLesson],
    },
    {
      title: "Projects",
      lessons: [snakeWaterGunLesson, perfectGuessLesson, studentLibraryLesson],
    },
    {
      title: "Review",
      lessons: [cheatSheetLesson, interviewQuestionsLesson],
    },
  ],
};

export default course;
