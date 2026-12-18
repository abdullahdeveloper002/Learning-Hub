import { timingSafeEqual } from "node:crypto";
import { returnPath } from "@/modules/account/lib/return-path";
import { enterWithGoogle, readCookie, sessionCookie } from "@/modules/account/server/auth";
import { fail } from "@/modules/account/server/handlers";
import { STATE_COOKIE, googleProfile, googleReady, redirectUri, stateCookie } from "@/modules/account/server/google";

const same = (a, b) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));

// Google sends the browser back here. On success the learner is logged in and
// lands on the page they came from; otherwise on the log in page with a message.
export async function GET(request) {
  if (!googleReady()) return fail("notFound", 404);

  const headers = new Headers({ "cache-control": "no-store" });
  headers.append("set-cookie", stateCookie(request, null)); // one use only
  const leave = (location) => {
    headers.set("location", location);
    return new Response(null, { status: 302, headers });
  };

  const query = new URL(request.url).searchParams;
  const [state, from = ""] = (readCookie(request, STATE_COOKIE) ?? "").split(".");
  const code = query.get("code");
  if (!state || !code || !same(query.get("state") ?? "", state)) return leave("/login?error=google");

  const profile = await googleProfile(code, redirectUri(request));
  if (!profile) return leave("/login?error=google");

  const result = enterWithGoogle(profile);
  if (result.error) return leave(`/login?error=${result.error}`);

  headers.append("set-cookie", sessionCookie(request, result.token));
  let page = "";
  try {
    page = decodeURIComponent(from);
  } catch {}
  return leave(returnPath(page));
}
