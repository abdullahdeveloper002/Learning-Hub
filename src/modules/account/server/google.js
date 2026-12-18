// "Continue with Google". It is switched on by two settings from the Google
// Cloud console, GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET; without them the
// button is not shown. In the console, the "Authorized redirect URI" is
// <the site's address>/api/auth/google/callback.
//
// How it goes: /api/auth/google sends the browser to Google with a random
// `state`, also kept in a short cookie. Google sends it back to the callback
// with a `code`; the state must match the cookie, so nobody else can start or
// finish the log in for someone. The server swaps the code for the person's
// email with Google directly.
import "server-only";
import { siteUrl } from "@/shared/lib/site";

const AUTH_URL = "https://accounts.google.com/o/oauth2/v2/auth";
const TOKEN_URL = "https://oauth2.googleapis.com/token";
const ISSUERS = ["https://accounts.google.com", "accounts.google.com"];

export const STATE_COOKIE = "lh_google";
const STATE_SECONDS = 10 * 60;

export const googleReady = () => Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET);

// Where Google sends the browser back to. The address must be the one typed in
// the Google console, so the site's set address is used when there is one.
export function redirectUri(request) {
  const base = process.env.NEXT_PUBLIC_SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL ? siteUrl() : new URL(request.url).origin;
  return `${base}/api/auth/google/callback`;
}

export function googleAuthUrl(state, redirect) {
  const query = new URLSearchParams({
    client_id: process.env.GOOGLE_CLIENT_ID,
    redirect_uri: redirect,
    response_type: "code",
    scope: "openid email profile",
    state,
    prompt: "select_account",
  });
  return `${AUTH_URL}?${query}`;
}

// Set-Cookie text for the state (null clears it). Only the two Google addresses get it.
export function stateCookie(request, value) {
  const secure = new URL(request.url).protocol === "https:" || request.headers.get("x-forwarded-proto") === "https";
  return `${STATE_COOKIE}=${value ?? ""}; Path=/api/auth/google; HttpOnly; SameSite=Lax; Max-Age=${value ? STATE_SECONDS : 0}${secure ? "; Secure" : ""}`;
}

// { id, email, name } for the `code` Google handed the browser, or null when
// anything about it is not right. The answer comes straight from Google over
// https, so what is inside it can be trusted once it names this site.
export async function googleProfile(code, redirect, send = fetch) {
  try {
    const response = await send(TOKEN_URL, {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code,
        client_id: process.env.GOOGLE_CLIENT_ID,
        client_secret: process.env.GOOGLE_CLIENT_SECRET,
        redirect_uri: redirect,
        grant_type: "authorization_code",
      }).toString(),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) return null;

    const { id_token: token } = await response.json();
    const claims = JSON.parse(Buffer.from(String(token).split(".")[1], "base64url").toString("utf8"));
    const ours = claims.aud === process.env.GOOGLE_CLIENT_ID && ISSUERS.includes(claims.iss) && claims.exp * 1000 > Date.now();
    const person = typeof claims.sub === "string" && claims.sub && typeof claims.email === "string" && claims.email_verified === true;
    if (!ours || !person || claims.email.length > 254) return null;
    return { id: claims.sub, email: claims.email, name: typeof claims.name === "string" ? claims.name : "" };
  } catch {
    return null;
  }
}
