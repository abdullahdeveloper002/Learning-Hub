import { getTranslations } from "next-intl/server";
import { reply } from "@/modules/account/server/handlers";

// The words of the reminder, in the learner's language. The service worker asks
// for them when a reminder arrives (the push itself carries no text).
export async function GET() {
  const t = await getTranslations("reminder");
  return reply({ title: t("title"), body: t("body") });
}
