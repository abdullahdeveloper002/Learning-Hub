import introductionLesson from "@/content/nodejs/introduction";
import installingLesson from "@/content/nodejs/installing";
import firstProgramLesson from "@/content/nodejs/first-program";
import howNodeWorksLesson from "@/content/nodejs/how-node-works";
import commonjsModulesLesson from "@/content/nodejs/commonjs-modules";
import esModulesLesson from "@/content/nodejs/es-modules";
import npmBasicsLesson from "@/content/nodejs/npm-basics";
import packagesLesson from "@/content/nodejs/packages";
import pathAndOsLesson from "@/content/nodejs/path-and-os";
import fileSystemLesson from "@/content/nodejs/file-system";
import eventsLesson from "@/content/nodejs/events";
import streamsAndBuffersLesson from "@/content/nodejs/streams-and-buffers";
import callbacksAndPromisesLesson from "@/content/nodejs/callbacks-and-promises";
import asyncAwaitLesson from "@/content/nodejs/async-await";
import httpServerLesson from "@/content/nodejs/http-server";
import routingAndJsonLesson from "@/content/nodejs/routing-and-json";
import requestDataLesson from "@/content/nodejs/request-data";
import servingFilesLesson from "@/content/nodejs/serving-files";
import expressBasicsLesson from "@/content/nodejs/express-basics";
import expressRoutingLesson from "@/content/nodejs/express-routing";
import middlewareLesson from "@/content/nodejs/middleware";
import restApiLesson from "@/content/nodejs/rest-api";
import errorHandlingLesson from "@/content/nodejs/error-handling";
import environmentVariablesLesson from "@/content/nodejs/environment-variables";
import databasesLesson from "@/content/nodejs/databases";
import authenticationLesson from "@/content/nodejs/authentication";
import securityBasicsLesson from "@/content/nodejs/security-basics";
import debuggingLesson from "@/content/nodejs/debugging";
import testingLesson from "@/content/nodejs/testing";
import deployingLesson from "@/content/nodejs/deploying";
import cheatSheetLesson from "@/content/nodejs/cheat-sheet";
import interviewQuestionsLesson from "@/content/nodejs/interview-questions";

// The Node.js course: its topics, in order, under their headings. To add a
// topic, add a file in this folder and list it here.
//
// Node.js runs on your own computer, not in a browser tab, so this course has no
// code editor (`playground: false`), like Git. Code and commands are shown to
// read and copy, with what they print, and each topic ends with a quiz.
const course = {
  id: "nodejs",
  name: "Node.js",
  tagline: "JavaScript on the server",
  description: "Run JavaScript outside the browser: files, npm, web servers, Express and a database.",
  playground: false,
  sections: [
    {
      title: "Start here",
      lessons: [introductionLesson, installingLesson, firstProgramLesson, howNodeWorksLesson],
    },
    {
      title: "Modules and npm",
      lessons: [commonjsModulesLesson, esModulesLesson, npmBasicsLesson, packagesLesson],
    },
    {
      title: "Core modules",
      lessons: [pathAndOsLesson, fileSystemLesson, eventsLesson, streamsAndBuffersLesson],
    },
    {
      title: "Async code",
      lessons: [callbacksAndPromisesLesson, asyncAwaitLesson],
    },
    {
      title: "Web servers",
      lessons: [httpServerLesson, routingAndJsonLesson, requestDataLesson, servingFilesLesson],
    },
    {
      title: "Express",
      lessons: [expressBasicsLesson, expressRoutingLesson, middlewareLesson, restApiLesson, errorHandlingLesson],
    },
    {
      title: "Data and security",
      lessons: [environmentVariablesLesson, databasesLesson, authenticationLesson, securityBasicsLesson],
    },
    {
      title: "Ship it",
      lessons: [debuggingLesson, testingLesson, deployingLesson],
    },
    {
      title: "Review",
      lessons: [cheatSheetLesson, interviewQuestionsLesson],
    },
  ],
};

export default course;
