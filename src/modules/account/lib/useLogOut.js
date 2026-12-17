import { useTranslations } from "next-intl";
import { logOut } from "@/modules/account/lib/account";

// Logs out, or says why it could not.
export function useLogOut() {
  const t = useTranslations("account");
  return async () => {
    const { error } = await logOut();
    if (error) window.alert(t(`errors.${error}`));
  };
}
