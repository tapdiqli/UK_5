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
  monogram: string;
  /** Optional path under /public, e.g. /logos/lottogo.png */
  logo?: string;
  logoFrom: string;
  logoTo: string;
  tagline: string;
  rating: number;
  welcomeOffer: string;
  offerTerms: string;
  wagering: string;
  minDeposit: string;
  highlight: string;
  rtp: string;
  gamesCount: string;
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
