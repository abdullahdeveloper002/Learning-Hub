import { deleteAccount, deleteGoogleAccount, loginLocked, noteLogin, sessionCookie, tooMany, userFor } from "@/modules/account/server/auth";
import { fail, readJson, reply } from "@/modules/account/server/handlers";

// Delete the logged-in account. Needs the password again; an account made with
// Google has none, so it needs its email address typed instead.
export async function POST(request) {
  if (tooMany(request)) return fail("tooMany", 429);
  const user = userFor(request);
  if (!user) return fail("wrong", 401);
  const body = await readJson(request);
  const typed = body?.[user.hasPassword ? "password" : "email"];
  if (typeof typed !== "string" || typed.length > 254) return fail("invalid");

  let result;
  if (user.hasPassword) {
    // Guessing the password here counts like guessing it on the log in page.
    if (loginLocked(user.email)) return fail("tooMany", 429);
    result = await deleteAccount(user.id, typed);
    noteLogin(user.email, !result.error);
  } else {
    result = deleteGoogleAccount(user.id, typed);
  }
  if (result.error) return fail(result.error, 401);
  return reply({ ok: true }, 200, { "set-cookie": sessionCookie(request, null) });
}
