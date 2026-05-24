"use client";

import { motion, useReducedMotion } from "motion/react";
import { content } from "@/lib/content";

export default function Workshops() {
  const reduce = useReducedMotion();
  const { section, heading, intro, items } = content.workshops;
  return (
    <section id="workshops" className="py-20 md:py-32 border-b-2 border-ink">
      <div className="max-w-[1440px] mx-auto px-5 md:px-8">
        <div className="grid grid-cols-12 gap-x-6 gap-y-8 mb-12 md:mb-16">
          <div className="col-span-12 md:col-span-3">
            <span className="mono text-[0.85rem] tracking-[0.22em] text-accent">{section} / WORKSHOPS</span>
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

        <div className="border-2 border-ink overflow-x-auto">
          <table className="w-full min-w-[700px]">
            <thead className="bg-ink text-on-ink">
              <tr className="mono text-[0.75rem] tracking-[0.14em] uppercase">
                <th className="text-left p-4">No.</th>
                <th className="text-left p-4">Date</th>
                <th className="text-left p-4">Title</th>
                <th className="text-left p-4 hidden md:table-cell">Level</th>
                <th className="text-left p-4">Hours</th>
                <th className="text-left p-4">Spots</th>
                <th className="text-right p-4">Fee</th>
              </tr>
            </thead>
            <tbody>
              {items.map((w, i) => {
                const isClosed = w.spots === "—" || w.spots === "Full" || w.spots === "Waitlist";
                return (
                  <motion.tr
                    key={w.no}
                    initial={reduce ? false : { opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.4, delay: i * 0.05 }}
                    className={`border-t-2 border-ink transition-colors group ${
                      isClosed ? "" : "hover:bg-bg-section cursor-pointer"
                    }`}
                  >
                    <td className="p-4 mono text-[0.85rem] text-accent">{w.no}</td>
                    <td className="p-4 font-sans text-[0.95rem] text-ink">{w.date}</td>
                    <td className="p-4 font-sans text-[1.1rem] text-ink font-medium">
                      {w.title}
                      {!isClosed && (
                        <span aria-hidden className="ml-2 text-accent opacity-0 group-hover:opacity-100 transition-opacity">
                          →
                        </span>
                      )}
                    </td>
                    <td className="p-4 mono text-[0.85rem] text-ink-muted hidden md:table-cell">{w.level}</td>
                    <td className="p-4 mono text-[0.85rem] text-ink-muted">{w.hours}</td>
                    <td className="p-4 mono text-[0.85rem]">
                      <span
                        className={
                          w.spots === "Full" || w.spots === "Waitlist"
                            ? "text-accent"
                            : w.spots === "—"
                            ? "text-ink-muted"
                            : "text-ink"
                        }
                      >
                        {w.spots}
                      </span>
                    </td>
                    <td className="p-4 text-right display text-[1.05rem] text-ink">{w.price}</td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
