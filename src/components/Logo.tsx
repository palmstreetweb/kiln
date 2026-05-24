import { business } from "@/lib/business";

type LogoProps = { className?: string };

/**
 * Tier-1 heavy logotype — uppercase block + small filled square accent.
 * Brand is brutalist/architectural; restraint is the point.
 */
export default function Logo({ className = "" }: LogoProps) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 leading-none ${className}`}
      aria-label={business.name}
    >
      <span className="display text-[1.55rem] md:text-[1.65rem] text-ink leading-none">
        {business.name.toUpperCase()}
      </span>
      <span aria-hidden className="inline-block w-2.5 h-2.5 bg-accent" />
    </span>
  );
}
