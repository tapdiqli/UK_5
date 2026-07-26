import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center px-4 py-24 text-center">
      <p className="font-display text-7xl font-bold text-brand-soft">404</p>
      <h1 className="mt-3 font-display text-2xl font-bold text-royal">
        This page doesn&apos;t exist
      </h1>
      <p className="mt-2 max-w-md text-sm text-gray-600">
        The page you&apos;re looking for may have been moved or removed. Head back
        to our homepage to see the current top-rated UK casinos.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-full bg-royal px-7 py-3 text-sm font-bold text-white hover:bg-royal-dark"
      >
        Back to Home
      </Link>
    </div>
  );
}
