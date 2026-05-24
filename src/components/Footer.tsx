import { business } from "@/lib/business";
import { content } from "@/lib/content";
import Logo from "./Logo";

const utm = `?utm_source=${encodeURIComponent(
  business.name.toLowerCase().replace(/\s+/g, "-")
)}`;

export default function Footer() {
  const { copyright, statement, links } = content.footer;
  return (
    <footer id="footer" className="bg-bg-deep text-on-ink pt-20 md:pt-24 pb-10">
      <div className="max-w-[1440px] mx-auto px-5 md:px-8">
        <div className="grid grid-cols-12 gap-10">
          <div className="col-span-12 md:col-span-5">
            <div className="text-on-ink"><Logo /></div>
            <p className="mt-6 font-sans text-[0.98rem] text-on-ink/85 max-w-[36ch] leading-[1.55]">
              {business.tagline}
            </p>
            <p className="mt-6 mono text-[0.78rem] tracking-[0.14em] uppercase text-on-ink/60 leading-[1.7] max-w-[42ch]">
              {statement}
            </p>
          </div>
          <div className="col-span-6 md:col-span-3">
            <h3 className="label !text-on-ink/60 mb-4">VISIT</h3>
            <ul className="space-y-2 font-mono text-[0.85rem] text-on-ink">
              <li>{business.address}</li>
              <li className="text-on-ink/65">{business.phone}</li>
              <li>
                <a href={`mailto:${business.email}`} className="hover:text-accent transition-colors">
                  {business.email}
                </a>
              </li>
            </ul>
          </div>
          <div className="col-span-6 md:col-span-4">
            <h3 className="label !text-on-ink/60 mb-4">SECTIONS</h3>
            <ul className="space-y-2 font-mono text-[0.85rem] text-on-ink">
              {content.nav.links.map((l) => (
                <li key={l.name}>
                  <a href={l.href} className="hover:text-accent transition-colors">{l.name.toUpperCase()}</a>
                </li>
              ))}
            </ul>
            <h3 className="label !text-on-ink/60 mt-8 mb-4">ELSEWHERE</h3>
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {business.socials.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-[0.85rem] text-on-ink hover:text-accent transition-colors"
                  >
                    {s.name.toUpperCase()} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          aria-hidden
          className="display mt-16 md:mt-20 text-[28vw] md:text-[24rem] leading-[0.78] tracking-[-0.04em] text-on-ink/[0.08] select-none"
        >
          KILN
        </div>

        <div className="border-t-2 border-on-ink/15 mt-8 pt-6 flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
          <p className="mono text-[0.72rem] tracking-[0.14em] uppercase text-on-ink/60">{copyright}</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-1 mono text-[0.72rem] tracking-[0.14em] uppercase text-on-ink/60">
            {links.map((l) => (
              <li key={l.name}>
                <a href={l.href} className="hover:text-accent transition-colors">{l.name}</a>
              </li>
            ))}
            <li>
              <a
                href={`https://palmstreetweb.design${utm}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent transition-colors"
              >
                Website by Palm Street Web ↗
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
