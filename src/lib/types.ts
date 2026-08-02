export interface SiteInfo {
  name: string;
  domain: string;
  url: string;
  tagline: string;
  description: string;
  email: string;
  lastUpdated: string;
}

export interface Brand {
  id: number;
  slug: string;
  name: string;
  /** Short editorial verdict shown next to the brand instead of offer copy. */
  review: string;
  tagline: string;
  rating: number;
  highlight: string;
  established: number;
  isNew: boolean;
  license: string;
  features: string[];
  pros: string[];
  cons: string[];
  description: string;
  url: string;
}

export interface SiteData {
  site: SiteInfo;
  brands: Brand[];
}
