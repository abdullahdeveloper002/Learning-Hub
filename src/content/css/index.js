import introductionLesson from "@/content/css/introduction";
import addingCssLesson from "@/content/css/adding-css";
import selectorsLesson from "@/content/css/selectors";
import specificityLesson from "@/content/css/specificity";
import colorsAndTextLesson from "@/content/css/colors-and-text";
import unitsLesson from "@/content/css/units";
import boxModelLesson from "@/content/css/box-model";
import bordersShadowsLesson from "@/content/css/borders-shadows";
import backgroundsLesson from "@/content/css/backgrounds";
import sizingLesson from "@/content/css/sizing";
import displayLesson from "@/content/css/display";
import positionLesson from "@/content/css/position";
import flexboxLesson from "@/content/css/flexbox";
import gridLesson from "@/content/css/grid";
import responsiveLesson from "@/content/css/responsive";
import fontsLesson from "@/content/css/fonts";
import pseudoClassesLesson from "@/content/css/pseudo-classes";
import pseudoElementsLesson from "@/content/css/pseudo-elements";
import buttonsFormsLesson from "@/content/css/buttons-forms";
import transitionsLesson from "@/content/css/transitions";
import transformsLesson from "@/content/css/transforms";
import animationsLesson from "@/content/css/animations";
import variablesLesson from "@/content/css/variables";
import combinatorsLesson from "@/content/css/combinators";
import overflowLesson from "@/content/css/overflow";
import floatLesson from "@/content/css/float";
import opacityLesson from "@/content/css/opacity";
import stylingLinksLesson from "@/content/css/styling-links";
import listsAndTablesLesson from "@/content/css/lists-and-tables";
import dropdownsLesson from "@/content/css/dropdowns";
import tooltipsLesson from "@/content/css/tooltips";
import domIdClassLesson from "@/content/css/dom-id-class";
import nestingLesson from "@/content/css/nesting";
import cascadeLayersLesson from "@/content/css/cascade-layers";
import modernSelectorsLesson from "@/content/css/modern-selectors";
import modernSizingLesson from "@/content/css/modern-sizing";
import containerQueriesLesson from "@/content/css/container-queries";
import gridAdvancedLesson from "@/content/css/grid-advanced";
import filtersAndBlendLesson from "@/content/css/filters-and-blend";
import scrollSnapAndStickyLesson from "@/content/css/scroll-snap-and-sticky";
import cssArchitectureLesson from "@/content/css/css-architecture";
import projectShopLesson from "@/content/css/project-shop";
import cheatSheetLesson from "@/content/css/cheat-sheet";
import interviewQuestionsLesson from "@/content/css/interview-questions";

// The CSS course: its topics, in order, under their headings. To add a topic,
// add a file in this folder and list it here.
const course = {
  id: "css",
  name: "CSS",
  tagline: "Make pages look good",
  description: "Colours, spacing, text, layout and motion, on screens of every size.",
  sections: [
    {
      title: "Basics",
      lessons: [introductionLesson, domIdClassLesson, addingCssLesson, selectorsLesson, combinatorsLesson, specificityLesson],
    },
    {
      title: "Colours and backgrounds",
      lessons: [colorsAndTextLesson, backgroundsLesson, opacityLesson],
    },
    {
      title: "Boxes",
      lessons: [boxModelLesson, bordersShadowsLesson],
    },
    {
      title: "Display and fonts",
      lessons: [displayLesson, fontsLesson],
    },
    {
      title: "Size, position and lists",
      lessons: [unitsLesson, sizingLesson, overflowLesson, positionLesson, listsAndTablesLesson],
    },
    {
      title: "Layout",
      lessons: [floatLesson, flexboxLesson, gridLesson, responsiveLesson],
    },
    {
      title: "Motion",
      lessons: [transformsLesson, transitionsLesson, animationsLesson],
    },
    {
      title: "More styling",
      lessons: [pseudoClassesLesson, pseudoElementsLesson, stylingLinksLesson, buttonsFormsLesson, dropdownsLesson, tooltipsLesson, variablesLesson],
    },
    {
      title: "Advanced",
      lessons: [nestingLesson, cascadeLayersLesson, modernSelectorsLesson, modernSizingLesson, containerQueriesLesson, gridAdvancedLesson, filtersAndBlendLesson, scrollSnapAndStickyLesson, cssArchitectureLesson],
    },
    {
      title: "Projects",
      lessons: [projectShopLesson],
    },
    {
      title: "Review",
      lessons: [cheatSheetLesson, interviewQuestionsLesson],
    },
  ],
};

export default course;
