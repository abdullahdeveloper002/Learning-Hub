import { CircleHelp, Flag, Mail } from "lucide-react";
import Link from "next/link";
import ContactForm from "@/modules/community/components/ContactForm";
import InfoPage, { TEXT_LINK } from "@/modules/landing/components/InfoPage";

export const metadata = {
  title: "Contact",
  description: "Send a question, an idea or a problem to the people behind Learning Hub.",
};

// Set NEXT_PUBLIC_CONTACT_EMAIL to show an address here too (see the privacy page).
const CONTACT = process.env.NEXT_PUBLIC_CONTACT_EMAIL;

// Quicker roads than the form, for the two things people write about most.
function Way({ icon: Icon, title, children }) {
  return (
    <li className="flex gap-4 py-6 first:pt-0 last:pb-0">
      <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand-fg ring-1 ring-inset ring-brand/15 [&_svg]:size-[1.125rem]">
        <Icon />
      </span>
      <div className="min-w-0">
        <h3 className="font-semibold text-foreground">{title}</h3>
        <p className="mt-1 text-[0.9375rem] leading-7 text-pretty text-fg-muted">{children}</p>
      </div>
    </li>
  );
}

export default function ContactPage() {
  return (
    <InfoPage eyebrow="Contact" title="Get in touch" intro="A question, an idea for a lesson, or something that does not work? Write it here. Every message is read.">
      <div className="grid gap-x-16 gap-y-12 border-t border-border pb-16 pt-10 sm:pb-24 sm:pt-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <section aria-labelledby="before" className="lg:order-first">
          <h2 id="before" className="text-xl font-semibold tracking-tight text-foreground">
            Before you write
          </h2>
          <ul className="mt-6 divide-y divide-border">
            <Way icon={Flag} title="Found a mistake in a lesson?">
              Press Report a mistake at the bottom of that lesson. It reaches us with the name of the lesson, so it gets fixed sooner.
            </Way>
            <Way icon={CircleHelp} title="Looking for a quick answer?">
              Price, accounts, certificates and phones are covered on the{" "}
              <Link href="/faq" className={TEXT_LINK}>
                FAQ page
              </Link>
              .
            </Way>
            {CONTACT && (
              <Way icon={Mail} title="Prefer email?">
                Write to{" "}
                <a href={`mailto:${CONTACT}`} className={TEXT_LINK}>
                  {CONTACT}
                </a>
                .
              </Way>
            )}
          </ul>
        </section>

        {/* First on a phone: the form is why people come here. */}
        <section aria-labelledby="write" className="order-first rounded-xl border border-border bg-surface p-6 sm:p-8 lg:order-none">
          <h2 id="write" className="text-xl font-semibold tracking-tight text-foreground">
            Send a message
          </h2>
          <div className="mt-6">
            <ContactForm />
          </div>
        </section>
      </div>
    </InfoPage>
  );
}
