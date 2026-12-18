import LanguageCard from "@/i18n/LanguageCard";
import AccountCard from "@/modules/account/components/AccountCard";
import AppearanceCard from "@/modules/account/components/AppearanceCard";
import InstallCard from "@/modules/account/components/InstallCard";
import OfflineCard from "@/modules/account/components/OfflineCard";
import ProgressCard from "@/modules/account/components/ProgressCard";
import ReminderCard from "@/modules/account/components/ReminderCard";
import { getTranslations } from "next-intl/server";
import { Container, PageHeader } from "@/shared/components/ui/layout";

export default async function SettingsView() {
  const t = await getTranslations("settings");

  return (
    <>
      <PageHeader title={t("title")} />

      <Container className="py-6">
        {/* Fills the width on wide screens: progress is the main card, the theme sits beside it. */}
        <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          {/* A box of its own: the card and its dialog stay one grid cell. */}
          <div className="grid min-w-0 gap-6">
            <AccountCard />
            <ProgressCard />
          </div>
          <div className="grid min-w-0 gap-6">
            <AppearanceCard />
            <LanguageCard />
            <InstallCard />
            <OfflineCard />
            <ReminderCard />
          </div>
        </div>
      </Container>
    </>
  );
}
