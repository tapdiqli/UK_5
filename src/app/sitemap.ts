import type { MetadataRoute } from "next";
import { site } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(site.lastUpdated);

  return [
    "",
    "/blog",
    "/how-we-rate",
    "/responsible-gaming",
    "/about",
    "/contact",
    "/terms-and-conditions",
    "/privacy-policy",
  ].map((path) => ({
    url: `${site.url}${path}`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.7,
  }));
}
