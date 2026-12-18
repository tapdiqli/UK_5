"use client";

import { useEffect } from "react";
import { subscribeToConsent } from "@/lib/consent";
import { applyConsentToClickIds, captureClickIds } from "@/lib/tracking";

/** Captures ad click ids from the landing URL, storing them only with consent. */
export function GclidCapture() {
  useEffect(() => {
    captureClickIds();
    return subscribeToConsent(applyConsentToClickIds);
  }, []);

  return null;
}
