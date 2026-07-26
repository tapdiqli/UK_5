import { BrandLogo } from "@/components/ui/BrandLogo";
import { CtaButton } from "@/components/ui/CtaButton";
import { PartnerLink } from "@/components/ui/PartnerLink";
import { RatingStars } from "@/components/ui/RatingStars";
import { getRankBadge } from "@/lib/ratings";
import type { Brand } from "@/lib/types";

/** Compact ranked row — entire card is one outbound `<a>`. */
export function TopBrandRow({ brand, rank }: { brand: Brand; rank: number }) {
  const badge = getRankBadge(rank);

  return (
    <li className="relative">
      {badge && (
        <span className="absolute -top-3 left-5 z-10 rounded-full bg-gradient-to-r from-royal to-brand px-3 py-1 text-[10px] font-black uppercase tracking-widest text-white">
          {badge}
        </span>
      )}
      <PartnerLink
        href={brand.url}
        brandName={brand.name}
        className="group block rounded-2xl border border-brand/20 bg-white p-4 shadow-sm transition-shadow hover:shadow-lg sm:p-5"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <span className="w-6 text-center text-lg font-black text-brand-soft">
              {rank}
            </span>
            <BrandLogo brand={brand} size="card" />
            <div>
              <h3 className="font-display text-lg font-bold text-royal">{brand.name}</h3>
              <RatingStars order={rank} className="block" />
            </div>
          </div>

          <div className="flex-1 sm:px-4 sm:text-center">
            <p className="text-sm font-bold text-gray-900">{brand.welcomeOffer}</p>
            <p className="mt-0.5 hidden text-xs text-gray-500 md:block">
              {brand.gamesCount} games · Wagering {brand.wagering}
            </p>
          </div>

          <div className="flex flex-col items-stretch sm:w-44 sm:items-center">
            <CtaButton className="w-full" />
          </div>
        </div>

        <p className="mt-3 hidden border-t border-brand/10 pt-2 text-[11px] leading-snug text-gray-400 md:block">
          {brand.offerTerms}
        </p>
      </PartnerLink>
    </li>
  );
}
