import type { Metadata } from "next";
import { BrandStrip } from "@/components/brands/BrandStrip";
import { site } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with the Best Casino Choices UK editorial team about reviews, corrections, partnerships or anything else.",
};

const reasons = [
  {
    title: "Corrections & updates",
    text: "Spotted an offer that has changed or a detail that's out of date? Tell us and we'll verify and update it, usually within 48 hours.",
    email: `corrections@${site.domain}`,
  },
  {
    title: "Review feedback",
    text: "Disagree with a rating or had a different experience at a casino we cover? Your reports feed directly into our monthly re-checks.",
    email: `reviews@${site.domain}`,
  },
  {
    title: "Partnerships",
    text: "Operators and studios can reach our commercial team here. Note: commercial relationships never influence ratings or rankings.",
    email: `partners@${site.domain}`,
  },
  {
    title: "Everything else",
    text: "Press, general questions, or anything that doesn't fit above.",
    email: site.email,
  },
];

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="max-w-3xl">
        <h1 className="font-display text-3xl font-bold text-royal sm:text-4xl">
          Contact Us
        </h1>
        <p className="mt-2 text-sm text-gray-600">
          We read every message and aim to reply within two working days.
        </p>
      </div>

      <div className="mt-5">
        <BrandStrip />
      </div>

      <div className="mt-12 grid max-w-5xl gap-5 sm:grid-cols-2">
        {reasons.map((reason) => (
          <div
            key={reason.title}
            className="flex flex-col rounded-2xl border border-brand/15 bg-white p-6 shadow-sm"
          >
            <h2 className="font-display text-lg font-bold text-royal">{reason.title}</h2>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">
              {reason.text}
            </p>
            <a
              href={`mailto:${reason.email}`}
              className="mt-4 inline-block break-all text-sm font-bold text-brand hover:underline"
            >
              {reason.email}
            </a>
          </div>
        ))}
      </div>

      <div className="mt-10 max-w-5xl rounded-3xl bg-royal-deep p-8 text-center">
        <h2 className="font-display text-xl font-bold text-white">
          Need gambling support instead?
        </h2>
        <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-brand-soft">
          We are a comparison website and cannot provide gambling support
          directly. For free, confidential help 24/7, call the National Gambling
          Helpline on <span className="font-bold text-white">0808 8020 133</span>{" "}
          or visit{" "}
          <a
            href="https://www.gambleaware.org"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-white underline"
          >
            BeGambleAware.org
          </a>
          .
        </p>
      </div>
    </div>
  );
}
