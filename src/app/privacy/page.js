import { EyeOff, HardDrive, KeyRound, Trash2 } from "lucide-react";
import InfoPage, { InfoFacts, InfoRow, TEXT_LINK } from "@/modules/landing/components/InfoPage";
import { ButtonLink } from "@/shared/components/ui/button";

export const metadata = {
  title: "Privacy policy",
  description: "What Learning Hub saves about you, and how to delete it.",
};

// Set NEXT_PUBLIC_CONTACT_EMAIL to show a contact address on this page. Google
// Play asks for one.
const CONTACT = process.env.NEXT_PUBLIC_CONTACT_EMAIL;

// Change this date whenever the words below change.
const UPDATED = "18 December 2026";

// The four things most visitors want to know, before the full text.
const IN_SHORT = [
  { icon: EyeOff, title: "No ads, no tracking", text: "Nothing on the site follows you, and your data is never sold." },
  { icon: HardDrive, title: "No account needed", text: "Without one, everything stays in your own browser." },
  { icon: KeyRound, title: "An account saves little", text: "Your name, email and progress. Never the password itself." },
  { icon: Trash2, title: "Delete it any time", text: "Your account and its data are removed right away." },
];

const SECTIONS = [
  {
    title: "Using the site without an account",
    text: "You do not need an account. Your progress, your settings (theme, color, language) and the code you write in the playground are saved in your own browser on your device. We never receive them.",
  },
  {
    title: "If you create an account",
    text: "We save your name, your email address, a scrambled version of your password (we never store the password itself) and your learning progress, so it follows you to other devices. We use your email only to log you in. If you choose Continue with Google, we keep the name and email address Google gives us, and nothing else from it.",
  },
  {
    title: "Leaderboard and reminders",
    text: "Logged-in learners can see a weekly leaderboard. It shows your first name, the first letter of your last name and your points for the week, never your email. If you turn on the daily reminder, we save the address your browser gives us for notifications and your time zone, and remove them when you turn it off or log out.",
  },
  {
    title: "Cookies",
    text: "One cookie keeps you logged in (it is deleted when you log out). Another remembers the language you picked. Nothing is used for ads or tracking.",
  },
  {
    title: "Sharing",
    text: "We do not sell your data, show ads, or share it with anyone. There are no advertising or tracking tools on the site. We count how many times each lesson is opened, as a number only: not who opened it. If you send a mistake report from a lesson, we keep its text until the mistake is fixed. If you write to us on the contact page, we keep your message, and your email address if you gave one, until we have answered.",
  },
  {
    title: "Children",
    text: "Learning Hub is for learners of all ages, but accounts are meant for people aged 13 and over.",
  },
];

export default function PrivacyPage() {
  return (
    <InfoPage eyebrow="Privacy" title="Privacy policy" intro="What Learning Hub saves about you, in plain words." note={`Last updated: ${UPDATED}`}>
      <InfoFacts label="In short">
        {IN_SHORT.map(({ icon: Icon, title, text }) => (
          <li key={title} className="flex gap-4 bg-surface p-5 sm:block sm:p-6">
            <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand-fg ring-1 ring-inset ring-brand/15 [&_svg]:size-[1.125rem]">
              <Icon />
            </span>
            <div>
              <p className="font-semibold text-foreground sm:mt-4">{title}</p>
              <p className="mt-1 text-sm text-pretty text-fg-muted sm:mt-1.5">{text}</p>
            </div>
          </li>
        ))}
      </InfoFacts>

      {SECTIONS.map((section) => (
        <InfoRow key={section.title} title={section.title}>
          <p>{section.text}</p>
        </InfoRow>
      ))}

      <InfoRow title="Deleting your data">
        <p>
          You can delete your account at any time. Your name, email and saved progress are removed right away. Data kept in your own browser can be cleared in
          Settings.
        </p>
        <div>
          <ButtonLink href="/delete-account">Delete account</ButtonLink>
        </div>
      </InfoRow>

      <InfoRow title="Questions">
        <p>
          Something here is not clear, or you want to know what we hold about you? Write to us
          {CONTACT && (
            <>
              {" "}
              at{" "}
              <a href={`mailto:${CONTACT}`} className={TEXT_LINK}>
                {CONTACT}
              </a>{" "}
              or on the contact page
            </>
          )}
          .
        </p>
        <div className="pb-6 sm:pb-12">
          <ButtonLink href="/contact">Contact us</ButtonLink>
        </div>
      </InfoRow>
    </InfoPage>
  );
}
