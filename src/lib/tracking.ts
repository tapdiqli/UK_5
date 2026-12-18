import { getConsent } from "@/lib/consent";
import { CLICK_ID_TRACKING } from "@/lib/features";

const STORAGE_KEY = "bccuk_gclid";

/** Click-ID query keys we capture and forward. */
const CLICK_ID_KEYS = ["gclid", "gbraid", "wbraid", "msclkid"] as const;

export type ClickIdKey = (typeof CLICK_ID_KEYS)[number];
export function appendClickId(
  partnerUrl: string,
  clickId: string | null,
  key: ClickIdKey = "gclid"
): string {
  if (!partnerUrl || partnerUrl === "#") return partnerUrl;
  if (!clickId) return partnerUrl;

  if (partnerUrl.includes("[tracking-subid]")) {
    return partnerUrl.split("[tracking-subid]").join(encodeURIComponent(clickId));
  }

    return `${partnerUrl}${encodeURIComponent(clickId)}`;

}

/** Read click ids from the current page query string. */
export function readClickIdsFromLocation(): Partial<Record<ClickIdKey, string>> {
  if (typeof window === "undefined") return {};
  const params = new URLSearchParams(window.location.search);
  const found: Partial<Record<ClickIdKey, string>> = {};
  for (const key of CLICK_ID_KEYS) {
    const value = params.get(key);
    if (value) found[key] = value;
  }
  return found;
}

export function persistClickIds(ids: Partial<Record<ClickIdKey, string>>): void {
  if (typeof window === "undefined" || Object.keys(ids).length === 0) return;
  try {
    const existing = getStoredClickIds();
    const merged = { ...existing, ...ids };
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
  } catch {
    // Ignore storage failures (private mode, etc.)
  }
}

export function getStoredClickIds(): Partial<Record<ClickIdKey, string>> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Partial<Record<ClickIdKey, string>>;
  } catch {
    return {};
  }
}

/** Prefer gclid, then other known click ids. Null unless the visitor consented. */
export function getPrimaryClickId(): { key: ClickIdKey; value: string } | null {
  if (!CLICK_ID_TRACKING || getConsent() !== "accepted") return null;
  const ids = { ...getStoredClickIds(), ...readClickIdsFromLocation() };
  for (const key of CLICK_ID_KEYS) {
    const value = ids[key];
    if (value) return { key, value };
  }
  return null;
}

/**
 * Click ids seen before the visitor made a choice. Held in memory only, so
 * nothing is written to the device without consent.
 */
let pendingClickIds: Partial<Record<ClickIdKey, string>> = {};

/** Read click ids from the URL; store them only if consent has been given. */
export function captureClickIds(): void {
  pendingClickIds = { ...pendingClickIds, ...readClickIdsFromLocation() };
  applyConsentToClickIds();
}

/** Store or erase click ids to match the current consent choice. */
export function applyConsentToClickIds(): void {
  if (typeof window === "undefined") return;
  const consent = CLICK_ID_TRACKING ? getConsent() : "essential";
  if (consent === "accepted") {
    persistClickIds(pendingClickIds);
    return;
  }
  if (consent === "essential") pendingClickIds = {};
  try {
    window.sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage failures (private mode, etc.)
  }
}

/** Build the final outbound partner URL with any stored click id. */
export function buildPartnerUrl(partnerUrl: string): string {
  const click = getPrimaryClickId();
  if (!click) return partnerUrl;
  return appendClickId(partnerUrl, click.value, click.key);
}
