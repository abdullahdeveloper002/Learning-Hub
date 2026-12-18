import whatIsGitLesson from "@/content/git/what-is-git";
import gitVsGithubLesson from "@/content/git/git-vs-github";
import installingGitLesson from "@/content/git/installing-git";
import configuringGitLesson from "@/content/git/configuring-git";
import howGitWorksLesson from "@/content/git/how-git-works";
import firstRepositoryLesson from "@/content/git/first-repository";
import coreCommandsLesson from "@/content/git/core-commands";
import firstProjectLesson from "@/content/git/first-project";
import ignoringFilesLesson from "@/content/git/ignoring-files";
import workingAloneLesson from "@/content/git/working-alone";
import gitHistoryLesson from "@/content/git/git-history";
import undoingMistakesLesson from "@/content/git/undoing-mistakes";
import branchingLesson from "@/content/git/branching";
import mergingLesson from "@/content/git/merging";
import mergeConflictsLesson from "@/content/git/merge-conflicts";
import stashLesson from "@/content/git/stash";
import rebaseLesson from "@/content/git/rebase";
import tagsLesson from "@/content/git/tags";
import githubEssentialsLesson from "@/content/git/github-essentials";
import cloningLesson from "@/content/git/cloning";
import teamworkLesson from "@/content/git/teamwork";
import forkingLesson from "@/content/git/forking";
import githubDesktopLesson from "@/content/git/github-desktop";
import gitInVscodeLesson from "@/content/git/git-in-vscode";
import reflogLesson from "@/content/git/reflog";
import cherryPickLesson from "@/content/git/cherry-pick";
import bisectLesson from "@/content/git/bisect";
import troubleshootingLesson from "@/content/git/troubleshooting";
import gitHooksLesson from "@/content/git/git-hooks";
import submodulesAndWorktreesLesson from "@/content/git/submodules-and-worktrees";
import pullRequestReviewsLesson from "@/content/git/pull-request-reviews";
import githubActionsLesson from "@/content/git/github-actions";
import gitWithAiLesson from "@/content/git/git-with-ai";
import bestPracticesLesson from "@/content/git/best-practices";
import cheatSheetLesson from "@/content/git/cheat-sheet";
import interviewQuestionsLesson from "@/content/git/interview-questions";

// The Git course: its topics, in order, under their headings. To add a topic,
// add a file in this folder and list it here.
//
// Git runs on your own computer, not in a browser tab, so this course has no code
// editor (`playground: false`). Commands are shown to read and copy, with what
// they print, and each topic ends with a quiz.
const course = {
  id: "git",
  name: "Git",
  tagline: "Version control and GitHub",
  description: "Track your work, undo mistakes, work in branches and share code on GitHub, step by step.",
  playground: false,
  sections: [
    {
      title: "Foundations",
      lessons: [whatIsGitLesson, gitVsGithubLesson, installingGitLesson, configuringGitLesson, howGitWorksLesson],
    },
    {
      title: "The basics",
      lessons: [firstRepositoryLesson, coreCommandsLesson, firstProjectLesson, ignoringFilesLesson, workingAloneLesson],
    },
    {
      title: "History and undo",
      lessons: [gitHistoryLesson, undoingMistakesLesson],
    },
    {
      title: "Branches",
      lessons: [branchingLesson, mergingLesson, mergeConflictsLesson, stashLesson, rebaseLesson, tagsLesson],
    },
    {
      title: "GitHub and teamwork",
      lessons: [githubEssentialsLesson, cloningLesson, teamworkLesson, forkingLesson, githubDesktopLesson, gitInVscodeLesson, pullRequestReviewsLesson, githubActionsLesson],
    },
    {
      title: "Advanced Git",
      lessons: [reflogLesson, cherryPickLesson, bisectLesson, troubleshootingLesson, gitHooksLesson, submodulesAndWorktreesLesson],
    },
    {
      title: "Professional habits",
      lessons: [gitWithAiLesson, bestPracticesLesson, cheatSheetLesson, interviewQuestionsLesson],
    },
  ],
};

export default course;
