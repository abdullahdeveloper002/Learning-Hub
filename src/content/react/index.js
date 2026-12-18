import introductionLesson from "@/content/react/introduction";
import jsxLesson from "@/content/react/jsx";
import componentsLesson from "@/content/react/components";
import propsLesson from "@/content/react/props";
import childrenLesson from "@/content/react/children";
import conditionalRenderingLesson from "@/content/react/conditional-rendering";
import listsKeysLesson from "@/content/react/lists-keys";
import stylingLesson from "@/content/react/styling";
import eventsLesson from "@/content/react/events";
import stateLesson from "@/content/react/state";
import objectsArraysStateLesson from "@/content/react/objects-arrays-state";
import formsLesson from "@/content/react/forms";
import sharingStateLesson from "@/content/react/sharing-state";
import useEffectLesson from "@/content/react/use-effect";
import fetchingDataLesson from "@/content/react/fetching-data";
import useRefLesson from "@/content/react/use-ref";
import useContextLesson from "@/content/react/use-context";
import useReducerLesson from "@/content/react/use-reducer";
import memoLesson from "@/content/react/memo";
import customHooksLesson from "@/content/react/custom-hooks";
import fragmentsPortalsLesson from "@/content/react/fragments-portals";
import errorBoundariesLesson from "@/content/react/error-boundaries";
import routerLesson from "@/content/react/router";
import performanceLesson from "@/content/react/performance";
import transitionsLesson from "@/content/react/transitions";
import suspenseLazyLesson from "@/content/react/suspense-lazy";
import react19ActionsLesson from "@/content/react/react-19-actions";
import stateLibrariesLesson from "@/content/react/state-libraries";
import typescriptWithReactLesson from "@/content/react/typescript-with-react";
import testingReactLesson from "@/content/react/testing-react";
import nextjsIntroLesson from "@/content/react/nextjs-intro";
import cheatSheetLesson from "@/content/react/cheat-sheet";
import interviewQuestionsLesson from "@/content/react/interview-questions";

// The React course: its topics, in order, under their headings. To add a topic,
// add a file in this folder and list it here.
const course = {
  id: "react",
  name: "React",
  tagline: "Build apps from components",
  description: "From JSX and props to state, hooks, routing, React 19 and Next.js.",
  sections: [
    {
      title: "Basics",
      lessons: [introductionLesson, jsxLesson, componentsLesson, propsLesson, childrenLesson],
    },
    {
      title: "Showing data",
      lessons: [conditionalRenderingLesson, listsKeysLesson, stylingLesson],
    },
    {
      title: "Interactivity",
      lessons: [eventsLesson, stateLesson, objectsArraysStateLesson, formsLesson, sharingStateLesson],
    },
    {
      title: "Effects and refs",
      lessons: [useEffectLesson, fetchingDataLesson, useRefLesson],
    },
    {
      title: "Bigger apps",
      lessons: [useContextLesson, useReducerLesson, memoLesson, customHooksLesson],
    },
    {
      title: "More tools",
      lessons: [fragmentsPortalsLesson, errorBoundariesLesson, routerLesson],
    },
    {
      title: "Advanced",
      lessons: [performanceLesson, transitionsLesson, suspenseLazyLesson, react19ActionsLesson, stateLibrariesLesson, typescriptWithReactLesson, testingReactLesson, nextjsIntroLesson],
    },
    {
      title: "Review",
      lessons: [cheatSheetLesson, interviewQuestionsLesson],
    },
  ],
};

export default course;
