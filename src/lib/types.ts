/** Legal entity responsible for personal data (shown in the privacy policy). */
export interface DataController {
  legalName: string;
  /** Full postal address including country. */
  address: string;
  /** Company registration number; leave empty if there is none. */
  registrationNumber: string;
  /** Monitored inbox for privacy requests. */
  privacyEmail: string;
}

export interface SiteInfo {
  name: string;
  domain: string;
  url: string;
  tagline: string;
  description: string;
  email: string;
  lastUpdated: string;
  privacyLastUpdated: string;
  controller: DataController;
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
