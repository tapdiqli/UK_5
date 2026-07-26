import type { Metadata } from "next";
import Link from "next/link";
import { TopBrandRow } from "@/components/brands/TopBrandRow";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getTopBrands, site } from "@/lib/data";

export const metadata: Metadata = {
  title: "Best UK Online Casinos 2026 — Compared & Rated",
  description:
    "Compare the best UK Gambling Commission licensed online casinos of 2026. Independent ratings, transparent bonus terms and responsible gambling guidance. 18+.",
};

const trustPoints = [
  {
    title: "UKGC licensed only",
    text: "Every casino we list holds an active licence from the UK Gambling Commission — no exceptions.",
  },
  {
    title: "Tested by real players",
    text: "We sign up, explore the lobby and try games with our own accounts before any casino earns a place on our list.",
  },
  {
    title: "Transparent terms",
    text: "Wagering requirements and significant terms are shown next to every single offer.",
  },
  {
    title: "Safer gambling first",
    text: "We check every operator's spend limits, time-outs and self-exclusion tools before recommending it.",
  },
];

const faqs = [
  {
    q: "Are these casinos legal in the UK?",
    a: "Yes. Every casino featured on this site is licensed and regulated by the UK Gambling Commission, which means it must meet strict standards for player protection, fair games and account security.",
  },
  {
    q: "How do you make money?",
    a: "We are an affiliate website: if you join a casino through one of our links, we may receive a commission from the operator at no cost to you. Commissions never affect our ratings, which follow our published review methodology.",
  },
  {
    q: "What does a wagering requirement mean?",
    a: "A wagering requirement is the number of times you must play through a bonus before bonus funds convert to cash. For example, a £100 bonus with 35x wagering requires £3,500 of play. We display this figure next to every offer.",
  },
  {
    q: "How can I gamble more safely?",
    a: "Set a spend limit before you play, treat gambling as entertainment rather than income, and take regular breaks. If gambling stops being fun, free confidential support is available from GambleAware on 0808 8020 133, and GAMSTOP lets you self-exclude from all UK-licensed sites.",
  },
  {
    q: "Who can use the casinos on this site?",
    a: "Only players aged 18 or over who are located in the United Kingdom. Underage gambling is illegal. Every operator we feature must verify your age and identity as part of UK Gambling Commission rules.",
  },
  {
    q: "How are the casinos ranked?",
    a: "Our list order reflects our editorial review against published criteria such as bonus fairness, games, user experience, support and safer gambling tools. The score and stars shown next to each brand are based on its position in that list — see How We Rate for the full methodology.",
  },
  {
    q: "Do free spins and bonuses have terms attached?",
    a: "Yes. Almost every welcome offer carries wagering requirements, game restrictions and an expiry window. We show the significant terms next to each offer on this site, but you should always read the operator's full terms before claiming anything.",
  },
];

export default function HomePage() {
  const topBrands = getTopBrands(4);

  return (
    <>
      {/* Hero with above-the-fold brand list */}
      <section className="bg-gradient-to-b from-royal-deep via-royal to-brand pb-14">
        <div className="mx-auto max-w-5xl px-4 pt-8 text-center sm:px-6">
          <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">
            The Best UK Online Casinos of 2026
          </h1>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-brand-soft sm:text-base">
            Independently tested and rated. UK Gambling Commission licensed only.
            Last updated{" "}
            {new Date(site.lastUpdated).toLocaleDateString("en-GB", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
            .
          </p>

          <ol className="mt-6 space-y-4 text-left">
            {topBrands.map((brand, i) => (
              <TopBrandRow key={brand.id} brand={brand} rank={i + 1} />
            ))}
          </ol>
        </div>
      </section>

      {/* Trust section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <SectionHeading
          eyebrow="Why trust us"
          title="Reviews you can actually rely on"
          subtitle="We are an independent comparison site, and we hold every casino to the same published standard."
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {trustPoints.map((point) => (
            <div
              key={point.title}
              className="rounded-2xl border border-brand/15 bg-brand-faint p-6"
            >
              <div className="mb-3 h-1.5 w-10 rounded-full bg-gradient-to-r from-royal to-brand" />
              <h3 className="font-display text-lg font-bold text-royal">{point.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">{point.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-gray-500">
          Read our full{" "}
          <Link href="/how-we-rate" className="font-semibold text-brand hover:underline">
            review methodology
          </Link>{" "}
          to see exactly how ratings are calculated.
        </p>
      </section>

      {/* Responsible gambling banner */}
      <section className="bg-royal">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 py-12 text-center sm:px-6 lg:flex-row lg:text-left">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-4 border-brand-soft text-xl font-black text-white">
            18+
          </div>
          <div className="flex-1">
            <h2 className="font-display text-2xl font-bold text-white">
              Play for fun, not to win back losses
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-brand-soft">
              Gambling should always be entertainment. Set spend limits, take
              breaks, and never chase losses. If it stops being fun, free and
              confidential help is one call away on 0808 8020 133.
            </p>
          </div>
          <Link
            href="/responsible-gaming"
            className="shrink-0 rounded-full bg-white px-7 py-3 text-sm font-bold text-royal transition-colors hover:bg-brand-soft"
          >
            Responsible Gaming Guide
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <SectionHeading eyebrow="Good to know" title="Frequently asked questions" />
        <div className="mt-8 space-y-4">
          {faqs.map((faq) => (
            <details
              key={faq.q}
              className="group rounded-2xl border border-brand/20 bg-white p-5 open:bg-brand-faint"
            >
              <summary className="cursor-pointer list-none font-semibold text-royal marker:hidden">
                <span className="mr-2 text-brand transition-transform group-open:rotate-90">
                  ▸
                </span>
                {faq.q}
              </summary>
              <p className="mt-3 pl-6 text-sm leading-relaxed text-gray-600">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
