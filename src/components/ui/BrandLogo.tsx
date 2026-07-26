import Image from "next/image";
import type { Brand } from "@/lib/types";

const sizes = {
  sm: "h-10 w-10 text-sm rounded-lg",
  md: "h-14 w-14 text-lg rounded-xl",
  lg: "h-20 w-20 text-2xl rounded-2xl",
  /** Brand card logo: mobile 170×80 · desktop 180×90 */
  card: "h-[80px] w-[170px] text-2xl rounded-xl md:h-[90px] md:w-[180px]",
} as const;

const pixelSizes = {
  sm: { w: 40, h: 40 },
  md: { w: 56, h: 56 },
  lg: { w: 80, h: 80 },
  card: { w: 180, h: 90 },
} as const;

export function BrandLogo({
  brand,
  size = "md",
}: {
  brand: Pick<Brand, "name" | "monogram" | "logoFrom" | "logoTo" | "logo">;
  size?: keyof typeof sizes;
}) {
  if (brand.logo) {
    return (
      <div
        className={`relative flex shrink-0 items-center justify-center overflow-hidden bg-white shadow-md ${sizes[size]}`}
      >
        <Image
          src={brand.logo}
          alt={`${brand.name} logo`}
          width={pixelSizes[size].w}
          height={pixelSizes[size].h}
          className="h-full w-full object-contain p-1"
          unoptimized
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden
      className={`flex shrink-0 items-center justify-center font-bold tracking-tight text-white shadow-md ${sizes[size]}`}
      style={{
        background: `linear-gradient(135deg, ${brand.logoFrom}, ${brand.logoTo})`,
      }}
    >
      {brand.monogram}
    </div>
  );
}
