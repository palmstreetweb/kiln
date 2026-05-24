"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { content } from "@/lib/content";
import ThemedSelect from "./ThemedSelect";

export default function Order() {
  const reduce = useReducedMotion();
  const { section, heading, intro, purposes, quantities, glazeChoices } = content.order;

  const [purpose, setPurpose] = useState(purposes[0].value);
  const [quantity, setQuantity] = useState(quantities[1].value);
  const [glaze, setGlaze] = useState(glazeChoices[0].value);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<{ [k: string]: string }>({});
  const [done, setDone] = useState(false);

  const validate = () => {
    const e: { [k: string]: string } = {};
    if (!name.trim()) e.name = "NAME REQUIRED";
    if (!email.trim()) e.email = "EMAIL REQUIRED";
    else if (!/^\S+@\S+\.\S+$/.test(email)) e.email = "INVALID EMAIL";
    if (notes.trim().length < 12) e.notes = "TELL US MORE — AT LEAST A SENTENCE";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setDone(true);
  };

  return (
    <section id="order" className="py-20 md:py-32 border-b-2 border-ink bg-bg-deep text-on-ink">
      <div className="max-w-[1440px] mx-auto px-5 md:px-8">
        <div className="grid grid-cols-12 gap-x-6 gap-y-8 mb-12 md:mb-16">
          <div className="col-span-12 md:col-span-3">
            <span className="mono text-[0.85rem] tracking-[0.22em] text-accent">{section} / ORDER</span>
          </div>
          <div className="col-span-12 md:col-span-9">
            <motion.h2
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{ duration: 0.8 }}
              className="display text-[clamp(2.8rem,7vw,6rem)] text-on-ink"
            >
              {heading.split(" ").map((w, i) =>
                w === "order." ? (
                  <span key={i} className="text-accent">{w}</span>
                ) : (
                  <span key={i}>{w} </span>
                )
              )}
            </motion.h2>
            <p className="mt-7 max-w-[58ch] font-sans text-[1.05rem] leading-[1.7] text-on-ink/80">
              {intro}
            </p>
          </div>
        </div>

        <div className="bg-bg text-ink border-2 border-accent shadow-[10px_10px_0_var(--color-accent)] p-7 md:p-12">
          <AnimatePresence mode="wait">
            {done ? (
              <motion.div
                key="ok"
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="py-8 max-w-md"
              >
                <span className="mono text-[0.78rem] tracking-[0.18em] uppercase text-accent">ORDER · LOGGED</span>
                <h3 className="display text-[2.4rem] md:text-[3rem] text-ink mt-4">Got it.</h3>
                <p className="mt-4 font-sans text-[1rem] leading-[1.65] text-ink/85">
                  Thanks, {name.split(" ")[0]}. The studio will write back to <span className="text-accent">{email}</span> by the close of the next firing — at the latest, Tuesday morning. The catalog is on the bench until then.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setDone(false);
                    setName(""); setEmail(""); setNotes("");
                    setErrors({});
                  }}
                  className="mt-7 inline-flex items-center gap-2 bg-ink text-on-ink mono text-[0.78rem] tracking-[0.14em] uppercase px-5 py-3 hover:bg-accent transition-colors"
                >
                  Send another →
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={onSubmit}
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                noValidate
                aria-label="Order form"
                className="grid grid-cols-12 gap-x-6 gap-y-6"
              >
                <div className="col-span-12 md:col-span-4">
                  <ThemedSelect label="PURPOSE" value={purpose} onChange={setPurpose} options={purposes} name="purpose" />
                </div>
                <div className="col-span-12 md:col-span-4">
                  <ThemedSelect label="QUANTITY" value={quantity} onChange={setQuantity} options={quantities} name="quantity" />
                </div>
                <div className="col-span-12 md:col-span-4">
                  <ThemedSelect label="GLAZE" value={glaze} onChange={setGlaze} options={glazeChoices} name="glaze" />
                </div>

                <div className="col-span-12 md:col-span-6 pt-2 border-t-2 border-ink">
                  <label htmlFor="o-name" className="label block mt-4 mb-2">NAME</label>
                  <input
                    id="o-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    aria-invalid={!!errors.name}
                    placeholder="June Bohner"
                    className="w-full bg-bg border-2 border-ink px-4 py-3.5 font-mono text-[0.95rem] text-ink placeholder:text-ink-muted/70 focus:bg-bg-section transition-colors"
                  />
                  {errors.name && <p className="mt-2 mono text-[0.72rem] tracking-[0.14em] text-accent">{errors.name}</p>}
                </div>
                <div className="col-span-12 md:col-span-6 pt-2 md:border-t-2 md:border-ink">
                  <label htmlFor="o-email" className="label block mt-4 mb-2">EMAIL</label>
                  <input
                    id="o-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-invalid={!!errors.email}
                    placeholder="june@example.com"
                    className="w-full bg-bg border-2 border-ink px-4 py-3.5 font-mono text-[0.95rem] text-ink placeholder:text-ink-muted/70 focus:bg-bg-section transition-colors"
                  />
                  {errors.email && <p className="mt-2 mono text-[0.72rem] tracking-[0.14em] text-accent">{errors.email}</p>}
                </div>

                <div className="col-span-12">
                  <label htmlFor="o-notes" className="label block mb-2">DETAILS</label>
                  <textarea
                    id="o-notes"
                    rows={5}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    aria-invalid={!!errors.notes}
                    placeholder="Pieces and quantities. Delivery window. Whether the wholesale minimum is met. Anything else."
                    className="w-full bg-bg border-2 border-ink px-4 py-3.5 font-mono text-[0.95rem] text-ink placeholder:text-ink-muted/70 focus:bg-bg-section transition-colors resize-none leading-[1.5]"
                  />
                  {errors.notes && <p className="mt-2 mono text-[0.72rem] tracking-[0.14em] text-accent">{errors.notes}</p>}
                </div>

                <div className="col-span-12 flex flex-col md:flex-row md:items-center md:justify-between gap-4 pt-4 border-t-2 border-ink">
                  <p className="mono text-[0.75rem] tracking-[0.14em] uppercase text-ink-muted">
                    Replies by the close of the next firing.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-3 bg-ink text-on-ink mono text-[0.85rem] tracking-[0.18em] uppercase px-7 py-4 hover:bg-accent transition-colors"
                  >
                    Submit order
                    <span aria-hidden>→</span>
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
