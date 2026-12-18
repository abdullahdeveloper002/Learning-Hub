import { notFound } from "next/navigation";
import { currentUser } from "@/modules/account/server/current-user";
import AdminView from "@/modules/community/components/AdminView";
import { adminStats } from "@/modules/community/server/feedback";

export const metadata = { title: "Admin", robots: { index: false } };

// Only for the site owner (the addresses in ADMIN_EMAILS). Everyone else gets
// "page not found", as if it wasn't there.
export default async function AdminPage() {
  const user = await currentUser();
  if (!user?.admin) notFound();
  return <AdminView stats={adminStats()} />;
}
