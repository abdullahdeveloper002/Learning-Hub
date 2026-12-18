import "server-only";
import { cookies } from "next/headers";
import { SESSION_COOKIE, userForToken } from "@/modules/account/server/auth";

// Who is logged in, for a page drawn on the server (null for a guest).
export async function currentUser() {
  return userForToken((await cookies()).get(SESSION_COOKIE)?.value);
}
