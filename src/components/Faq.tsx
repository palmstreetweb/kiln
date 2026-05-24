"use client";

import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { useState } from "react";
import { content } from "@/lib/content";

export default function Faq() {
  const reduce = useReducedMotion();
  const { heading, items } = content.faq;
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="py-20 md:py-32 border-b-2 border-ink">
      <div className="max-w-[1440px] mx-auto px-5 md:px-8">
        <div className="grid grid-cols-12 gap-x-6 gap-y-8 mb-12">
          <div className="col-span-12 md:col-span-3">
            <span className="mono text-[0.85rem] tracking-[0.22em] text-accent">07 / FAQ</span>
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
          </div>
        </div>

        <ul className="border-2 border-ink divide-y-2 divide-ink">
          {items.map((q, i) => {
            const isOpen = open === i;
            return (
              <li key={i}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`kln-faq-${i}`}
                  className="w-full text-left p-5 md:p-7 grid grid-cols-12 gap-3 items-baseline hover:bg-bg-section transition-colors"
                >
                  <span className="col-span-2 md:col-span-1 mono text-[0.78rem] tracking-[0.14em] text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="col-span-9 md:col-span-10 display text-[1.4rem] md:text-[1.8rem] text-ink leading-tight">
                    {q.question}
                  </span>
                  <span aria-hidden className={`col-span-1 text-right inline-flex items-center justify-end transition-transform ${isOpen ? "rotate-45" : ""}`}>
                    <span className="inline-block w-4 h-4 bg-accent" />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`kln-faq-${i}`}
                      initial={reduce ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35 }}
                      className="overflow-hidden"
                    >
                      <div className="grid grid-cols-12 gap-3 px-5 md:px-7 pb-6 md:pb-8">
                        <div className="col-span-12 md:col-start-2 md:col-span-10">
                          <p className="font-sans text-[1rem] leading-[1.7] text-ink/85 max-w-[62ch]">
                            {q.answer}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
