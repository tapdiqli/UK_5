"use client";

import { useEffect } from "react";
import { captureClickIds } from "@/lib/tracking";

/** Captures gclid / click ids from the landing URL into sessionStorage. */
export function GclidCapture() {
  useEffect(() => {
    captureClickIds();
  }, []);

  return null;
}
