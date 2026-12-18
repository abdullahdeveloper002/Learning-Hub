import { findCourse, findLesson } from "@/modules/learn/data/courses";
import { previewImage } from "@/shared/server/preview-image";

export { contentType, size } from "@/shared/server/preview-image";
export const alt = "A lesson on Learning Hub";

// The picture shown when a link to this lesson is shared: its course and its title.
export default async function Image({ params }) {
  const { course, lesson } = await params;
  const found = findLesson(course, lesson);
  if (!found) return new Response("Not found", { status: 404 });

  return previewImage({
    label: findCourse(course).name,
    title: found.title,
    text: `Free lesson · ${found.minutes} min read`,
  });
}
