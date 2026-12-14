import { ask } from "@/content/ask";

const lesson = {
  id: "merge-sort",
  title: "Merge sort",
  minutes: 8,
  body: [
    { definition: "Merge sort is a sorting algorithm that splits a list into halves, sorts each half and then merges the two sorted halves." },
    "Merge sort splits the list in half, sorts each half, then merges the two sorted halves.",
    "It always costs `O(n log n)` and needs `O(n)` extra space.",
    "This style is called divide and conquer: break a problem into smaller ones, solve them and combine the answers. A list with one item is already sorted, so the splitting stops there.",

    {
      tree: ["4 2 3 1", ["4 2", "4", "2"], ["3 1", "3", "1"]],
      caption: "Split until each piece has one item. Merging then goes back up the same tree.",
    },

    { heading: "How it works" },
    {
      list: [
        "If the list has 0 or 1 items, return it.",
        "Cut the list into a left half and a right half.",
        "Sort each half with merge sort.",
        "Compare the first unused item of each half and take the smaller one.",
        "When one half is used up, add the rest of the other half.",
      ],
    },

    {
      steps: {
        lanes: ["Left half", "Right half", "Merged"],
        frames: [
          { lanes: [[6, 3], [8, 2], []], note: "Split the list 6, 3, 8, 2 into two halves. Merge sort sorts each half on its own." },
          { lanes: [[3, 6], [2, 8], []], note: "Each half is now sorted. Merge sort joins two sorted halves by comparing their front items." },
          { lanes: [[3, 6], [8], [2]], mark: [2], note: "Compare the fronts, 3 and 2. 2 is smaller, so move it to the merged list." },
          { lanes: [[6], [8], [2, 3]], mark: [3], note: "Compare the fronts, 3 and 8. 3 is smaller, so move it to the merged list." },
          { lanes: [[], [8], [2, 3, 6]], mark: [6], note: "Compare the fronts, 6 and 8. 6 is smaller, so move it to the merged list." },
          { lanes: [[], [], [2, 3, 6, 8]], mark: [8], note: "The left half is empty. Move the rest of the right half: 8. The merged list is sorted." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: `function mergeSort(list) {
  if (list.length <= 1) return list;           // base case
  const mid = Math.floor(list.length / 2);
  const left = mergeSort(list.slice(0, mid));  // divide
  const right = mergeSort(list.slice(mid));
  return merge(left, right);                   // combine
}` },
    {
      table: [
        ["Part", "What it means"],
        ["Base case", "A tiny list needs no work"],
        ["`mid`", "Where the list is cut"],
        ["`slice`", "Copies one half into a new array"],
        ["`merge(left, right)`", "Joins two sorted lists into one sorted list. You write this function"],
      ],
    },

    { heading: "When to use merge sort" },
    {
      list: [
        "You need `O(n log n)` even in the worst case.",
        "You need a stable sort.",
        "You are sorting a linked list.",
        "The data is too big for memory and must be sorted in pieces from files.",
      ],
    },

    { heading: "Examples" },
    "The merge step reads two sorted lists from the front, using one index for each.",
    {
      code: `function merge(left, right) {
  const result = [];
  let i = 0;
  let j = 0;
  while (i < left.length && j < right.length) {
    result.push(left[i] <= right[j] ? left[i++] : right[j++]);
  }
  return result.concat(left.slice(i), right.slice(j));
}

console.log(merge([1, 4, 7], [2, 3, 9]));`,
      output: "[1,2,3,4,7,9]",
    },
    "Printing every merge shows that the small pieces are joined first.",
    {
      code: `function mergeSort(list) {
  if (list.length <= 1) return list;
  const mid = Math.floor(list.length / 2);
  const left = mergeSort(list.slice(0, mid));
  const right = mergeSort(list.slice(mid));
  console.log("merge", left, right);

  const result = [];
  let i = 0;
  let j = 0;
  while (i < left.length && j < right.length) {
    result.push(left[i] <= right[j] ? left[i++] : right[j++]);
  }
  return result.concat(left.slice(i), right.slice(j));
}

console.log(mergeSort([4, 2, 3, 1]));`,
      output: `merge [4] [2]
merge [3] [1]
merge [2,4] [1,3]
[1,2,3,4]`,
    },

    { heading: "Time and space complexity" },
    {
      table: [
        ["Case", "Time", "Extra space"],
        ["Best", "`O(n log n)`", "`O(n)`"],
        ["Average", "`O(n log n)`", "`O(n)`"],
        ["Worst", "`O(n log n)`", "`O(n)`"],
      ],
    },
    "The list can be halved about `log n` times, and each level of merging handles all `n` items.",

    { heading: "Common mistakes" },
    {
      list: [
        "Forgetting to add the items left over in one half.",
        "Using `<` instead of `<=` when comparing, which makes the sort unstable.",
        "Leaving out the base case for an empty list or a list of one item.",
        "Using `shift` for big lists. It can move all the remaining items each time. The editor code uses it to stay short, but indexes are faster.",
      ],
    },
    { note: "Learn the merge step first. The rest of merge sort is only splitting." },
  ],
  code: `function mergeSort(list) {
  if (list.length <= 1) return list;
  const mid = Math.floor(list.length / 2);
  const left = mergeSort(list.slice(0, mid));
  const right = mergeSort(list.slice(mid));

  const result = [];
  while (left.length && right.length) {
    result.push(left[0] <= right[0] ? left.shift() : right.shift());
  }
  return [...result, ...left, ...right];
}

console.log(mergeSort([38, 27, 43, 3, 9, 82, 10]));`,
  quiz: [
    ask("What is merge sort's time cost?", ["`O(n log n)`", "`O(n²)`"], 0, "`log n` levels, `n` work on each."),
    ask("What happens after splitting?", ["The sorted halves are merged", "One half is thrown away"], 0, "That is binary search, not sorting."),
    ask("Why does the merge step use `<=` and not `<`?", ["So equal items keep their original order", "To remove repeated values", "To use less memory"], 0, "On a tie it takes the item from the left half first."),
    ask("How much extra memory does merge sort on an array need?", ["`O(1)`", "`O(n)`", "`O(n²)`"], 1, "The merged results need room for the items."),
  ],
};

export default lesson;
