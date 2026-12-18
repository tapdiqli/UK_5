/**
 * Store ad click ids (with consent) and append them to partner links.
 *
 * Off because the current partner URLs are plain homepages, and appending an id
 * to them produces 404s. Turn on only once src/data/data.json has affiliate URLs
 * that accept a sub-id. This also restores the consent panel, the footer's Cookie
 * Settings button and the matching privacy policy text; update
 * privacyLastUpdated in data.json at the same time.
 */
export const CLICK_ID_TRACKING: boolean = false;
