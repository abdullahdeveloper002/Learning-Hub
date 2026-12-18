import introductionLesson from "@/content/javascript/introduction";
import variablesLesson from "@/content/javascript/variables";
import dataTypesLesson from "@/content/javascript/data-types";
import operatorsLesson from "@/content/javascript/operators";
import conditionsLesson from "@/content/javascript/conditions";
import loopsLesson from "@/content/javascript/loops";
import functionsLesson from "@/content/javascript/functions";
import stringsLesson from "@/content/javascript/strings";
import numbersMathLesson from "@/content/javascript/numbers-math";
import arraysLesson from "@/content/javascript/arrays";
import arrayMethodsLesson from "@/content/javascript/array-methods";
import objectsLesson from "@/content/javascript/objects";
import destructuringLesson from "@/content/javascript/destructuring";
import jsonLesson from "@/content/javascript/json";
import datesLesson from "@/content/javascript/dates";
import mapsSetsLesson from "@/content/javascript/maps-sets";
import scopeLesson from "@/content/javascript/scope";
import closuresLesson from "@/content/javascript/closures";
import thisLesson from "@/content/javascript/this";
import classesLesson from "@/content/javascript/classes";
import errorsLesson from "@/content/javascript/errors";
import modulesLesson from "@/content/javascript/modules";
import domLesson from "@/content/javascript/dom";
import eventsLesson from "@/content/javascript/events";
import formsJsLesson from "@/content/javascript/forms-js";
import asyncLesson from "@/content/javascript/async";
import asyncAwaitLesson from "@/content/javascript/async-await";
import typeConversionLesson from "@/content/javascript/type-conversion";
import regularExpressionsLesson from "@/content/javascript/regular-expressions";
import hoistingLesson from "@/content/javascript/hoisting";
import localStorageLesson from "@/content/javascript/local-storage";
import debuggingLesson from "@/content/javascript/debugging";
import generatorsLesson from "@/content/javascript/generators";
import browserLesson from "@/content/javascript/browser";
import domWalkingLesson from "@/content/javascript/dom-walking";
import domSearchLesson from "@/content/javascript/dom-search";
import domPropertiesLesson from "@/content/javascript/dom-properties";
import timersLesson from "@/content/javascript/timers";
import callbacksLesson from "@/content/javascript/callbacks";
import fetchLesson from "@/content/javascript/fetch";
import prototypesLesson from "@/content/javascript/prototypes";
import eventLoopLesson from "@/content/javascript/event-loop";
import iteratorsSymbolsLesson from "@/content/javascript/iterators-symbols";
import proxyReflectLesson from "@/content/javascript/proxy-reflect";
import weakCollectionsLesson from "@/content/javascript/weak-collections";
import observersLesson from "@/content/javascript/observers";
import npmToolingLesson from "@/content/javascript/npm-tooling";
import typescriptIntroLesson from "@/content/javascript/typescript-intro";
import testingIntroLesson from "@/content/javascript/testing-intro";
import guessNumberProject from "@/content/javascript/project-guess-number";
import snakeWaterGunProject from "@/content/javascript/project-snake-water-gun";
import jokeProject from "@/content/javascript/project-joke";
import clockProject from "@/content/javascript/project-clock";
import hackermanProject from "@/content/javascript/project-hackerman";
import todoProject from "@/content/javascript/project-todo";
import passwordProject from "@/content/javascript/project-password";
import alarmProject from "@/content/javascript/project-alarm";
import cheatSheetLesson from "@/content/javascript/cheat-sheet";
import interviewQuestionsLesson from "@/content/javascript/interview-questions";

// The JavaScript course: its topics, in order, under their headings. To add a topic,
// add a file in this folder and list it here.
const course = {
  id: "javascript",
  name: "JavaScript",
  tagline: "Make web pages do things",
  description: "From first variables to functions, data, the DOM, async code and projects.",
  sections: [
    {
      title: "Basics",
      lessons: [introductionLesson, variablesLesson, dataTypesLesson, typeConversionLesson, operatorsLesson, conditionsLesson, loopsLesson, functionsLesson],
    },
    {
      title: "Working with data",
      lessons: [stringsLesson, numbersMathLesson, arraysLesson, arrayMethodsLesson, objectsLesson, destructuringLesson, jsonLesson, datesLesson, mapsSetsLesson, regularExpressionsLesson],
    },
    {
      title: "In the browser",
      lessons: [browserLesson, domLesson, domWalkingLesson, domSearchLesson, domPropertiesLesson, timersLesson, eventsLesson, formsJsLesson, localStorageLesson],
    },
    {
      title: "Async",
      lessons: [callbacksLesson, asyncLesson, asyncAwaitLesson, errorsLesson, fetchLesson],
    },
    {
      title: "Objects and classes",
      lessons: [prototypesLesson, thisLesson, classesLesson],
    },
    {
      title: "Going deeper",
      lessons: [scopeLesson, hoistingLesson, closuresLesson, generatorsLesson, debuggingLesson, modulesLesson],
    },
    {
      title: "Advanced",
      lessons: [eventLoopLesson, iteratorsSymbolsLesson, proxyReflectLesson, weakCollectionsLesson, observersLesson, npmToolingLesson, typescriptIntroLesson, testingIntroLesson],
    },
    {
      title: "Projects",
      lessons: [guessNumberProject, snakeWaterGunProject, jokeProject, clockProject, hackermanProject, todoProject, passwordProject, alarmProject],
    },
    {
      title: "Review",
      lessons: [cheatSheetLesson, interviewQuestionsLesson],
    },
  ],
};

export default course;
