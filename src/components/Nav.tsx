"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import Logo from "./Logo";
import { content } from "@/lib/content";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-bg border-b-2 border-ink" : "bg-transparent border-b-2 border-transparent"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 md:px-8 py-4 md:py-5 flex items-center justify-between gap-6">
          <a href="#top" className="-m-2 p-2">
            <Logo />
          </a>
          <nav className="hidden md:flex items-center gap-8" aria-label="Primary">
            {content.nav.links.map((l, i) => (
              <a
                key={l.name}
                href={l.href}
                className="font-mono uppercase text-[0.78rem] tracking-[0.14em] text-ink hover:text-accent transition-colors flex items-baseline gap-2"
              >
                <span aria-hidden className="text-accent">{String(i + 1).padStart(2, "0")}</span>
                <span>{l.name}</span>
              </a>
            ))}
            <a
              href={content.nav.cta.href}
              className="inline-flex items-center gap-2 bg-ink text-on-ink font-mono uppercase text-[0.78rem] tracking-[0.14em] px-4 py-2.5 hover:bg-accent transition-colors"
            >
              {content.nav.cta.name} <span aria-hidden>→</span>
            </a>
          </nav>

          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center w-12 h-12 -mr-2 text-ink border-2 border-ink"
            aria-expanded={open}
            aria-controls="kiln-mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span aria-hidden className="block w-5">
              <span className={`block h-[2px] bg-ink transition-transform ${open ? "translate-y-[5px] rotate-45" : ""}`} />
              <span className={`block h-[2px] bg-ink mt-[5px] transition-opacity ${open ? "opacity-0" : ""}`} />
              <span className={`block h-[2px] bg-ink mt-[5px] transition-transform ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="kiln-mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-40 md:hidden bg-bg"
            initial={reduce ? false : { clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="pt-24 px-6 pb-12 h-full flex flex-col">
              <ul className="flex flex-col gap-3">
                {content.nav.links.map((l, i) => (
                  <li key={l.name} className="border-b-2 border-ink py-3">
                    <a
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className="display text-[2.2rem] text-ink flex items-baseline gap-3"
                    >
                      <span aria-hidden className="mono text-[0.85rem] text-accent self-end translate-y-[-0.6em]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {l.name.toUpperCase()}
                    </a>
                  </li>
                ))}
              </ul>
              <a
                href={content.nav.cta.href}
                onClick={() => setOpen(false)}
                className="mt-auto inline-flex items-center justify-between bg-ink text-on-ink font-mono uppercase tracking-[0.14em] px-5 py-4"
              >
                {content.nav.cta.name} <span aria-hidden>→</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
