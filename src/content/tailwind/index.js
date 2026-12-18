import introductionLesson from "@/content/tailwind/introduction";
import installingLesson from "@/content/tailwind/installing";
import utilityClassesLesson from "@/content/tailwind/utility-classes";
import colorsLesson from "@/content/tailwind/colors";
import spacingLesson from "@/content/tailwind/spacing";
import sizingLesson from "@/content/tailwind/sizing";
import typographyLesson from "@/content/tailwind/typography";
import bordersLesson from "@/content/tailwind/borders";
import backgroundsAndShadowsLesson from "@/content/tailwind/backgrounds-and-shadows";
import displayAndPositionLesson from "@/content/tailwind/display-and-position";
import flexboxLesson from "@/content/tailwind/flexbox";
import gridLesson from "@/content/tailwind/grid";
import layoutHelpersLesson from "@/content/tailwind/layout-helpers";
import statesLesson from "@/content/tailwind/states";
import responsiveDesignLesson from "@/content/tailwind/responsive-design";
import darkModeLesson from "@/content/tailwind/dark-mode";
import transitionsAndTransformsLesson from "@/content/tailwind/transitions-and-transforms";
import animationsLesson from "@/content/tailwind/animations";
import arbitraryValuesLesson from "@/content/tailwind/arbitrary-values";
import themeLesson from "@/content/tailwind/theme";
import customUtilitiesLesson from "@/content/tailwind/custom-utilities";
import reusingStylesLesson from "@/content/tailwind/reusing-styles";
import formsLesson from "@/content/tailwind/forms";
import projectCardLesson from "@/content/tailwind/project-card";
import projectNavbarLesson from "@/content/tailwind/project-navbar";
import projectLandingPageLesson from "@/content/tailwind/project-landing-page";
import bestPracticesLesson from "@/content/tailwind/best-practices";
import cheatSheetLesson from "@/content/tailwind/cheat-sheet";
import interviewQuestionsLesson from "@/content/tailwind/interview-questions";

// The Tailwind CSS course (version 4): its topics, in order, under their
// headings. To add a topic, add a file in this folder and list it here.
//
// The editor's preview has Tailwind loaded (tailwindDocument in
// modules/learn/lib/runner.js), so the classes a learner types work at once.
const course = {
  id: "tailwind",
  name: "Tailwind CSS",
  tagline: "Style in your HTML",
  description: "Style pages with ready-made classes: layout, states, screen sizes, dark mode and your own theme.",
  sections: [
    {
      title: "Start here",
      lessons: [introductionLesson, installingLesson, utilityClassesLesson],
    },
    {
      title: "Core styling",
      lessons: [colorsLesson, spacingLesson, sizingLesson, typographyLesson, bordersLesson, backgroundsAndShadowsLesson],
    },
    {
      title: "Layout",
      lessons: [displayAndPositionLesson, flexboxLesson, gridLesson, layoutHelpersLesson],
    },
    {
      title: "States and screens",
      lessons: [statesLesson, responsiveDesignLesson, darkModeLesson],
    },
    {
      title: "Motion",
      lessons: [transitionsAndTransformsLesson, animationsLesson],
    },
    {
      title: "Make it yours",
      lessons: [arbitraryValuesLesson, themeLesson, customUtilitiesLesson, reusingStylesLesson],
    },
    {
      title: "Build things",
      lessons: [formsLesson, projectCardLesson, projectNavbarLesson, projectLandingPageLesson, bestPracticesLesson],
    },
    {
      title: "Review",
      lessons: [cheatSheetLesson, interviewQuestionsLesson],
    },
  ],
};

export default course;
