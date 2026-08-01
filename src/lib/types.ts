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
