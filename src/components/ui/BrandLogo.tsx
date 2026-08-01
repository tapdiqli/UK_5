import type { Brand } from "@/lib/types";

const sizes = {
  sm: "h-10 w-10 rounded-lg",
  md: "h-14 w-14 rounded-xl",
  lg: "h-20 w-20 rounded-2xl",
  /** Brand card logo: mobile 170×80 · desktop 180×90 */
  card: "h-[80px] w-[170px] rounded-xl md:h-[90px] md:w-[180px]",
} as const;

interface Sky {
  /** Radial night-sky gradient stops */
  sky0: string;
  sky1: string;
  /** Per-brand tint for the inner halo and letter shadow */
  tint: string;
}

/**
 * Celestial night-sky palettes. Gold line-work is shared across the system;
 * each brand gets its own nebula hue.
 */
const SKIES: Sky[] = [
  { sky0: "#2C2260", sky1: "#141034", tint: "#9180E0" }, // indigo
  { sky0: "#3D1F55", sky1: "#1D0F2C", tint: "#C48BDE" }, // plum
  { sky0: "#1D2C5C", sky1: "#0D142F", tint: "#7FA3E0" }, // midnight blue
  { sky0: "#4A1E3C", sky1: "#260E1E", tint: "#DE8BB0" }, // deep wine
];

const GOLD = "#DDBE72";
const PARCHMENT = "#F2E7C9";
const SERIF = "Georgia, 'Times New Roman', serif";

function skyFor(seed: number): Sky {
  return SKIES[Math.abs(Math.trunc(seed)) % SKIES.length];
}

/** Four-point sparkle star. */
function sparkle(x: number, y: number, r: number): string {
  const w = r * 0.28;
  return [
    `M${x} ${y - r}`,
    `L${x + w} ${y - w}`,
    `L${x + r} ${y}`,
    `L${x + w} ${y + w}`,
    `L${x} ${y + r}`,
    `L${x - w} ${y + w}`,
    `L${x - r} ${y}`,
    `L${x - w} ${y - w}`,
    "Z",
  ].join(" ");
}

/** Crescent moon drawn as an outer arc minus an inner arc. */
function Crescent({ x, y, r, fill }: { x: number; y: number; r: number; fill: string }) {
  const inner = r * 0.78;
  return (
    <path
      d={`M${x} ${y - r} A${r} ${r} 0 1 0 ${x + r * 0.9} ${y + r * 0.55} A${inner} ${inner} 0 1 1 ${x} ${y - r} Z`}
      fill={fill}
      opacity="0.9"
    />
  );
}

function StarField({ points }: { points: ReadonlyArray<readonly [number, number]> }) {
  return (
    <g fill={GOLD} opacity="0.85">
      {points.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="0.8" />
      ))}
    </g>
  );
}

function Monogram({ mono, sky, cx, cy }: { mono: string; sky: Sky; cx: number; cy: number }) {
  const fontSize = mono.length > 1 ? 26 : 34;
  return (
    <g fontFamily={SERIF} fontWeight="700" fontSize={fontSize} textAnchor="middle" letterSpacing="1.5">
      <text x={cx + 1.4} y={cy + 1.4} dominantBaseline="central" fill={sky.tint} opacity="0.85">
        {mono}
      </text>
      <text x={cx} y={cy} dominantBaseline="central" fill={PARCHMENT} stroke={GOLD} strokeWidth="0.3">
        {mono}
      </text>
    </g>
  );
}

