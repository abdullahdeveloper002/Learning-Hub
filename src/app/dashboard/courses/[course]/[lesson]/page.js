import { notFound } from "next/navigation";
import LessonBody from "@/modules/learn/components/LessonBody";
import LessonView from "@/modules/learn/components/LessonView";
import { findCourse, findLesson, lessonSummary, neighbours, runKind } from "@/modules/learn/data/courses";

// The tab title, and what a search result or a shared link says about this lesson.
// "Forms" alone says little outside the site, so the share card adds the course.
export async function generateMetadata({ params }) {
  const { course, lesson } = await params;
  const found = findLesson(course, lesson);
  if (!found) return { title: "Page not found" };
  const description = lessonSummary(found);
  return {
    title: found.title,
    description,
    openGraph: { title: `${found.title} – ${findCourse(course).name}`, description, siteName: "Learning Hub", type: "article" },
  };
}

export default async function LessonPage({ params }) {
  const { course: courseId, lesson: lessonId } = await params;
  if (!findLesson(courseId, lessonId)) notFound();

  const course = findCourse(courseId);
  const { index, lesson, section, previous, next } = neighbours(course, lessonId);
  const link = (item) => item && { id: item.id, title: item.title };

  // Only this lesson goes to the browser. Its text is drawn here, on the server.
  return (
    <LessonView
      courseId={courseId}
      courseName={course.name}
      lessonId={lessonId}
      title={lesson.title}
      minutes={lesson.minutes}
      section={section}
      index={index}
      total={course.lessons.length}
      previous={link(previous)}
      next={link(next)}
      code={lesson.code}
      kind={runKind(course, lesson)}
      questions={lesson.quiz}
    >
      <LessonBody courseId={courseId} blocks={lesson.body} />
    </LessonView>
  );
}
