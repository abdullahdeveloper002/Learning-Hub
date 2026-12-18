import { getTranslations } from "next-intl/server";
import AccountButton from "@/modules/account/components/AccountButton";
import LanguageMenu from "@/i18n/LanguageMenu";
import ThemeToggle from "@/modules/theme/components/ThemeToggle";
import Logo from "@/shared/components/Logo";
import { ButtonLink } from "@/shared/components/ui/button";

// `key` is the word in messages/*.json ("landing").
export const SECTIONS = [
  { id: "courses", key: "coursesLabel" },
  { id: "how-it-works", key: "howLabel" },
  { id: "features", key: "featuresLabel" },
];

// The bar across the top of the home page: one rounded bar that floats a
// little below the top edge and stays put while you scroll. Name on the left,
// section links in the middle (the two outer groups share the space equally,
// so the links are truly centered), actions on the right. What fits depends on the
// width measured in letters (a container query), so a bigger text size hides more.
//
// `home`: false on the other public pages (About, FAQ ...), where a section
// link has to go to the home page first.
export default async function LandingHeader({ home = true }) {
  const t = await getTranslations("landing");
  const common = await getTranslations("common");

  return (
    <header className="@container sticky top-3 z-30 mt-3 px-3 sm:px-5">
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-2 rounded-xl border border-border bg-surface/90 ps-4 pe-2.5 sm:gap-4 sm:ps-5 backdrop-blur-md">
        <div className="flex flex-1 items-center">
          <Logo />
        </div>

        <nav aria-label={t("sections")} className="hidden items-center gap-1 @min-[52rem]:flex">
          {SECTIONS.map((s) => (
            <a
              key={s.id}
              href={`${home ? "" : "/"}#${s.id}`}
              className="rounded-md px-3 py-1.5 text-sm text-fg-muted transition-colors hover:bg-muted hover:text-foreground"
            >
              {t(s.key)}
            </a>
          ))}
        </nav>

        <div className="flex flex-1 items-center justify-end gap-2">
          <LanguageMenu />
          <div className="@max-[18rem]:hidden">
            <ThemeToggle />
          </div>
          <AccountButton />
          {/* Not on phones: the bar is too narrow, and the page has its own button. */}
          <div className="hidden @min-[37rem]:block">
            <ButtonLink href="/dashboard" variant="primary" size="sm">
              {common("startLearning")}
            </ButtonLink>
          </div>
        </div>
      </div>
    </header>
  );
}
