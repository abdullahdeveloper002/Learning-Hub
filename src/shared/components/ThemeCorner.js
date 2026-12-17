import LanguageMenu from "@/i18n/LanguageMenu";
import ThemeToggle from "@/modules/theme/components/ThemeToggle";

// The language and light/dark buttons in the top corner of pages that have no header
// (log in, sign up, delete account, privacy). Put it inside a `relative` box.
export default function ThemeCorner() {
  return (
    <div className="absolute z-10 flex items-center gap-1 end-3 top-3 sm:end-5 sm:top-4">
      <LanguageMenu />
      <ThemeToggle />
    </div>
  );
}
