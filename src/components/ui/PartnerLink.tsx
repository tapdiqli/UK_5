"use client";

import type { ReactNode } from "react";
import { usePartnerUrl } from "@/hooks/usePartnerUrl";

/**
 * Outbound partner link with persistent gclid / click-id tracking.
 * Use this to wrap entire brand cards (and any standalone CTAs).
 */
export function PartnerLink({
  href,
  brandName,
  className = "",
  children,
}: {
  href: string;
  brandName: string;
  className?: string;
  children: ReactNode;
}) {
  const linkUrl = usePartnerUrl(href);

  return (
    <a
      href={linkUrl}
      rel="sponsored nofollow noopener"
      target="_blank"
      aria-label={`Visit ${brandName} (18+, T&Cs apply)`}
      className={className}
    >
      {children}
    </a>
  );
}
