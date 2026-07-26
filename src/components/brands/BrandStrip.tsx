import { BrandLogo } from "@/components/ui/BrandLogo";
import { CtaButton } from "@/components/ui/CtaButton";
import { PartnerLink } from "@/components/ui/PartnerLink";
import { getTopBrands } from "@/lib/data";

/**
 * Slim band of top partner brands. Each card is a single outbound `<a>`
 * with gclid tracking applied client-side.
 */
export function BrandStrip({ count = 4 }: { count?: number }) {
  const top = getTopBrands(count);
  return (
    <div className="rounded-2xl border border-brand/20 bg-white/90 p-3 shadow-md backdrop-blur">
      <p className="px-1 pb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-brand">
        Our top-rated partners
      </p>
      <ul className="grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
        {top.map((brand) => (
          <li key={brand.id}>
            <PartnerLink
              href={brand.url}
              brandName={brand.name}
              className="group flex items-center gap-3 rounded-xl bg-brand-faint p-2.5 transition-shadow hover:shadow-md"
            >
              <BrandLogo brand={brand} size="sm" />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold text-royal">{brand.name}</p>
                <p className="text-[11px] leading-snug text-gray-600">
                  {brand.welcomeOffer}
                </p>
              </div>
              <CtaButton label="Visit" className="!px-3.5 !py-1.5 !text-[11px]" />
            </PartnerLink>
          </li>
        ))}
      </ul>
      <p className="px-1 pt-2 text-[10px] text-gray-400">
        18+. New UK customers only. Wagering requirements and full T&Cs apply.
      </p>
    </div>
  );
}
