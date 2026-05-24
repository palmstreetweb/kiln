"use client";

import { motion, useReducedMotion } from "motion/react";
import { content } from "@/lib/content";

const STATUS_STYLE = {
  loading: "bg-ink text-on-ink",
  firing: "bg-accent text-on-accent",
  cooling: "bg-bg border-2 border-ink text-ink",
  open: "bg-bg border-2 border-accent text-accent",
  scheduled: "bg-bg-section border-2 border-ink text-ink",
} as const;

export default function Schedule() {
  const reduce = useReducedMotion();
  const { section, heading, intro, slots } = content.kilnSchedule;
  return (
    <section id="schedule" className="py-20 md:py-32 border-b-2 border-ink">
      <div className="max-w-[1440px] mx-auto px-5 md:px-8">
        <div className="grid grid-cols-12 gap-x-6 gap-y-8 mb-12 md:mb-16">
          <div className="col-span-12 md:col-span-3">
            <span className="mono text-[0.85rem] tracking-[0.22em] text-accent">{section} / KILN</span>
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
          {slots.map((s, i) => (
            <motion.li
              key={i}
              initial={reduce ? false : { opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              className="col-span-12 sm:col-span-6 lg:col-span-3 bg-bg p-5 md:p-6 flex flex-col"
            >
              <span className="mono text-[0.78rem] tracking-[0.14em] uppercase text-accent">
                {s.date}
              </span>
              <h3 className="mt-3 display text-[1.5rem] md:text-[1.75rem] text-ink leading-tight">
                {s.type}
              </h3>
              <span
                className={`mt-4 inline-block mono text-[0.7rem] tracking-[0.16em] uppercase px-3 py-1 ${STATUS_STYLE[s.status]} self-start`}
              >
                {s.status}
              </span>
              <p className="mt-4 font-sans text-[0.92rem] leading-[1.5] text-ink-muted mt-auto">
                {s.notes}
              </p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
