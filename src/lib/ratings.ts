/**
 * Position-based rating helpers.
 * `order` is the 1-based index in the displayed list (index + 1).
 */

export type RatingDevice = "desktop" | "mobile";

/**
 * Score out of 10, stepping down by 0.1 from a device-specific start,
 * floored at 9.5.
 * Desktop: 10.0 → 9.5 · Mobile: 9.9 → 9.5
 */
export function calculateRating(
  order: number,
  device: RatingDevice = "desktop"
): number {
  const start = device === "desktop" ? 10 : 9.9;
  const raw = start - (order - 1) * 0.1;
  return Math.max(9.5, Math.round(raw * 10) / 10);
}

/** Star count from list position. */
export function calculateStars(order: number): number {
  if (order <= 3) return 5;
  if (order <= 7) return 4.5;
  return 4;
}

/** Rank badge label for the top positions. */
export function getRankBadge(order: number): string | null {
  if (order === 1) return "Top Rated";
  if (order === 2) return "Editor's Choice";
  if (order === 3) return "Popular Pick";
  return null;
}

export function getBrandMetrics(order: number) {
  return {
    order,
    stars: calculateStars(order),
    ratingDesktop: calculateRating(order, "desktop"),
    ratingMobile: calculateRating(order, "mobile"),
    badge: getRankBadge(order),
  };
}
