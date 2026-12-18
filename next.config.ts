import type { NextConfig } from "next";
import data from "./src/data/data.json";

// Never let a production deployment go live with an unidentified data controller.
const { legalName, address, privacyEmail } = data.site.controller;
if (process.env.VERCEL_ENV === "production" && !(legalName && address && privacyEmail)) {
  throw new Error(
    "Fill in site.controller (legalName, address, privacyEmail) in src/data/data.json before deploying to production."
  );
}

const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
