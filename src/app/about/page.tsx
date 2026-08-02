import type { Metadata } from "next";
import Link from "next/link";
import { BrandStrip } from "@/components/brands/BrandStrip";
import { site } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Who is behind Best Casino Choices UK, how the site is funded, and the editorial standards every review must meet.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="max-w-3xl">
        <h1 className="font-display text-3xl font-bold text-royal sm:text-4xl">
          About {site.name}
        </h1>
        <p className="mt-2 text-sm text-gray-600">
          An independent comparison site built by people who play at the casinos
          they review.
        </p>
      </div>

      <div className="mt-5">
        <BrandStrip />
      </div>

      <div className="mt-12 grid max-w-5xl gap-10 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-6 text-sm leading-relaxed text-gray-700 sm:text-base">
          <section>
            <h2 className="font-display text-2xl font-bold text-royal">Our mission</h2>
            <p className="mt-3">
              The UK online casino market is crowded, and headline bonuses are
              designed to look better than they are. {site.name} exists to cut
              through that: we test UK Gambling Commission licensed casinos with
              real player accounts, then publish what we find — the good and the
              bad — with the significant terms shown next to every offer.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-bold text-royal">How we&apos;re funded</h2>
            <p className="mt-3">
              We are an affiliate website. When you join a casino through a link on
              this site, the operator may pay us a commission. This costs you
              nothing and never affects a rating: our scores are set by the{" "}
              <Link href="/how-we-rate" className="font-semibold text-brand underline">
                published methodology
              </Link>{" "}
              before any commercial relationship is discussed, and no casino can
              pay for a better position.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-bold text-royal">Our editorial standards</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>We only feature operators licensed by the UK Gambling Commission.</li>
              <li>Every casino is tested with real money before it is listed.</li>
              <li>An honest editorial verdict appears next to every partner we list.</li>
              <li>Rankings are re-verified monthly; delisted operators are removed promptly.</li>
              <li>
                Safer gambling guidance is embedded across the site, and we link to
                free support services on every page.
              </li>
            </ul>
          </section>
          <section>
            <h2 className="font-display text-2xl font-bold text-royal">Who we are</h2>
            <p className="mt-3">
              Our small editorial team has worked across the UK gambling and
              consumer-review industries for over a decade. We are players first:
              everyone who writes for this site holds accounts at the casinos we
              cover and follows the same spend-limit advice we give our readers —
              you can read more about that approach in our{" "}
              <Link
                href="/responsible-gaming"
                className="font-semibold text-brand underline"
              >
                responsible gaming guide
              </Link>
              .
            </p>
          </section>
        </div>

        <aside className="space-y-4">
          <div className="rounded-2xl bg-brand-faint p-6">
            <h3 className="font-display font-bold text-royal">At a glance</h3>
            <dl className="mt-3 space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-gray-500">Founded</dt>
                <dd className="font-semibold text-royal">2024</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-500">Casinos reviewed</dt>
                <dd className="font-semibold text-royal">40+</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-500">Currently listed</dt>
                <dd className="font-semibold text-royal">4</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-500">Licence standard</dt>
                <dd className="font-semibold text-royal">UKGC only</dd>
              </div>
            </dl>
          </div>
          <div className="rounded-2xl bg-royal p-6 text-sm text-brand-soft">
            <h3 className="font-display font-bold text-white">Questions?</h3>
            <p className="mt-2 leading-relaxed">
              Spotted an out-of-date offer or disagree with a rating? We read every
              message.
            </p>
            <Link
              href="/contact"
              className="mt-4 inline-block rounded-full bg-white px-5 py-2 text-sm font-bold text-royal hover:bg-brand-soft"
            >
              Contact us
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
