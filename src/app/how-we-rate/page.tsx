import type { Metadata } from "next";
import Link from "next/link";
import { BrandStrip } from "@/components/brands/BrandStrip";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "How We Rate Casinos — Our Review Methodology",
  description:
    "The exact criteria and weightings behind every casino rating on Best Casino Choices UK: bonus fairness, games, user experience, support and safer gambling tools.",
};

const criteria = [
  {
    weight: "25%",
    title: "Bonus fairness",
    text: "We score the real value of offers, not the headline. Wagering requirements, game weightings, expiry windows and win caps are all factored in. A smaller bonus with fair terms outscores a big one wrapped in restrictions.",
  },
  {
    weight: "25%",
    title: "User experience",
    text: "We assess how easy the site is to navigate on desktop and mobile, how clearly offers are explained, and whether account tools are straightforward to find and use.",
  },
  {
    weight: "20%",
    title: "Games & software",
    text: "Library size, studio variety, live casino quality and published RTP levels. We check that games come from licensed, independently tested suppliers.",
  },
  {
    weight: "15%",
    title: "Safer gambling tools",
    text: "Spend limits, time-outs, reality checks and self-exclusion must be easy to find and activate. Operators that bury these tools lose points regardless of how good everything else is.",
  },
  {
    weight: "15%",
    title: "Support & reputation",
    text: "We contact support anonymously with real questions and measure response quality. We also review complaint patterns and regulatory history with the Gambling Commission.",
  },
];

export default function HowWeRatePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="max-w-3xl">
        <h1 className="font-display text-3xl font-bold text-royal sm:text-4xl">
          How We Rate Casinos
        </h1>
        <p className="mt-2 text-sm text-gray-600">
          Every rating on this site follows the same five-part methodology,
          applied by reviewers who test each casino with real accounts.
        </p>
      </div>

      <div className="mt-5">
        <BrandStrip />
      </div>

      <section className="mt-12 max-w-4xl">
        <SectionHeading eyebrow="The scorecard" title="Five criteria, one standard" align="left" />
        <div className="mt-8 space-y-4">
          {criteria.map((item) => (
            <div
              key={item.title}
              className="flex flex-col gap-4 rounded-2xl border border-brand/15 bg-white p-6 shadow-sm sm:flex-row"
            >
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-royal to-brand font-display text-lg font-bold text-white">
                {item.weight}
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-royal">{item.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-gray-600">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12 max-w-4xl rounded-2xl border border-brand/15 bg-brand-faint p-6">
        <h2 className="font-display text-xl font-bold text-royal">
          How list scores are shown
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-gray-600">
          On our comparison lists, the score and star rating for each brand are
          based on its position in the displayed order (1st, 2nd, 3rd…), not on a
          separate hidden score. Scores step from 10.0 down to 9.5 in 0.1
          increments (desktop starts at 10.0; mobile at 9.9). Stars: positions 1–3
          show 5 stars, 4–7 show 4.5, and the rest show 4.
        </p>
      </section>

      <section className="mt-8 max-w-4xl rounded-3xl bg-royal-deep p-8">
        <h2 className="font-display text-2xl font-bold text-white">
          Our independence, in plain terms
        </h2>
        <div className="mt-4 space-y-3 text-sm leading-relaxed text-brand-soft">
          <p>
            We earn commission from some casinos when you join through our links.
            This is how the site is funded, and it never changes a score: ratings
            are locked before commercial conversations happen, and casinos cannot
            pay to improve their position.
          </p>
          <p>
            We only list operators licensed by the UK Gambling Commission. If a
            casino loses its licence, receives serious regulatory action, or fails
            one of our re-tests, it is removed from the site — several have been.
          </p>
          <p>
            Rankings are re-checked monthly. Questions about a rating?{" "}
            <Link href="/contact" className="font-semibold text-white underline">
              Contact us
            </Link>{" "}
            and a reviewer will reply.
          </p>
        </div>
      </section>
    </div>
  );
}
