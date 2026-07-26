import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Responsible Gaming — Tools, Limits & Where to Get Help",
  description:
    "Practical safer gambling guidance for UK players: spend limits, GAMSTOP self-exclusion, warning signs, and free confidential support services.",
};

const warningSigns = [
  "Spending more money or time gambling than you planned",
  "Chasing losses or gambling to win back money",
  "Borrowing money, selling possessions or missing bills to gamble",
  "Hiding your gambling from family or friends",
  "Feeling anxious, guilty or irritable about your gambling",
  "Gambling to escape stress, boredom or low mood",
];

const tools = [
  {
    title: "Spend limits",
    text: "Every UKGC-licensed casino must offer daily, weekly and monthly spend limits. Set one before your first session — decreases apply immediately, increases only after a cooling-off period.",
  },
  {
    title: "Time-outs",
    text: "Take a short break of 24 hours to 6 weeks. Your account is frozen and the casino must not send you marketing during this time.",
  },
  {
    title: "Reality checks",
    text: "On-screen reminders showing how long you've been playing and your net position. We recommend setting them at 30-minute intervals.",
  },
  {
    title: "Self-exclusion & GAMSTOP",
    text: "Exclude yourself from a single casino, or register free with GAMSTOP to block yourself from every UK-licensed gambling website and app for 6 months, 1 year or 5 years.",
  },
];

const services = [
  {
    name: "National Gambling Helpline (GamCare)",
    detail: "Free, confidential advice 24/7 by phone or live chat.",
    contact: "0808 8020 133",
    href: "https://www.gamcare.org.uk",
  },
  {
    name: "GambleAware",
    detail: "Information, self-assessment tools and treatment referrals.",
    contact: "gambleaware.org",
    href: "https://www.gambleaware.org",
  },
  {
    name: "GAMSTOP",
    detail: "Free self-exclusion from all UK-licensed online gambling.",
    contact: "gamstop.co.uk",
    href: "https://www.gamstop.co.uk",
  },
  {
    name: "Gamblers Anonymous UK",
    detail: "Peer support meetings across the UK and online.",
    contact: "gamblersanonymous.org.uk",
    href: "https://www.gamblersanonymous.org.uk",
  },
  {
    name: "NHS National Problem Gambling Clinic",
    detail: "Specialist NHS treatment for gambling-related harm.",
    contact: "Via GP or self-referral",
    href: "https://www.cnwl.nhs.uk/services/mental-health-services/addictions-and-substance-misuse/national-problem-gambling-clinic",
  },
];

export default function ResponsibleGamblingPage() {
  return (
    <>
      <section className="bg-gradient-to-b from-royal-deep to-royal">
        <div className="mx-auto max-w-4xl px-4 py-12 text-center sm:px-6">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-4 border-brand-soft text-xl font-black text-white">
            18+
          </div>
          <h1 className="mt-4 font-display text-3xl font-bold text-white sm:text-4xl">
            Responsible Gaming
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-brand-soft sm:text-base">
            Gambling should only ever be entertainment. This page explains the
            tools every UK casino must provide, the warning signs to watch for, and
            where to get free, confidential help — for yourself or someone else.
          </p>
          <a
            href="https://www.gambleaware.org"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-block rounded-full bg-white px-7 py-3 text-sm font-bold text-royal hover:bg-brand-soft"
          >
            Get help now — BeGambleAware.org
          </a>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <section>
          <h2 className="font-display text-2xl font-bold text-royal">
            Golden rules for safer play
          </h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {[
              "Only gamble with money you can afford to lose — never with money set aside for bills, rent or savings.",
              "Decide your budget and time limit before you start, and stop when you reach either one.",
              "Never chase losses. Money lost gambling should be treated as the cost of the entertainment.",
              "Don't gamble when upset, stressed, or under the influence of alcohol.",
              "Balance gambling with other activities — it should never be your main hobby or income plan.",
              "Use the safer gambling tools below. They exist to keep the experience fun.",
            ].map((rule) => (
              <li
                key={rule}
                className="rounded-2xl border-l-4 border-brand bg-brand-faint p-4 text-sm leading-relaxed text-gray-700"
              >
                {rule}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-2xl font-bold text-royal">
            Tools every UK casino must offer
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {tools.map((tool) => (
              <div
                key={tool.title}
                className="rounded-2xl border border-brand/15 bg-white p-6 shadow-sm"
              >
                <h3 className="font-display text-lg font-bold text-royal">{tool.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{tool.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-2xl font-bold text-royal">
            Warning signs to take seriously
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            If one or more of these sounds familiar, it&apos;s worth talking to
            someone — support is free, confidential and judgement-free.
          </p>
          <ul className="mt-5 space-y-2">
            {warningSigns.map((sign) => (
              <li key={sign} className="flex items-start gap-3 text-sm text-gray-700">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand" />
                {sign}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-2xl font-bold text-royal">
            Free support services
          </h2>
          <div className="mt-5 space-y-3">
            {services.map((service) => (
              <a
                key={service.name}
                href={service.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col justify-between gap-1 rounded-2xl border border-brand/15 bg-white p-5 shadow-sm transition-colors hover:border-brand sm:flex-row sm:items-center"
              >
                <div>
                  <p className="font-bold text-royal">{service.name} ↗</p>
                  <p className="text-sm text-gray-600">{service.detail}</p>
                </div>
                <p className="shrink-0 text-sm font-black text-brand">{service.contact}</p>
              </a>
            ))}
          </div>
        </section>

        <section className="mt-12 rounded-3xl bg-royal p-8 text-center">
          <h2 className="font-display text-xl font-bold text-white">
            Worried about someone else?
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-brand-soft">
            GamCare offers dedicated support for friends and family affected by
            someone else&apos;s gambling. Call the National Gambling Helpline free on{" "}
            <span className="font-bold text-white">0808 8020 133</span> — it&apos;s
            open 24 hours a day, every day of the year.
          </p>
        </section>
      </div>
    </>
  );
}
