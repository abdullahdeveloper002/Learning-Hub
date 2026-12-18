import { randomBytes } from "node:crypto";
import { returnPath } from "@/modules/account/lib/return-path";
import { tooMany } from "@/modules/account/server/auth";
import { fail } from "@/modules/account/server/handlers";
import { googleAuthUrl, googleReady, redirectUri, stateCookie } from "@/modules/account/server/google";

// "Continue with Google" starts here: off to Google, remembering a random
// `state` and the page to come back to (see google.js).
export async function GET(request) {
  if (!googleReady()) return fail("notFound", 404);
  if (tooMany(request)) return new Response(null, { status: 302, headers: { location: "/login?error=tooMany" } });

  const from = returnPath(new URL(request.url).searchParams.get("from"));
  const state = randomBytes(24).toString("base64url");
  return new Response(null, {
    status: 302,
    headers: {
      location: googleAuthUrl(state, redirectUri(request)),
      "set-cookie": stateCookie(request, `${state}.${encodeURIComponent(from)}`),
      "cache-control": "no-store",
    },
  });
}
