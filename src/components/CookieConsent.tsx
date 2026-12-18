"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import {
  type Consent,
  getConsent,
  onOpenCookieSettings,
  setConsent,
  subscribeToConsent,
} from "@/lib/consent";

export function CookieConsent() {
  // "unknown" during server rendering, so the panel never flashes on load.
  const consent = useSyncExternalStore<Consent | null | "unknown">(
    subscribeToConsent,
    getConsent,
    () => "unknown"
  );
  const [reopened, setReopened] = useState(false);

  useEffect(() => onOpenCookieSettings(() => setReopened(true)), []);

  if (consent === "unknown" || (consent && !reopened)) return null;

  function choose(value: Consent) {
    setConsent(value);
    setReopened(false);
  }

  function close() {
    // Closing without a choice counts as a refusal; otherwise keep the choice.
    if (consent) setReopened(false);
    else choose("essential");
  }

  const buttonClass =
    "rounded-xl bg-royal px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-royal-dark";

  return (
    <div
      className="pointer-events-none fixed bottom-4 left-4 z-[90] w-[min(100%-2rem,22rem)]"
      role="dialog"
      aria-labelledby="cookie-title"
      aria-describedby="cookie-desc"
    >
      <div className="pointer-events-auto rounded-2xl border border-brand/20 bg-white p-5 shadow-xl shadow-royal/15">
        <div className="flex items-start justify-between gap-3">
          <h2 id="cookie-title" className="font-display text-lg font-bold text-royal">
            Cookie Settings
          </h2>
          <button
            type="button"
            onClick={close}
            aria-label="Close cookie settings"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-royal/60 transition-colors hover:bg-brand-faint hover:text-royal"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <p id="cookie-desc" className="mt-2 text-sm leading-relaxed text-gray-600">
          If you arrived from an advert, may we store its click ID for this
          browser session and pass it to a casino when you follow a link to it, so
          the visit can be attributed? This is optional. We do not use analytics
          cookies. You can change your choice at any time under Cookie Settings in
          the footer. See our{" "}
          <Link href="/privacy-policy" className="font-semibold text-brand underline">
            Privacy Policy
          </Link>
          .
        </p>

        {consent && (
          <p className="mt-3 rounded-xl bg-brand-faint p-3 text-sm text-royal">
            Your current choice:{" "}
            <strong>{consent === "accepted" ? "Accepted" : "Rejected"}</strong>
          </p>
        )}

        <div className="mt-4 grid grid-cols-2 gap-2">
          <button type="button" onClick={() => choose("accepted")} className={buttonClass}>
            Accept
          </button>
          <button type="button" onClick={() => choose("essential")} className={buttonClass}>
            Reject
          </button>
        </div>
      </div>
    </div>
  );
}
