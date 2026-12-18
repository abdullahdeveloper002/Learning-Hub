import whatIsDsaLesson from "@/content/dsa/what-is-dsa";
import memoryLayoutLesson from "@/content/dsa/memory-layout";
import bigOLesson from "@/content/dsa/big-o";
import asymptoticNotationsLesson from "@/content/dsa/asymptotic-notations";
import bestWorstAverageLesson from "@/content/dsa/best-worst-average";
import spaceComplexityLesson from "@/content/dsa/space-complexity";
import complexityPracticeLesson from "@/content/dsa/complexity-practice";
import arrayOperationsLesson from "@/content/dsa/array-operations";
import twoPointersLesson from "@/content/dsa/two-pointers";
import slidingWindowLesson from "@/content/dsa/sliding-window";
import prefixSumsLesson from "@/content/dsa/prefix-sums";
import stacksLesson from "@/content/dsa/stacks";
import queuesLesson from "@/content/dsa/queues";
import linkedListsLesson from "@/content/dsa/linked-lists";
import linkedListOperationsLesson from "@/content/dsa/linked-list-operations";
import circularLinkedListsLesson from "@/content/dsa/circular-linked-lists";
import doublyLinkedListsLesson from "@/content/dsa/doubly-linked-lists";
import stackApplicationsLesson from "@/content/dsa/stack-applications";
import hashMapsLesson from "@/content/dsa/hash-maps";
import heapsLesson from "@/content/dsa/heaps";
import graphsLesson from "@/content/dsa/graphs";
import binarySearchLesson from "@/content/dsa/binary-search";
import sortingLesson from "@/content/dsa/sorting";
import mergeSortLesson from "@/content/dsa/merge-sort";
import quickSortLesson from "@/content/dsa/quick-sort";
import treesLesson from "@/content/dsa/trees";
import treeTraversalLesson from "@/content/dsa/tree-traversal";
import bfsLesson from "@/content/dsa/bfs";
import dfsLesson from "@/content/dsa/dfs";
import recursionLesson from "@/content/dsa/recursion";
import backtrackingLesson from "@/content/dsa/backtracking";
import dynamicProgrammingLesson from "@/content/dsa/dynamic-programming";
import greedyLesson from "@/content/dsa/greedy";
import linearSearchLesson from "@/content/dsa/linear-search";
import selectionSortLesson from "@/content/dsa/selection-sort";
import insertionSortLesson from "@/content/dsa/insertion-sort";
import countingSortLesson from "@/content/dsa/counting-sort";
import avlTreesLesson from "@/content/dsa/avl-trees";
import dijkstraLesson from "@/content/dsa/dijkstra";
import heapSortLesson from "@/content/dsa/heap-sort";
import stringSearchLesson from "@/content/dsa/string-search";
import triesLesson from "@/content/dsa/tries";
import unionFindLesson from "@/content/dsa/union-find";
import topologicalSortLesson from "@/content/dsa/topological-sort";
import minimumSpanningTreeLesson from "@/content/dsa/minimum-spanning-tree";
import bellmanFordLesson from "@/content/dsa/bellman-ford";
import bitManipulationLesson from "@/content/dsa/bit-manipulation";
import interviewPatternsLesson from "@/content/dsa/interview-patterns";
import cheatSheetLesson from "@/content/dsa/cheat-sheet";
import interviewQuestionsLesson from "@/content/dsa/interview-questions";

// The DSA course: its topics, in order, under their headings. To add a topic,
// add a file in this folder and list it here.
const course = {
  id: "dsa",
  name: "DSA",
  tagline: "Data structures and algorithms",
  description: "Learn how to store data well and solve problems quickly, with JavaScript.",
  sections: [
    {
      title: "Foundations",
      lessons: [
        whatIsDsaLesson,
        memoryLayoutLesson,
        bigOLesson,
        asymptoticNotationsLesson,
        bestWorstAverageLesson,
        spaceComplexityLesson,
        complexityPracticeLesson,
      ],
    },
    {
      title: "Arrays and strings",
      lessons: [arrayOperationsLesson, twoPointersLesson, slidingWindowLesson, prefixSumsLesson],
    },
    {
      title: "Searching and sorting",
      lessons: [
        linearSearchLesson,
        binarySearchLesson,
        sortingLesson,
        selectionSortLesson,
        insertionSortLesson,
        mergeSortLesson,
        quickSortLesson,
        countingSortLesson,
        heapSortLesson,
        stringSearchLesson,
      ],
    },
    {
      title: "Data structures",
      lessons: [
        linkedListsLesson,
        linkedListOperationsLesson,
        circularLinkedListsLesson,
        doublyLinkedListsLesson,
        stacksLesson,
        stackApplicationsLesson,
        queuesLesson,
        hashMapsLesson,
        heapsLesson,
        triesLesson,
        graphsLesson,
      ],
    },
    {
      title: "Trees and graphs",
      lessons: [
        treesLesson,
        treeTraversalLesson,
        avlTreesLesson,
        bfsLesson,
        dfsLesson,
        topologicalSortLesson,
        dijkstraLesson,
        bellmanFordLesson,
        minimumSpanningTreeLesson,
        unionFindLesson,
      ],
    },
    {
      title: "Techniques",
      lessons: [
        recursionLesson,
        backtrackingLesson,
        dynamicProgrammingLesson,
        greedyLesson,
        bitManipulationLesson,
        interviewPatternsLesson,
      ],
    },
    {
      title: "Review",
      lessons: [cheatSheetLesson, interviewQuestionsLesson],
    },
  ],
};

export default course;
