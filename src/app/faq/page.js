import { Plus } from "lucide-react";
import Link from "next/link";
import InfoPage, { InfoBand, InfoRow, TEXT_LINK } from "@/modules/landing/components/InfoPage";
import { COURSES } from "@/modules/learn/data/courses";
import { ButtonLink } from "@/shared/components/ui/button";

export const metadata = {
  title: "FAQ",
  description: "Short answers to common questions about Learning Hub: the price, accounts, courses, phones and your data.",
};

const link = (href, text) => (
  <Link href={href} className={TEXT_LINK}>
    {text}
  </Link>
);

// `text` is the answer in plain words too: it goes to search engines (see the page).
function groups(courseNames) {
  return [
    {
      title: "Getting started",
      items: [
        {
          q: "Is Learning Hub free?",
          text: "Yes. Every course and every lesson is free, and there are no ads.",
        },
        {
          q: "Do I need an account?",
          text: "No. You can read every lesson, run code and take the quizzes without one. Your progress is then kept in your browser. An account carries it to your other devices and puts you on the weekly leaderboard.",
        },
        {
          q: "Do I need to install anything?",
          text: "No. The code runs in your browser. Two courses, Git and Node.js, are about tools that live on your own computer, so their lessons show the commands and what they print instead of an editor.",
        },
        {
          q: "I have never written code. Where do I start?",
          text: "Start with HTML, then CSS, then JavaScript. The dashboard shows this path and always points to your next lesson.",
        },
      ],
    },
    {
      title: "Courses and lessons",
      items: [
        {
          q: "What can I learn here?",
          text: `There are ${courseNames.length} courses: ${courseNames.join(", ")}.`,
        },
        {
          q: "How long is a lesson?",
          text: "Most take five to ten minutes. Each one covers a single idea, with examples you can change and a short quiz.",
        },
        {
          q: "Is there a certificate?",
          text: "Yes. When you finish every lesson of a course you can download a certificate of completion with your name on it. It shows that you finished the course here; it is not an official qualification.",
        },
        {
          q: "Will this help me in a job interview?",
          text: "Each course ends with a page of common interview questions with short answers, and a cheat sheet to revise from. The challenges page gives you problems to solve on your own.",
        },
        {
          q: "I found a mistake in a lesson. How do I tell you?",
          text: "Press Report a mistake at the bottom of that lesson and say what is wrong. It reaches us with the name of the lesson.",
        },
      ],
    },
    {
      title: "Phones and languages",
      items: [
        {
          q: "Does it work on a phone?",
          text: "Yes. The whole site works on a phone, and you can install it as an app from Settings. The editor adds a row of keys for the symbols that are hard to reach on a phone keyboard.",
        },
        {
          q: "Can I learn without internet?",
          text: "Yes, the reading part. In Settings you can save every lesson on your device and read it without a connection. Running code can still need internet, for example in the Python, SQL and React courses, because their engines are downloaded when you press Run.",
        },
        {
          q: "Which languages is the site in?",
          text: "The menus and buttons are in 12 languages, which you pick from the language menu. The lessons themselves are in simple English, because code and its error messages are in English too.",
        },
      ],
    },
    {
      title: "Your data",
      items: [
        {
          q: "What do you save about me?",
          text: "Without an account, nothing: your progress stays in your browser. With an account we keep your name, email and progress.",
          answer: <>Without an account, nothing: your progress stays in your browser. With an account we keep your name, email and progress. The {link("/privacy", "privacy policy")} has the details.</>,
        },
        {
          q: "How do I delete my account?",
          text: "On the delete account page. Your name, email and progress are removed right away.",
          answer: <>On the {link("/delete-account", "delete account page")}. Your name, email and progress are removed right away.</>,
        },
        {
          q: "My question is not here.",
          text: "Write to us on the contact page.",
          answer: <>Write to us on the {link("/contact", "contact page")}.</>,
        },
      ],
    },
  ];
}

export default function FaqPage() {
  const list = groups(COURSES.map((course) => course.name));

  // The same questions in the form search engines read, so an answer can show
  // under the search result.
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: list.flatMap((group) =>
      group.items.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.text } })),
    ),
  };

  return (
    <InfoPage eyebrow="Help" title="Frequently asked questions" intro="Short answers to what people ask most. Press a question to open its answer.">
      {/* "<" is escaped so the text can never close the script tag. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />

      {list.map((group) => (
        <InfoRow key={group.title} title={group.title} aside={`${group.items.length} questions`}>
          <div className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-surface">
            {group.items.map((item) => (
              <details key={item.q} className="group">
                <summary className="flex cursor-pointer list-none items-start gap-4 px-5 py-4 font-medium text-foreground transition-colors hover:bg-muted/50 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0 flex-1">{item.q}</span>
                  {/* A plus that turns into a cross when the answer is open. */}
                  <Plus className="mt-1 size-4 shrink-0 text-fg-subtle transition-transform duration-200 group-open:rotate-45" />
                </summary>
                <p className="px-5 pb-5 pe-12">{item.answer ?? item.text}</p>
              </details>
            ))}
          </div>
        </InfoRow>
      ))}

      <InfoBand title="Still have a question?" text="Write to us and we will answer. It takes a minute.">
        <ButtonLink href="/contact" variant="primary" size="lg">
          Contact us
        </ButtonLink>
      </InfoBand>
    </InfoPage>
  );
}
