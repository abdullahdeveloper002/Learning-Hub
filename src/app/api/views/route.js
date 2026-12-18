import { tooManyOf } from "@/modules/account/server/auth";
import { fail, readJson, reply } from "@/modules/account/server/handlers";
import { countView, knownLesson } from "@/modules/community/server/feedback";

// A lesson page was opened: { lesson: "html/lists" }. Only a number per lesson
// and day is kept (for the admin page), never who it was.
export async function POST(request) {
  const body = await readJson(request);
  if (!body || !knownLesson(body.lesson)) return fail("invalid");
  if (tooManyOf(request, "view", 120)) return fail("tooMany", 429);
  countView(body.lesson);
  return reply({ ok: true });
}
