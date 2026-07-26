"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const STORAGE_KEY = "bccuk_cookie_consent";

type Consent = "accepted" | "essential" | null;

export function CookieConsent() {
  const [consent, setConsent] = useState<Consent>("accepted"); // hide until checked
  const [ready, setReady] = useState(false);
  const [showPrefs, setShowPrefs] = useState(false);
  const [analytics, setAnalytics] = useState(true);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY) as Consent | null;
      setConsent(stored === "accepted" || stored === "essential" ? stored : null);
    } catch {
      setConsent(null);
    }
    setReady(true);
  }, []);

  function save(value: "accepted" | "essential") {
    try {
      window.localStorage.setItem(STORAGE_KEY, value);
    } catch {
      // ignore
    }
    setConsent(value);
  }

  function acceptAll() {
    save("accepted");
  }

  function savePreferences() {
    save(analytics ? "accepted" : "essential");
  }

  if (!ready || consent) return null;

  return (
    <div
      className="pointer-events-none fixed bottom-4 left-4 z-[90] w-[min(100%-2rem,22rem)]"
      role="dialog"
      aria-labelledby="cookie-title"
      aria-describedby="cookie-desc"
    >
      <div className="pointer-events-auto rounded-2xl border border-brand/20 bg-white p-5 shadow-xl shadow-royal/15">
        <div className="flex items-start justify-between gap-3">
          <h2
            id="cookie-title"
            className="font-display text-lg font-bold text-royal"
          >
            Cookies Settings
          </h2>
          <button
            type="button"
            onClick={() => save("essential")}
            aria-label="Close cookie settings"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-royal/60 transition-colors hover:bg-brand-faint hover:text-royal"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <p id="cookie-desc" className="mt-2 text-sm leading-relaxed text-gray-600">
          We use cookies and similar technologies to help personalise content,
          measure traffic, and provide a better experience. By clicking accept,
          you agree to this, as outlined in our{" "}
          <Link href="/privacy-policy" className="font-semibold text-brand underline">
            Privacy Policy
          </Link>
          .
        </p>

        {showPrefs && (
          <div className="mt-4 rounded-xl bg-brand-faint p-3 text-left">
            <label className="flex cursor-pointer items-start gap-3 text-sm text-gray-700">
              <input
                type="checkbox"
                checked={analytics}
                onChange={(e) => setAnalytics(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-brand accent-royal"
              />
              <span>
                <span className="font-semibold text-royal">Analytics cookies</span>
                <span className="mt-0.5 block text-xs text-gray-500">
                  Help us understand which pages are useful. Essential cookies
                  always stay on.
                </span>
              </span>
            </label>
          </div>
        )}

        <div className="mt-4 grid grid-cols-2 gap-2">
          {showPrefs ? (
            <button
              type="button"
              onClick={savePreferences}
              className="col-span-2 rounded-xl bg-royal px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-royal-dark"
            >
              Save preferences
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={acceptAll}
                className="rounded-xl bg-royal px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-royal-dark"
              >
                Accept
              </button>
              <button
                type="button"
                onClick={() => setShowPrefs(true)}
                className="rounded-xl bg-brand-faint px-4 py-2.5 text-sm font-bold text-royal transition-colors hover:bg-brand-soft/40"
              >
                Preferences
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
