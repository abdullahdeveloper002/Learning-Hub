import introductionLesson from "@/content/html/introduction";
import firstWebsiteLesson from "@/content/html/first-website";
import elementsLesson from "@/content/html/elements";
import attributesLesson from "@/content/html/attributes";
import textLesson from "@/content/html/text";
import formattingLesson from "@/content/html/formatting";
import quotationsLesson from "@/content/html/quotations";
import commentsLesson from "@/content/html/comments";
import linksAndImagesLesson from "@/content/html/links-and-images";
import filePathsLesson from "@/content/html/file-paths";
import audioVideoLesson from "@/content/html/audio-video";
import listsLesson from "@/content/html/lists";
import tablesLesson from "@/content/html/tables";
import blockInlineLesson from "@/content/html/block-inline";
import classesIdsLesson from "@/content/html/classes-ids";
import semanticLesson from "@/content/html/semantic";
import pageLayoutLesson from "@/content/html/page-layout";
import iframesLesson from "@/content/html/iframes";
import headLesson from "@/content/html/head";
import seoLesson from "@/content/html/seo";
import faviconLesson from "@/content/html/favicon";
import stylesLesson from "@/content/html/styles";
import colorsLesson from "@/content/html/colors";
import entitiesLesson from "@/content/html/entities";
import viewportLesson from "@/content/html/viewport";
import formsLesson from "@/content/html/forms";
import inputTypesLesson from "@/content/html/input-types";
import formValidationLesson from "@/content/html/form-validation";
import accessibilityLesson from "@/content/html/accessibility";
import svgLesson from "@/content/html/svg";
import canvasLesson from "@/content/html/canvas";
import webStorageLesson from "@/content/html/web-storage";
import dragAndDropLesson from "@/content/html/drag-and-drop";
import projectArticleLesson from "@/content/html/project-article";
import projectBookmarksLesson from "@/content/html/project-bookmarks";
import projectScoreboardLesson from "@/content/html/project-scoreboard";
import projectTravelFormLesson from "@/content/html/project-travel-form";
import dialogAndPopoverLesson from "@/content/html/dialog-and-popover";
import responsiveImagesLesson from "@/content/html/responsive-images";
import socialPreviewsLesson from "@/content/html/social-previews";
import templateElementLesson from "@/content/html/template-element";
import webComponentsLesson from "@/content/html/web-components";
import htmlApisLesson from "@/content/html/html-apis";
import cheatSheetLesson from "@/content/html/cheat-sheet";
import interviewQuestionsLesson from "@/content/html/interview-questions";

// The HTML course: its topics, in order, under their headings. To add a topic,
// add a file in this folder and list it here.
const course = {
  id: "html",
  name: "HTML",
  tagline: "The structure of every web page",
  description: "Learn every part of an HTML page: text, links, media, structure, forms and SEO.",
  sections: [
    {
      title: "Basics",
      lessons: [introductionLesson, firstWebsiteLesson, elementsLesson, attributesLesson, textLesson, formattingLesson, quotationsLesson, commentsLesson],
    },
    {
      title: "Links and images",
      lessons: [linksAndImagesLesson, filePathsLesson],
    },
    {
      title: "Page layout",
      lessons: [semanticLesson, blockInlineLesson, classesIdsLesson, pageLayoutLesson],
    },
    {
      title: "Lists, tables and forms",
      lessons: [listsLesson, tablesLesson, formsLesson, inputTypesLesson, formValidationLesson],
    },
    {
      title: "Video and embeds",
      lessons: [audioVideoLesson, iframesLesson],
    },
    {
      title: "SEO and page setup",
      lessons: [headLesson, seoLesson, faviconLesson, viewportLesson, stylesLesson, colorsLesson, entitiesLesson],
    },
    {
      title: "Graphics",
      lessons: [svgLesson, canvasLesson],
    },
    {
      title: "Browser features",
      lessons: [webStorageLesson, dragAndDropLesson],
    },
    {
      title: "Good practice",
      lessons: [accessibilityLesson],
    },
    {
      title: "Advanced",
      lessons: [dialogAndPopoverLesson, responsiveImagesLesson, socialPreviewsLesson, templateElementLesson, webComponentsLesson, htmlApisLesson],
    },
    {
      title: "Projects",
      lessons: [projectArticleLesson, projectBookmarksLesson, projectScoreboardLesson, projectTravelFormLesson],
    },
    {
      title: "Review",
      lessons: [cheatSheetLesson, interviewQuestionsLesson],
    },
  ],
};

export default course;
