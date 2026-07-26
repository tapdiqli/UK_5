"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "bccuk_age_verified";

export function AgeGate() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (window.localStorage.getItem(STORAGE_KEY) !== "1") {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  useEffect(() => {
    if (!visible) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [visible]);

  function confirmAge() {
    try {
      window.localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // ignore
    }
    setVisible(false);
  }

  function leaveSite() {
    window.location.href = "https://www.begambleaware.org/";
  }

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-royal-deep/85 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="age-gate-title"
      aria-describedby="age-gate-desc"
    >
      <div className="w-full max-w-md rounded-3xl border border-brand/30 bg-gradient-to-b from-royal to-royal-deep p-8 text-center shadow-2xl shadow-brand/20">
        {/* 18+ chip */}
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-brand to-royal shadow-lg shadow-brand/40 ring-4 ring-brand-soft/40">
          <div className="flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-full border-2 border-dashed border-white/50 bg-royal-deep">
            <span className="font-display text-2xl font-black tracking-tight text-white">
              18+
            </span>
          </div>
        </div>

        <h2
          id="age-gate-title"
          className="mt-6 font-display text-2xl font-bold text-white sm:text-3xl"
        >
          Ready to Compare Responsibly?
        </h2>
        <p id="age-gate-desc" className="mt-3 text-sm leading-relaxed text-brand-soft">
          You must be 18 or older to use this UK casino comparison website.
          Please confirm your age to continue.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={confirmAge}
            className="flex-1 rounded-full bg-brand px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand/40 transition-colors hover:bg-white hover:text-royal"
          >
            I&apos;m Over 18 →
          </button>
          <button
            type="button"
            onClick={leaveSite}
            className="flex-1 rounded-full border-2 border-brand-soft/40 bg-transparent px-5 py-3.5 text-sm font-bold text-brand-soft transition-colors hover:border-white hover:text-white"
          >
            Leave Site
          </button>
        </div>

        <p className="mt-5 text-[11px] leading-snug text-brand-soft/80">
          By entering you confirm you are of legal age in the UK. Gambling can be
          addictive — please play responsibly.{" "}
          <a
            href="https://www.begambleaware.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-white"
          >
            BeGambleAware.org
          </a>
        </p>
      </div>
    </div>
  );
}
