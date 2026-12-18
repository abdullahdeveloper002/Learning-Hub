import { tooManyOf, userFor } from "@/modules/account/server/auth";
import { fail, readJson, reply } from "@/modules/account/server/handlers";
import { MAX_REPORT, addReport, knownLesson, removeReport } from "@/modules/community/server/feedback";

// "Report a mistake" on a lesson: { lesson: "html/lists", text }. Anyone can
// send one, logged in or not, a few at a time.
export async function POST(request) {
  const body = await readJson(request);
  const text = typeof body?.text === "string" ? body.text.trim() : "";
  if (!body || !knownLesson(body.lesson) || !text || text.length > MAX_REPORT) return fail("invalid");
  if (tooManyOf(request, "report", 5)) return fail("tooMany", 429);
  if (!addReport(body.lesson, text, userFor(request)?.id)) return fail("tooMany", 429);
  return reply({ ok: true }, 201);
}

// The admin has dealt with a report: { id }.
export async function DELETE(request) {
  const user = userFor(request);
  if (!user) return fail("login", 401);
  if (!user.admin) return fail("forbidden", 403);
  const body = await readJson(request);
  if (!body || !Number.isInteger(body.id)) return fail("invalid");
  return reply({ ok: removeReport(body.id) });
}
