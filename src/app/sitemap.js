import { COURSES } from "@/modules/learn/data/courses";
import { lessonHref } from "@/modules/learn/data/paths";
import { siteUrl } from "@/shared/lib/site";

// /sitemap.xml: the list of pages Google should visit. Every lesson is in it,
// so a new lesson is found without any extra work.
export default function sitemap() {
  const base = siteUrl();
  const page = (path, priority) => ({ url: `${base}${path}`, changeFrequency: "monthly", priority });

  return [
    page("/", 1),
    page("/dashboard", 0.8),
    page("/dashboard/playground", 0.6),
    page("/about", 0.5),
    page("/faq", 0.5),
    page("/contact", 0.3),
    page("/privacy", 0.3),
    ...COURSES.flatMap((course) => course.lessons.map((lesson) => page(lessonHref(course.id, lesson.id), 0.7))),
  ];
}
