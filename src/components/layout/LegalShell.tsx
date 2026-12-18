import { site } from "@/lib/data";

export function LegalShell({
  title,
  lastUpdated = site.lastUpdated,
  children,
}: {
  title: string;
  lastUpdated?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-bold text-royal">{title}</h1>
      <p className="mt-2 text-sm text-gray-500">
        Last updated:{" "}
        {new Date(lastUpdated).toLocaleDateString("en-GB", {
          day: "numeric",
          month: "long",
          year: "numeric",
        })}
      </p>
      <div className="mt-8 space-y-8 text-sm leading-relaxed text-gray-700 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-royal [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5 [&_p]:mt-3 [&_ul]:mt-3">
        {children}
      </div>
    </div>
  );
}
