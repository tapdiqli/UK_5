import Link from "next/link";
import { MobileNav } from "@/components/layout/MobileNav";
import { SiteLogo } from "@/components/ui/SiteLogo";
import { site } from "@/lib/data";

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/blog", label: "Blog" },
  { href: "/how-we-rate", label: "How We Rate" },
  { href: "/responsible-gaming", label: "Responsible Gaming" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export function Header() {
  return (
    <header className="sticky top-0 z-50">
      {/* Compliance strip — always visible */}
      <div className="bg-royal-deep px-4 py-1.5 text-center text-[11px] font-semibold tracking-wide text-brand-soft">
        Reserved for adults (18+). Play thoughtfully and in moderation — always keep a healthy
        distance from the game.{" "}
        <a
          href="https://www.gambleaware.org"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white underline underline-offset-2 hover:text-brand-soft"
        >
          BeGambleAware.org
        </a>
      </div>

      <div className="border-b border-brand/20 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="flex items-center" aria-label={site.name}>
            <SiteLogo className="h-9 w-auto max-w-[220px] sm:max-w-[260px]" />
          </Link>

          <nav className="hidden items-center gap-5 lg:flex" aria-label="Main navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-gray-700 transition-colors hover:text-royal"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <MobileNav links={navLinks} />
        </div>
      </div>
    </header>
  );
}
