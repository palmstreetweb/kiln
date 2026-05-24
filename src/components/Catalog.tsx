"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { content } from "@/lib/content";

const STATUS = {
  "in-stock": { label: "IN STOCK", className: "bg-ink text-on-ink" },
  "made-to-order": { label: "MADE TO ORDER", className: "bg-bg text-ink border-2 border-ink" },
  "wholesale-only": { label: "WHOLESALE ONLY", className: "bg-accent text-on-accent" },
} as const;

export default function Catalog() {
  const reduce = useReducedMotion();
  const { section, heading, intro, items } = content.catalog;
  return (
    <section id="catalog" className="py-20 md:py-32 border-b-2 border-ink bg-bg-section">
      <div className="max-w-[1440px] mx-auto px-5 md:px-8">
        <div className="grid grid-cols-12 gap-x-6 gap-y-8 mb-12 md:mb-16">
          <div className="col-span-12 md:col-span-3">
            <span className="mono text-[0.85rem] tracking-[0.22em] text-accent">{section} / SHOP</span>
          </div>
          <div className="col-span-12 md:col-span-9">
            <motion.h2
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{ duration: 0.8 }}
              className="display text-[clamp(2.8rem,7vw,6rem)] text-ink"
            >
              {heading}
            </motion.h2>
            <p className="mt-7 max-w-[58ch] font-sans text-[1.05rem] leading-[1.7] text-ink/85">
              {intro}
            </p>
          </div>
        </div>

        <ul className="grid grid-cols-12 gap-px bg-ink border-2 border-ink">
          {items.map((item, i) => {
            const status = STATUS[item.status];
            return (
              <motion.li
                key={item.no}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.06 }}
                className="col-span-12 sm:col-span-6 lg:col-span-4 bg-bg"
              >
                <article className="group h-full flex flex-col">
                  <div className="relative aspect-square bg-bg-section border-b-2 border-ink overflow-hidden">
                    <Image
                      src={item.image.src}
                      alt={item.image.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                    />
                    <span className={`absolute top-0 left-0 mono text-[0.7rem] tracking-[0.16em] px-3 py-2 ${status.className}`}>
                      {status.label}
                    </span>
                    <span className="absolute top-0 right-0 mono text-[0.7rem] tracking-[0.16em] bg-bg text-ink border-l-2 border-b-2 border-ink px-3 py-2">
                      {item.no}
                    </span>
                  </div>
                  <div className="p-5 md:p-6 flex-1 flex flex-col">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="display text-[1.6rem] md:text-[1.85rem] text-ink leading-none">{item.name}</h3>
                      <span className="display text-[1.4rem] text-accent">{item.price}</span>
                    </div>
                    <dl className="mt-4 space-y-1.5 text-[0.88rem] mono">
                      <div className="flex justify-between"><dt className="text-ink-muted">TYPE</dt><dd className="text-ink">{item.type}</dd></div>
                      <div className="flex justify-between"><dt className="text-ink-muted">GLAZE</dt><dd className="text-ink">{item.glaze}</dd></div>
                      <div className="flex justify-between"><dt className="text-ink-muted">DIMS</dt><dd className="text-ink">{item.dims}</dd></div>
                    </dl>
                    <a
                      href="#order"
                      className="mt-5 inline-flex items-center gap-2 self-start mono uppercase text-[0.78rem] tracking-[0.14em] text-accent group-hover:text-ink transition-colors"
                    >
                      Inquire <span aria-hidden>→</span>
                    </a>
                  </div>
                </article>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
