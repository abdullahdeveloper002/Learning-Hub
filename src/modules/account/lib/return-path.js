// Logging in brings you back to the page you came from. The page travels in the
// address (?from=...), which anyone can write, so only our own dashboard counts.
export const returnPath = (from) => (typeof from === "string" && /^\/dashboard(?:\/[\w-]+)*$/.test(from) ? from : "/dashboard");

// `page` is "/login" or "/signup".
export function authHref(page, from) {
  const path = returnPath(from);
  return path === "/dashboard" ? page : `${page}?from=${encodeURIComponent(path)}`;
}
