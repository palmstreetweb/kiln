"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { content } from "@/lib/content";

export default function Hero() {
  const reduce = useReducedMotion();
  return (
    <section id="top" className="relative overflow-hidden border-b-2 border-ink">
      <div className="max-w-[1440px] mx-auto px-5 md:px-8 pt-10 md:pt-14 pb-0">
        <motion.p
          initial={reduce ? false : { opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mono uppercase text-[0.75rem] tracking-[0.18em] text-accent mb-6"
        >
          {content.hero.eyebrow}
        </motion.p>

        <div className="grid grid-cols-12 gap-x-4 gap-y-8 items-start">
          <h1 className="col-span-12 lg:col-span-9 display text-[clamp(4.5rem,16vw,15rem)] text-ink">
            {content.hero.headline.map((line, i) => (
              <motion.span
                key={i}
                initial={reduce ? false : { clipPath: "inset(0% 100% 0% 0%)" }}
                animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
                transition={{ duration: 0.8, delay: 0.2 + i * 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                {i === 1 ? (
                  <span className="text-accent">{line}</span>
                ) : (
                  line
                )}
              </motion.span>
            ))}
          </h1>

          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.65 }}
            className="col-span-12 lg:col-span-3 lg:pl-4 lg:pt-8"
          >
            <p className="font-sans text-[0.98rem] leading-[1.55] text-ink/85 max-w-[36ch]">
              {content.hero.sublede}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#catalog"
                className="inline-flex items-center gap-2 bg-ink text-on-ink font-mono uppercase text-[0.78rem] tracking-[0.14em] px-5 py-3 hover:bg-accent transition-colors"
              >
                Shop the catalog
                <span aria-hidden>→</span>
              </a>
              <a
                href="#workshops"
                className="inline-flex items-center gap-2 border-2 border-ink text-ink font-mono uppercase text-[0.78rem] tracking-[0.14em] px-5 py-3 hover:bg-ink hover:text-on-ink transition-colors"
              >
                Workshops
              </a>
            </div>
          </motion.div>
        </div>

        {/* Hero image full bleed */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="relative mt-14 md:mt-20 aspect-[16/8] md:aspect-[16/7] bg-bg-section border-2 border-ink overflow-hidden"
        >
          <Image
            src={content.hero.image.src}
            alt={content.hero.image.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div
            aria-hidden
            className="absolute top-0 left-0 mono text-[0.7rem] tracking-[0.16em] uppercase bg-ink text-on-ink px-3 py-2"
          >
            PL. 01 · WHEEL · CONE 10
          </div>
          <div
            aria-hidden
            className="absolute bottom-0 right-0 mono text-[0.7rem] tracking-[0.16em] uppercase bg-accent text-on-accent px-3 py-2"
          >
            DETROIT · MI · USA
          </div>
        </motion.div>

        {/* Stats strip */}
        <motion.dl
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
          }}
          className="grid grid-cols-2 md:grid-cols-4 border-x-2 border-b-2 border-ink"
        >
          {content.hero.stats.map((s, i) => (
            <motion.div
              key={s.label}
              variants={{
                hidden: reduce ? {} : { opacity: 0, y: 12 },
                show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
              }}
              className={`p-5 md:p-7 ${i < 2 ? "border-b-2 md:border-b-0" : ""} ${
                i % 2 === 0 ? "border-r-2 md:border-r-2 border-ink" : "md:border-r-2 md:border-ink last:border-r-0"
              }`}
            >
              <dt className="label">{s.label}</dt>
              <dd className="display text-[3rem] md:text-[4rem] text-ink mt-2">{s.value}</dd>
            </motion.div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
