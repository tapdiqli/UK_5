"use client";

import { useSyncExternalStore } from "react";
import { subscribeToConsent } from "@/lib/consent";
import { buildPartnerUrl } from "@/lib/tracking";

/**
 * Outbound partner URL, with the captured click id appended while the visitor
 * consents to it. Updates immediately when consent is given or withdrawn.
 */
export function usePartnerUrl(partnerUrl: string): string {
  return useSyncExternalStore(
    subscribeToConsent,
    () => buildPartnerUrl(partnerUrl),
    () => partnerUrl
  );
}
