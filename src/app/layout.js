import { Poppins } from "next/font/google";
import localFont from "next/font/local";
import { NextIntlClientProvider } from "next-intl";
import { getLocale } from "next-intl/server";
import { directionOf } from "@/i18n/locales";
import { installScript } from "@/modules/install/lib/install-script";
import { themeScript } from "@/modules/theme/lib/theme-script";
import { siteUrl } from "@/shared/lib/site";
import Splash from "@/shared/components/Splash";
import TooltipHost from "@/shared/components/ui/tooltip-host";
import "./globals.css";

// The app's two fonts (see globals.css): Poppins for text and headings, DM Mono
// for code.
// Poppins isn't a variable font, so each weight the app uses is listed.
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

// Kept in the project (from Google Fonts, SIL Open Font License), so it doesn't
// depend on a download that can time out and leave code in a fallback font.
// It has no bold: the browser thickens the medium weight where bold is asked for.
const dmMono = localFont({
  src: [
    { path: "./fonts/dm-mono-400.woff2", weight: "400" },
    { path: "./fonts/dm-mono-500.woff2", weight: "500" },
  ],
  variable: "--font-dm-mono",
  // Without this the stand-in while loading is a proportional font.
  adjustFontFallback: false,
  fallback: ["ui-monospace", "monospace"],
});

// The other fonts a visitor can pick in Settings (modules/theme/lib/fonts.js).
// Also kept in the project (Open Font License; Droid Sans Mono: Apache 2.0).
// Not preloaded: a browser only downloads the ones that are in use.
const dmSans = localFont({ src: "./fonts/dm-sans.woff2", variable: "--font-dm-sans", weight: "100 1000", preload: false });
const inter = localFont({ src: "./fonts/inter.woff2", variable: "--font-inter", weight: "100 900", preload: false });
const openSans = localFont({ src: "./fonts/open-sans.woff2", variable: "--font-open-sans", weight: "300 800", preload: false });
const nunito = localFont({ src: "./fonts/nunito.woff2", variable: "--font-nunito", weight: "200 1000", preload: false });
const jetbrainsMono = localFont({
  src: "./fonts/jetbrains-mono.woff2",
  variable: "--font-jetbrains-mono",
  weight: "100 800",
  preload: false,
  adjustFontFallback: false,
  fallback: ["ui-monospace", "monospace"],
});
const firaCode = localFont({
  src: "./fonts/fira-code.woff2",
  variable: "--font-fira-code",
  weight: "300 700",
  preload: false,
  adjustFontFallback: false,
  fallback: ["ui-monospace", "monospace"],
});
const sourceCodePro = localFont({
  src: "./fonts/source-code-pro.woff2",
  variable: "--font-source-code-pro",
  weight: "200 900",
  preload: false,
  adjustFontFallback: false,
  fallback: ["ui-monospace", "monospace"],
});
const droidSansMono = localFont({
  src: "./fonts/droid-sans-mono.woff2",
  variable: "--font-droid-sans-mono",
  weight: "400",
  preload: false,
  adjustFontFallback: false,
  fallback: ["ui-monospace", "monospace"],
});

const FONTS = [poppins, dmMono, dmSans, inter, openSans, nunito, jetbrainsMono, firaCode, sourceCodePro, droidSansMono];

export const metadata = {
  // Share cards need full addresses for their picture (see shared/lib/site.js).
  metadataBase: new URL(siteUrl()),
  title: {
    default: "Learning Hub",
    template: "%s – Learning Hub",
  },
  // The card WhatsApp, Facebook and others show for a shared link. The title and
  // text are each page's own; the picture is app/opengraph-image.js (lessons have theirs).
  openGraph: { siteName: "Learning Hub", type: "website" },
  twitter: { card: "summary_large_image" },
  description: "Learn HTML, CSS, JavaScript, TypeScript, React, Node.js, Python, SQL and more with lessons and code you can run in your browser.",
};

export default async function RootLayout({ children }) {
  const locale = await getLocale();

  return (
    // suppressHydrationWarning: the theme script adds the "dark" class (and the
    // text size and fonts picked in Settings) before React loads.
    <html
      lang={locale}
      // Urdu and Arabic read from right to left.
      dir={directionOf(locale)}
      // Smooth scrolling (globals.css) is only for in-page links; page changes jump straight to the top.
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${FONTS.map((font) => font.variable).join(" ")} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script dangerouslySetInnerHTML={{ __html: installScript }} />
      </head>
      <body className="min-h-full flex flex-col font-sans">
        <NextIntlClientProvider>
          <Splash />
          {children}
          <TooltipHost />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
