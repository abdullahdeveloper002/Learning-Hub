// What a phone or computer needs to install the app: its name, its icons and
// that it opens in a window of its own. Served at /manifest.webmanifest.
export default function manifest() {
  return {
    id: "/dashboard",
    name: "Learning Hub",
    short_name: "Learning Hub",
    description: "Learn HTML, CSS, JavaScript, TypeScript, React, Node.js, Python, SQL and more with lessons and code you can run in your browser.",
    start_url: "/dashboard",
    scope: "/",
    display: "standalone",
    // The opening screen, before the first page shows (--background in globals.css).
    background_color: "#f8f9f8",
    theme_color: "#ffffff",
    // The same picture as app/apple-icon.png. It fills the whole square, so a
    // phone can cut it into its own icon shape ("maskable").
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
