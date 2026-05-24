import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { content } from "@/lib/content";
import { business } from "@/lib/business";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return content.makers.people.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const person = content.makers.people.find((p) => p.slug === slug);
  if (!person) return {};
  return {
    title: `${person.name.toUpperCase()} — ${business.name}`,
    description: person.bio,
  };
}

export default async function MakerPage({ params }: Params) {
  const { slug } = await params;
  const person = content.makers.people.find((p) => p.slug === slug);
  if (!person) return notFound();
  const others = content.makers.people.filter((p) => p.slug !== slug);

  return (
    <>
      <Nav />
      <main className="flex-grow">
        <article className="pt-10 md:pt-16 pb-20 md:pb-28 border-b-2 border-ink">
          <div className="max-w-[1440px] mx-auto px-5 md:px-8">
            <div className="flex items-center gap-3 mb-10 mono text-[0.75rem] tracking-[0.16em] uppercase text-ink-muted">
              <Link href="/" className="hover:text-accent transition-colors">{business.name.toUpperCase()}</Link>
              <span aria-hidden>/</span>
              <Link href="/#makers" className="hover:text-accent transition-colors">MAKERS</Link>
              <span aria-hidden>/</span>
              <span className="text-accent">{person.name.toUpperCase()}</span>
            </div>

            <div className="grid grid-cols-12 gap-x-6 gap-y-10">
              <div className="col-span-12 md:col-span-5">
                <div className="relative aspect-[4/5] bg-bg-section border-2 border-ink overflow-hidden">
                  <Image
                    src={person.image.src}
                    alt={person.image.alt}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                  <span className="absolute top-0 left-0 mono text-[0.7rem] tracking-[0.14em] bg-ink text-on-ink px-3 py-2 uppercase">
                    {person.slug.replace("-", " ")}
                  </span>
                  <span className="absolute bottom-0 right-0 mono text-[0.7rem] tracking-[0.14em] bg-accent text-on-accent px-3 py-2 uppercase">
                    {person.years}
                  </span>
                </div>
                <h2 className="label mt-8 mb-4">SPECIALITIES</h2>
                <ul className="space-y-px bg-ink border-2 border-ink">
                  {person.specialities.map((s) => (
                    <li key={s} className="bg-bg p-3 mono text-[0.85rem] uppercase tracking-[0.1em]">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="col-span-12 md:col-span-7 md:pl-6">
                <span className="mono text-[0.78rem] tracking-[0.16em] uppercase text-accent">{person.role}</span>
                <h1 className="display text-[clamp(3rem,8vw,6.5rem)] text-ink leading-[0.9] mt-4">
                  {person.name.toUpperCase()}
                </h1>

                <div className="mt-10 space-y-5">
                  {person.bioLong.map((p, i) => (
                    <p key={i} className="font-sans text-[1.05rem] leading-[1.7] text-ink/85">
                      {p}
                    </p>
                  ))}
                </div>

                <div className="mt-12">
                  <h2 className="label mb-5">TECHNIQUES</h2>
                  <ul className="border-2 border-ink">
                    {person.techniques.map((t, i) => (
                      <li key={t.name} className={`p-5 ${i < person.techniques.length - 1 ? "border-b-2 border-ink" : ""}`}>
                        <span className="display text-[1.4rem] text-ink">{t.name.toUpperCase()}</span>
                        <p className="mt-2 font-sans text-[0.98rem] leading-[1.55] text-ink-muted">{t.note}</p>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-12 pt-8 border-t-2 border-ink flex flex-wrap items-center justify-between gap-4">
                  <Link
                    href="/#makers"
                    className="mono text-[0.78rem] tracking-[0.14em] uppercase text-ink hover:text-accent transition-colors"
                  >
                    ← ALL MAKERS
                  </Link>
                  <a
                    href="/#order"
                    className="inline-flex items-center gap-2 bg-ink text-on-ink mono text-[0.78rem] tracking-[0.14em] uppercase px-5 py-3 hover:bg-accent transition-colors"
                  >
                    Place an order →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </article>

        {others.length > 0 && (
          <section className="py-16 md:py-24 bg-bg-section">
            <div className="max-w-[1440px] mx-auto px-5 md:px-8">
              <h2 className="label mb-10">OTHER MAKERS</h2>
              <ul className="grid grid-cols-12 gap-px bg-ink border-2 border-ink">
                {others.map((o) => (
                  <li key={o.slug} className="col-span-12 sm:col-span-6 bg-bg">
                    <Link href={`/makers/${o.slug}`} className="group block">
                      <div className="relative aspect-[16/10] bg-bg-section border-b-2 border-ink overflow-hidden">
                        <Image
                          src={o.image.src}
                          alt={o.image.alt}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover grayscale group-hover:grayscale-0 transition-[filter,transform] duration-500 group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="p-5">
                        <h3 className="display text-[1.6rem] text-ink">{o.name.toUpperCase()}</h3>
                        <p className="mt-2 mono text-[0.78rem] tracking-[0.12em] uppercase text-accent">{o.role}</p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
