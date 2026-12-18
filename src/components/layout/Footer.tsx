import Image from "next/image";
import Link from "next/link";
import { CookieSettingsButton } from "@/components/CookieSettingsButton";
import { SiteLogo } from "@/components/ui/SiteLogo";
import { site } from "@/lib/data";
import { CLICK_ID_TRACKING } from "@/lib/features";

const exploreLinks = [
  { href: "/", label: "Home" },
  { href: "/blog", label: "Blog" },
  { href: "/how-we-rate", label: "How We Rate" },
  { href: "/responsible-gaming", label: "Responsible Gaming" },
];

const companyLinks = [
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
  { href: "/terms-and-conditions", label: "Terms & Conditions" },
  { href: "/privacy-policy", label: "Privacy Policy" },
];

const helpOrgs = [
  { href: "https://www.gambleaware.org", label: "GambleAware" },
  { href: "https://www.gamstop.co.uk", label: "GAMSTOP" },
  { href: "https://www.gamcare.org.uk", label: "GamCare" },
  { href: "https://www.gamblingcommission.gov.uk", label: "Gambling Commission" },
];

/** Regulatory / safer-gambling signs shown in the footer. */
const footerSigns = [
  {
    name: "18+",
    src: "/footer-signs/18-plus.svg",
    href: "/responsible-gaming",
    width: 30,
    height: 30,
    external: false,
  },
  {
    name: "RAiG",
    src: "/footer-signs/raig.svg",
    href: "https://www.raig.org/news-press/news/raig-social-responsibility-audit/",
    width: 72,
    height: 28,
    external: true,
  },
  {
    name: "GAMSTOP",
    src: "/footer-signs/gamstop.svg",
    href: "https://www.gamstop.co.uk/",
    width: 100,
    height: 28,
    external: true,
  },
  {
    name: "GamCare",
    src: "/footer-signs/gamcare.svg",
    href: "https://www.gamcare.org.uk/",
    width: 110,
    height: 28,
    external: true,
  },
  {
    name: "BeGambleAware",
    src: "/footer-signs/begambleaware.png",
    href: "https://www.begambleaware.org/",
    width: 140,
    height: 20,
    external: true,
  },
  {
    name: "Gambling Therapy",
    src: "/footer-signs/gambling-therapy.svg",
    href: "https://www.gamblingtherapy.org/",
    width: 130,
    height: 28,
    external: true,
  },
] as const;

export function Footer() {
  return (
    <footer className="bg-royal-deep text-brand-soft">
      {/* Responsible gambling banner */}
      <div className="border-b border-white/10 bg-royal-dark">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-3 px-4 py-5 text-center sm:flex-row sm:justify-between sm:text-left">
          <p className="text-sm">
            <span className="mr-2 inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-white align-middle text-xs font-black text-white">
              18+
            </span>
            Gambling can be addictive. Set limits, and never bet more than you can
            afford to lose. Free, confidential help is available 24/7.
          </p>
          <a
            href="https://www.begambleaware.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 rounded-full bg-white px-5 py-2 text-sm font-bold text-royal hover:bg-brand-soft"
          >
            BeGambleAware.org
          </a>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div>
          <Link href="/" className="inline-flex items-center" aria-label={site.name}>
            <SiteLogo onDark className="h-10 w-auto max-w-[260px]" />
          </Link>
          <p className="mt-3 text-sm leading-relaxed">
            Independent comparison website for UK players aged 18 and over. We only
            feature casinos licensed by the UK Gambling Commission.
          </p>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-white">Explore</p>
          <ul className="mt-3 space-y-2 text-sm">
            {exploreLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-white">Company</p>
          <ul className="mt-3 space-y-2 text-sm">
            {companyLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
            {CLICK_ID_TRACKING && (
              <li>
                <CookieSettingsButton className="cursor-pointer hover:text-white" />
              </li>
            )}
          </ul>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-white">Get Help</p>
          <ul className="mt-3 space-y-2 text-sm">
            {helpOrgs.map((org) => (
              <li key={org.href}>
                <a
                  href={org.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  {org.label} ↗
                </a>
              </li>
            ))}
            <li className="pt-1 text-xs">
              National Gambling Helpline:{" "}
              <span className="font-semibold text-white">0808 8020 133</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Regulatory signs */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-4 px-4 py-6 sm:px-6">
          {footerSigns.map((sign) => {
            const img = (
              <Image
                src={sign.src}
                alt={sign.name}
                width={sign.width}
                height={sign.height}
                className="h-7 w-auto object-contain opacity-90 transition-opacity hover:opacity-100"
                unoptimized
              />
            );

            if (sign.external) {
              return (
                <a
                  key={sign.name}
                  href={sign.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={sign.name}
                  className="inline-flex items-center"
                >
                  {img}
                </a>
              );
            }

            return (
              <Link
                key={sign.name}
                href={sign.href}
                aria-label={sign.name}
                className="inline-flex items-center"
              >
                {img}
              </Link>
            );
          })}
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl space-y-3 px-4 py-6 text-xs leading-relaxed sm:px-6">
          <p>
            <strong className="text-white">Advertising disclosure:</strong>{" "}
            {site.name} is an independent affiliate comparison website. We may
            receive a commission when you visit a casino through links on this site,
            at no cost to you. Commissions never influence our ratings, which are
            based on our published review methodology. All offers are subject to the
            operator&apos;s full terms and conditions.
          </p>
          <p>
            All casinos featured on this website hold a licence from the UK Gambling
            Commission. All content is intended for UK adults aged 18 and over.
            Information is provided for general guidance and is checked regularly,
            but always confirm current terms on the operator&apos;s website before
            playing.
          </p>
          <p>
            © {new Date().getFullYear()} {site.domain}. All rights reserved. 18+ ·{" "}
            <a
              href="https://www.begambleaware.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-white"
            >
              BeGambleAware.org
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
