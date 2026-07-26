const variants = {
  solid:
    "bg-royal text-white group-hover:bg-royal-dark shadow-lg shadow-brand/30",
  violet:
    "bg-brand text-white group-hover:bg-royal shadow-lg shadow-brand/30",
  outline:
    "border-2 border-royal text-royal group-hover:bg-royal group-hover:text-white",
} as const;

/**
 * Visual CTA only — the parent PartnerLink / card `<a>` carries the real
 * outbound URL (with gclid). Avoids nested anchors.
 */
export function CtaButton({
  variant = "solid",
  label = "Visit Casino",
  className = "",
}: {
  variant?: keyof typeof variants;
  label?: string;
  className?: string;
}) {
  return (
    <span
      aria-hidden
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold uppercase tracking-wide transition-colors pointer-events-none ${variants[variant]} ${className}`}
    >
      {label}
    </span>
  );
}
