import { COURSES } from "@/modules/learn/data/courses";
import { previewImage } from "@/shared/server/preview-image";

export { contentType, size } from "@/shared/server/preview-image";
export const alt = "Learning Hub: learn to code with lessons you can run in your browser";

// The picture shown when a link to the site is shared. Lesson pages have their
// own (dashboard/courses/[course]/[lesson]/opengraph-image.js); every other page uses this one.
export default function Image() {
  return previewImage({
    title: ["Learn to code.", "Run it right here."],
    text: `${COURSES.length} free courses with code you can run in your browser`,
  });
}
