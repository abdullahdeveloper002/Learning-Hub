import createNextIntlPlugin from "next-intl/plugin";

// Menus and buttons in many languages (src/i18n, messages/).
const withNextIntl = createNextIntlPlugin("./src/i18n/request.js");

/** @type {import('next').NextConfig} */
// A strict Content-Security-Policy for the pages that hold accounts and settings
// (they never run lesson code): the page may only load files from this site, send
// data only to this site, and can't be given a <base> or a form that posts
// elsewhere. Lesson pages are left out on purpose: their code runners load Pyodide
// and esm.sh from other addresses, and their sandboxed frames would inherit this
// policy. Only in production: `next dev` needs eval for hot reload.
const STRICT_CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'", // Next.js and the theme script are inline
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "worker-src 'self'",
  "manifest-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
].join("; ");
const STRICT_PAGES = ["/", "/login", "/signup", "/delete-account", "/privacy", "/about", "/faq", "/contact", "/dashboard/settings"];

// Safe browser rules for every page: no guessing file types, no sending the
// full address to other sites, no camera/microphone/location, and the site can't
// be shown inside another site's frame (clickjacking). A stricter
// Content-Security-Policy is left out on purpose: the lesson code runners load
// Pyodide and esm.sh from other addresses, and a strict one would break them.
const SECURITY_HEADERS = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
  // Browsers only use this over https, so it does nothing on localhost.
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Don't tell everyone which framework the site runs on.
  poweredByHeader: false,
  experimental: {
    agentFeedback: true,
  },
  // The browser must ask for the service worker afresh, so a fix to it arrives.
  async headers() {
    return [
      { source: "/:path*", headers: SECURITY_HEADERS },
      ...(process.env.NODE_ENV === "production"
        ? STRICT_PAGES.map((source) => ({ source, headers: [{ key: "Content-Security-Policy", value: STRICT_CSP }] }))
        : []),
      { source: "/sw.js", headers: [{ key: "Cache-Control", value: "no-cache" }] },
    ];
  },
  // Tailwind is compiled through PostCSS (postcss.config.mjs), which works with
  // both Turbopack (`npm run dev`) and webpack (`npm run dev:wasm`).
};

export default withNextIntl(nextConfig);
