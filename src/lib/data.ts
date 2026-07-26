import rawData from "@/data/data.json";
import type { Brand, SiteData, SiteInfo } from "@/lib/types";

const data = rawData as SiteData;

export const site: SiteInfo = data.site;

/**
 * Brands in their explicit data.json order — position in this array
 * is the source of truth for rankings, scores and stars.
 */
export const brands: Brand[] = data.brands;

export function getTopBrands(count: number): Brand[] {
  return brands.slice(0, count);
}
