import { readProgress } from "@/modules/account/server/auth";
import { currentUser } from "@/modules/account/server/current-user";
import LeaderboardView from "@/modules/community/components/LeaderboardView";
import { leaderboard, saveScore } from "@/modules/community/server/points";

export const metadata = { title: "Leaderboard" };

export default async function LeaderboardPage() {
  const user = await currentUser();
  if (!user) return <LeaderboardView board={null} />;
  // Their own points are worked out again first, so the list is never behind
  // what is saved (and a new week starts everyone from zero).
  saveScore(user.id, readProgress(user.id).data);
  return <LeaderboardView board={leaderboard(user.id)} />;
}
