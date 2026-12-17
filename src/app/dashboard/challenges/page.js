import challenges from "@/content/challenges";
import ChallengeSkeleton from "@/app/dashboard/challenges/loading";
import OpenNextChallenge from "@/modules/learn/components/OpenNextChallenge";

export const metadata = { title: "Challenges" };

export default function ChallengesPage() {
  return (
    <>
      <OpenNextChallenge ids={challenges.map((item) => item.id)} />
      <ChallengeSkeleton />
    </>
  );
}
