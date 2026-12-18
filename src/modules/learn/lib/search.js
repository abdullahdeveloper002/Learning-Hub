// Finds lessons for the search box. Every typed word must be somewhere in a
// lesson (a word may be half typed), and where it is found decides the order:
// the title first, then a heading, the course or topic group, and the text.
//
// No imports, so it can be tested on its own: give `buildIndex` the courses.

const words = (text) => text.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];

// The lessons spell it "colour", CSS spells it "color": both should find it.
const spellings = (word) => (word.includes("colour") ? [word, word.replace("colour", "color")] : [word]);

// All the words of a text, each once, with a space on both sides of every word:
// " big o notation ". Then `includes` can look for a word or the start of one.
const haystack = (text) => ` ${[...new Set(words(text).flatMap(spellings))].join(" ")} `;

const hasWord = (hay, word) => hay.includes(` ${word} `);
const hasStart = (hay, word) => hay.includes(` ${word}`);
// In a title, "string" and "Strings" are the same word.
const isNamed = (hay, word) => hasWord(hay, word) || hasWord(hay, `${word}s`);

// Every piece of text inside a lesson's blocks, whatever kind of block it is.
function textOf(value) {
  if (typeof value === "string") return value;
  if (value && typeof value === "object") return Object.values(value).map(textOf).join(" ");
  return "";
}

export function buildIndex(courses) {
  return courses.flatMap((course) =>
    course.sections.flatMap((section) =>
      section.lessons.map((lesson) => ({
        courseId: course.id,
        courseName: course.name,
        lessonId: lesson.id,
        title: lesson.title,
        minutes: lesson.minutes,
        inTitle: haystack(lesson.title),
        headings: lesson.body.filter((block) => block.heading).map(({ heading }) => [heading, haystack(heading)]),
        // A cheat sheet or a page of interview questions has a heading for every
        // topic of its course. That must not put it above the lesson on the topic.
        review: REVIEW.test(lesson.id),
        inPlace: haystack(`${course.name} ${section.title}`),
        inText: haystack(textOf(lesson.body)),
      })),
    ),
  );
}

const REVIEW = /^(?:cheat-sheet|interview-questions)$/;

// How well one word matches one lesson; 0 is not at all.
function score(entry, word) {
  // One or two letters start far too many words ("if", "iframes"), so a word
  // that short only counts for much when it is the whole word.
  const short = word.length < 3;
  if (isNamed(entry.inTitle, word)) return 120;
  if (hasStart(entry.inTitle, word)) return short ? 6 : 80;
  if (!entry.review && entry.headings.some(([, hay]) => (short ? hasWord : hasStart)(hay, word))) return 30;
  if ((short ? hasWord : hasStart)(entry.inPlace, word)) return 15;
  if (hasWord(entry.inText, word)) return 8;
  return !short && hasStart(entry.inText, word) ? 5 : 0;
}

export function searchLessons(index, query, limit = 8) {
  const typed = words(query);
  if (!typed.length) return [];
  const phrase = typed.join(" ");

  const found = [];
  for (const entry of index) {
    const scores = typed.map((word) => score(entry, word));
    if (scores.includes(0)) continue;
    // A title that begins with what was typed beats one that only has the words.
    const title = words(entry.title).join(" ");
    const bonus = title === phrase || title === `${phrase}s` ? 100 : title.startsWith(phrase) ? 50 : 0;
    // The heading that matched, to show why a lesson is in the list.
    const heading = entry.headings.find(([, hay]) =>
      typed.some((word) => !hasStart(entry.inTitle, word) && hasStart(hay, word)),
    )?.[0];
    found.push({ ...entry, heading, rank: bonus + scores.reduce((total, n) => total + n, 0) });
  }

  // The sort is stable, so equal matches stay in course order.
  return found.sort((a, b) => b.rank - a.rank).slice(0, limit);
}
