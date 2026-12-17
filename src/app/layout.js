import { Poppins } from "next/font/google";
import localFont from "next/font/local";
import { NextIntlClientProvider } from "next-intl";
import { getLocale } from "next-intl/server";
import { directionOf } from "@/i18n/locales";
import { installScript } from "@/modules/install/lib/install-script";
import { themeScript } from "@/modules/theme/lib/theme-script";
import Splash from "@/shared/components/Splash";
import TooltipHost from "@/shared/components/ui/tooltip-host";
import "./globals.css";

// The app's two fonts (see globals.css): Poppins for text and headings, Red Hat
// Mono for code.
// Poppins isn't a variable font, so each weight the app uses is listed.
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

// Taken from an installed package instead of Google, so it doesn't depend on a
// download that can time out and leave code in a fallback font.
const redHatMono = localFont({
  src: "../../node_modules/@fontsource-variable/red-hat-mono/files/red-hat-mono-latin-wght-normal.woff2",
  variable: "--font-red-hat-mono",
  weight: "300 700",
  // Without this the stand-in while loading is a proportional font.
  adjustFontFallback: false,
  fallback: ["ui-monospace", "monospace"],
});

export const metadata = {
  title: {
    default: "Learning Hub",
    template: "%s – Learning Hub",
  },
  description: "Learn HTML, CSS, JavaScript, React, Python, SQL, DSA and Git with lessons and code you can run in your browser.",
};

export default async function RootLayout({ children }) {
  const locale = await getLocale();

  return (
    // suppressHydrationWarning: the theme script adds the "dark" class before React loads.
    <html
      lang={locale}
      // Urdu and Arabic read from right to left.
      dir={directionOf(locale)}
      // Smooth scrolling (globals.css) is only for in-page links; page changes jump straight to the top.
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${poppins.variable} ${redHatMono.variable} h-full antialiased`}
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
