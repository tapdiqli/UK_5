import { calculateRating, calculateStars } from "@/lib/ratings";

function Star({ fill, uid }: { fill: number; uid: string }) {
  const id = `star-${uid}-${Math.round(fill * 100)}`;
  return (
    <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden>
      <defs>
        <linearGradient id={id}>
          <stop offset={`${fill * 100}%`} stopColor="#8B5CF6" />
          <stop offset={`${fill * 100}%`} stopColor="#DDD6FE" />
        </linearGradient>
      </defs>
      <path
        fill={`url(#${id})`}
        d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z"
      />
    </svg>
  );
}

/**
 * Stars + score derived from list position (order = index + 1).
 * Desktop and mobile scores are rendered separately (10.0 vs 9.9 start).
 */
export function RatingStars({
  order,
  showValue = true,
  className = "",
}: {
  order: number;
  showValue?: boolean;
  className?: string;
}) {
  const stars = calculateStars(order);
  const desktop = calculateRating(order, "desktop");
  const mobile = calculateRating(order, "mobile");

  return (
    <span
      className={`inline-flex items-center gap-1 ${className}`}
      aria-label={`Rated ${desktop} out of 10`}
    >
      <span className="flex gap-0.5">
        {[0, 1, 2, 3, 4].map((i) => (
          <Star key={i} uid={`${order}-${i}`} fill={Math.max(0, Math.min(1, stars - i))} />
        ))}
      </span>
      {showValue && (
        <>
          <span className="hidden text-sm font-semibold text-royal md:inline">
            {desktop.toFixed(1)}
          </span>
          <span className="text-sm font-semibold text-royal md:hidden">
            {mobile.toFixed(1)}
          </span>
        </>
      )}
    </span>
  );
}
