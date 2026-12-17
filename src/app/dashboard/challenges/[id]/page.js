import { notFound } from "next/navigation";
import challenges, { findChallenge } from "@/content/challenges";
import ChallengeView from "@/modules/learn/components/ChallengeView";

export async function generateMetadata({ params }) {
  const { id } = await params;
  return { title: findChallenge(id)?.title ?? "Page not found" };
}

export default async function ChallengePage({ params }) {
  const { id } = await params;
  const challenge = findChallenge(id);
  if (!challenge) notFound();

  return (
    <ChallengeView
      key={id} // a new challenge starts with its own code and no result
      challenge={challenge}
      // Only the names of the others; each one loads with its own page.
      challenges={challenges.map(({ id, course, title }) => ({ id, course, title }))}
      next={challenges[challenges.indexOf(challenge) + 1]?.id}
    />
  );
}
