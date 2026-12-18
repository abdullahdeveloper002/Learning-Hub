import { tooManyOf, userFor } from "@/modules/account/server/auth";
import { fail, readJson, reply } from "@/modules/account/server/handlers";
import { MAX_EMAIL, MAX_MESSAGE, addMessage, removeMessage } from "@/modules/community/server/feedback";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// The contact page: { text, email }. The email is optional (it is only for the
// answer). Anyone can write, a few messages at a time.
export async function POST(request) {
  const body = await readJson(request);
  const text = typeof body?.text === "string" ? body.text.trim() : "";
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  if (!body || !text || text.length > MAX_MESSAGE) return fail("invalid");
  if (email && (email.length > MAX_EMAIL || !EMAIL.test(email))) return fail("email");
  if (tooManyOf(request, "contact", 3)) return fail("tooMany", 429);
  if (!addMessage(email, text)) return fail("tooMany", 429);
  return reply({ ok: true }, 201);
}

// The admin has dealt with a message: { id }.
export async function DELETE(request) {
  const user = userFor(request);
  if (!user) return fail("login", 401);
  if (!user.admin) return fail("forbidden", 403);
  const body = await readJson(request);
  if (!body || !Number.isInteger(body.id)) return fail("invalid");
  return reply({ ok: removeMessage(body.id) });
}
