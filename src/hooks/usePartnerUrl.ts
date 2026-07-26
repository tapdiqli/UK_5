"use client";

import { useEffect, useState } from "react";
import { appendClickId, getPrimaryClickId } from "@/lib/tracking";

/**
 * Tracks an outbound partner URL and keeps any captured gclid (or other
 * click id) appended for the lifetime of the session.
 *
 *   const [linkUrl, setLinkUrl] = useState(partnerUrl);
 *   setLinkUrl(appendClickId(partnerUrl, gclid));
 */
export function usePartnerUrl(partnerUrl: string): string {
  const [linkUrl, setLinkUrl] = useState(partnerUrl);

  useEffect(() => {
    const click = getPrimaryClickId();
    if (!click) {
      setLinkUrl(partnerUrl);
      return;
    }
    setLinkUrl(appendClickId(partnerUrl, click.value, click.key));
  }, [partnerUrl]);

  return linkUrl;
}