function CelestialSquare({ mono, sky, gradId }: { mono: string; sky: Sky; gradId: string }) {
  return (
    <svg viewBox="0 0 96 96" className="h-full w-full" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={gradId} cx="50%" cy="38%" r="80%">
          <stop offset="0%" stopColor={sky.sky0} />
          <stop offset="100%" stopColor={sky.sky1} />
        </radialGradient>
      </defs>
      <rect width="96" height="96" fill={`url(#${gradId})`} />
      <StarField
        points={[
          [16, 22], [26, 74], [70, 80], [82, 30], [60, 14], [14, 52], [83, 58],
        ]}
      />
      {/* fine frame with corner stars */}
      <rect x="4" y="4" width="88" height="88" fill="none" stroke={GOLD} strokeWidth="0.9" />
      {(
        [
          [10, 10],
          [86, 10],
          [10, 86],
          [86, 86],
        ] as const
      ).map(([x, y], i) => (
        <path key={i} d={sparkle(x, y, 3.2)} fill={GOLD} />
      ))}
      {/* halo rings */}
      <circle cx="48" cy="48" r="26" fill="none" stroke={sky.tint} strokeWidth="0.7" opacity="0.8" />
      <circle cx="48" cy="48" r="31" fill="none" stroke={GOLD} strokeWidth="0.7" strokeDasharray="1.5 3.5" />
      <Crescent x={74} y={21} r={6.5} fill={GOLD} />
      <path d={sparkle(23, 30, 3)} fill={PARCHMENT} opacity="0.9" />
      <Monogram mono={mono} sky={sky} cx={48} cy={48} />
      {/* base ornament */}
      <g stroke={GOLD} strokeWidth="0.8">
        <line x1="34" y1="85" x2="44" y2="85" />
        <line x1="52" y1="85" x2="62" y2="85" />
      </g>
      <path d={sparkle(48, 85, 2.6)} fill={GOLD} />
    </svg>
  );
}

function CelestialWide({ mono, sky, gradId }: { mono: string; sky: Sky; gradId: string }) {
  return (
    <svg viewBox="0 0 180 90" className="h-full w-full" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={gradId} cx="50%" cy="38%" r="80%">
          <stop offset="0%" stopColor={sky.sky0} />
          <stop offset="100%" stopColor={sky.sky1} />
        </radialGradient>
      </defs>
      <rect width="180" height="90" fill={`url(#${gradId})`} />
      <StarField
        points={[
          [20, 20], [38, 70], [66, 12], [116, 76], [140, 16], [164, 46], [26, 46], [152, 68],
        ]}
      />
      <rect x="4" y="4" width="172" height="82" fill="none" stroke={GOLD} strokeWidth="0.9" />
      {(
        [
          [10, 10],
          [170, 10],
          [10, 80],
          [170, 80],
        ] as const
      ).map(([x, y], i) => (
        <path key={i} d={sparkle(x, y, 3.2)} fill={GOLD} />
      ))}
      <circle cx="90" cy="45" r="25" fill="none" stroke={sky.tint} strokeWidth="0.7" opacity="0.8" />
      <circle cx="90" cy="45" r="30" fill="none" stroke={GOLD} strokeWidth="0.7" strokeDasharray="1.5 3.5" />
      <Crescent x={148} y={24} r={6.5} fill={GOLD} />
      <path d={sparkle(32, 26, 3.2)} fill={PARCHMENT} opacity="0.9" />
      <Monogram mono={mono} sky={sky} cx={90} cy={45} />
      {/* flanking dotted rules with sparkle finials */}
      <g stroke={GOLD} strokeWidth="0.8" strokeDasharray="1 3">
        <line x1="24" y1="45" x2="52" y2="45" />
        <line x1="128" y1="45" x2="156" y2="45" />
      </g>
      <path d={sparkle(22, 45, 2.8)} fill={GOLD} />
      <path d={sparkle(158, 45, 2.8)} fill={GOLD} />
    </svg>
  );
}

/**
 * Brand mark — celestial tarot-card monogram: a gold-framed night sky with
 * halo rings, scattered stars and a crescent moon around the initials.
 * Purely generated; no image assets.
 */
export function BrandLogo({
  brand,
  size = "md",
}: {
  brand: Pick<Brand, "id" | "name">;
  size?: keyof typeof sizes;
}) {
  const sky = skyFor(brand.id);
  // Single-letter mark, always the first letter of the brand name.
  const mono = (brand.name.trim()[0] ?? "?").toUpperCase();
  const gradId = `bcc-sky-${Math.abs(Math.trunc(brand.id)) % SKIES.length}-${size === "card" ? "w" : "s"}`;
  return (
    <div
      aria-hidden
      className={`flex shrink-0 items-center justify-center overflow-hidden shadow-md ${sizes[size]}`}
    >
      {size === "card" ? (
        <CelestialWide mono={mono} sky={sky} gradId={gradId} />
      ) : (
        <CelestialSquare mono={mono} sky={sky} gradId={gradId} />
      )}
    </div>
  );
}
