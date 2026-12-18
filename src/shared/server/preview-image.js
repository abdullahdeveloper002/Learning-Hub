// Draws the picture that WhatsApp, Facebook, X and others show when someone
// shares a link to the site: the logo, a title and one line under it.
// Used by the opengraph-image.js files in app/.
import "server-only";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// The size those apps ask for.
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The picture can't use the web fonts of the site (it needs .ttf files), so
// Poppins is kept in app/fonts for it too. Read once, then reused.
const font = (weight) => readFile(join(process.cwd(), `src/app/fonts/poppins-${weight}.ttf`));
let fonts;

// The light theme's colours (globals.css).
const PAGE = "#f8f9f8";
const INK = "#161b18";
const MUTED = "#47524c";
const BRAND = "#2f6b4f";

// A long title gets smaller letters, so it still fits on three lines.
const titleSize = (title) => (title.length <= 22 ? 96 : title.length <= 44 ? 80 : 62);

// `label`: a small line above the title (the course of a lesson). `title`: one
// line, or a list of lines. `text`: the line at the bottom.
export async function previewImage({ label, title, text }) {
  const lines = [title].flat();
  fonts ??= Promise.all([font(400), font(600)]);
  const [regular, semibold] = await fonts;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: PAGE, color: INK, fontFamily: "Poppins" }}>
        <div style={{ width: 20, height: "100%", background: BRAND }} />
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 72px" }}>
          {/* The dot stands on the line the letters stand on. */}
          <div style={{ display: "flex", alignItems: "flex-end", fontSize: 40, fontWeight: 600, letterSpacing: -1 }}>
            learninghub
            <div style={{ width: 13, height: 13, marginLeft: 4, marginBottom: 15, borderRadius: 13, background: BRAND }} />
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            {label && <div style={{ fontSize: 36, fontWeight: 600, color: BRAND, marginBottom: 12 }}>{label}</div>}
            {lines.map((line) => (
              <div key={line} style={{ fontSize: titleSize(line), fontWeight: 600, lineHeight: 1.12, letterSpacing: -2 }}>
                {line}
              </div>
            ))}
          </div>

          <div style={{ fontSize: 30, color: MUTED }}>{text}</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Poppins", data: regular, weight: 400, style: "normal" },
        { name: "Poppins", data: semibold, weight: 600, style: "normal" },
      ],
    },
  );
}
