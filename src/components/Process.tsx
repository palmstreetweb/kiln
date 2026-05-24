"use client";

import { motion, useReducedMotion } from "motion/react";
import { content } from "@/lib/content";

export default function Process() {
  const reduce = useReducedMotion();
  const { section, heading, intro, steps } = content.process;
  return (
    <section id="process" className="py-20 md:py-32 border-b-2 border-ink">
      <div className="max-w-[1440px] mx-auto px-5 md:px-8">
        <div className="grid grid-cols-12 gap-x-6 gap-y-8 mb-14">
          <div className="col-span-12 md:col-span-3">
            <span className="mono text-[0.85rem] tracking-[0.22em] text-accent">{section} / PROCESS</span>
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

        <ol className="border-t-2 border-ink">
          {steps.map((step, i) => (
            <motion.li
              key={step.no}
              initial={reduce ? false : { opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55, delay: i * 0.06 }}
              className="border-b-2 border-ink"
            >
              <div className="grid grid-cols-12 gap-x-4 gap-y-3 py-6 md:py-9 items-start">
                <div className="col-span-3 md:col-span-1">
                  <span aria-hidden className="display text-[2.4rem] md:text-[3rem] text-accent leading-none">
                    {step.no}
                  </span>
                </div>
                <div className="col-span-9 md:col-span-3">
                  <h3 className="display text-[2rem] md:text-[2.6rem] text-ink">{step.name}</h3>
                  <span className="mono text-[0.75rem] tracking-[0.14em] uppercase text-ink-muted mt-2 block">
                    {step.marker}
                  </span>
                </div>
                <div className="col-span-12 md:col-span-8 md:pl-6">
                  <p className="font-sans text-[1.05rem] leading-[1.6] text-ink/85 max-w-[62ch]">
                    {step.detail}
                  </p>
                </div>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
