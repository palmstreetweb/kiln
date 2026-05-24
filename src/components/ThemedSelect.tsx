"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

export type ThemedSelectOption = { value: string; label: string; description?: string };

type Props = {
  id?: string;
  label: string;
  options: ThemedSelectOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  name?: string;
};

export default function ThemedSelect({ id, label, options, value, onChange, placeholder = "SELECT", name }: Props) {
  const reactId = useId();
  const triggerId = id ?? `tsel-${reactId}`;
  const listboxId = `${triggerId}-list`;
  const labelId = `${triggerId}-label`;

  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(() => {
    const i = options.findIndex((o) => o.value === value);
    return i >= 0 ? i : 0;
  });
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const reduce = useReducedMotion();

  const selected = options.find((o) => o.value === value);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (
        listRef.current?.contains(e.target as Node) ||
        triggerRef.current?.contains(e.target as Node)
      ) return;
      setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  useEffect(() => {
    if (open && listRef.current) {
      listRef.current.querySelector<HTMLElement>(`[data-index="${activeIndex}"]`)
        ?.scrollIntoView({ block: "nearest" });
    }
  }, [open, activeIndex]);

  const commit = (i: number) => {
    const o = options[i];
    if (!o) return;
    onChange(o.value);
    setOpen(false);
    triggerRef.current?.focus();
  };

  const onKey = (e: ReactKeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      open ? setActiveIndex((i) => Math.min(options.length - 1, i + 1)) : setOpen(true);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      open ? setActiveIndex((i) => Math.max(0, i - 1)) : setOpen(true);
    } else if (e.key === "Home") { e.preventDefault(); if (open) setActiveIndex(0); }
    else if (e.key === "End") { e.preventDefault(); if (open) setActiveIndex(options.length - 1); }
    else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      open ? commit(activeIndex) : setOpen(true);
    } else if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false);
      triggerRef.current?.focus();
    } else if (e.key === "Tab") setOpen(false);
  };

  return (
    <div className="relative">
      <label id={labelId} htmlFor={triggerId} className="label block mb-2">{label}</label>
      {name && <input type="hidden" name={name} value={value} />}
      <button
        ref={triggerRef}
        id={triggerId}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-labelledby={`${labelId} ${triggerId}`}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={onKey}
        className={`w-full text-left bg-bg border-2 border-ink px-4 py-3.5 font-mono text-[0.95rem] text-ink flex items-center justify-between gap-3 transition-colors ${
          open ? "bg-bg-section" : ""
        }`}
      >
        <span className={selected ? "text-ink" : "text-ink-muted uppercase"}>
          {selected ? selected.label : placeholder}
        </span>
        <span aria-hidden className="inline-block w-3 h-3 bg-accent" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            ref={listRef}
            id={listboxId}
            role="listbox"
            aria-labelledby={labelId}
            tabIndex={-1}
            initial={reduce ? false : { opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
            className="absolute z-30 left-0 right-0 mt-2 bg-bg border-2 border-ink shadow-[6px_6px_0_var(--color-ink)] max-h-80 overflow-auto"
          >
            {options.map((o, i) => {
              const sel = o.value === value;
              const act = i === activeIndex;
              return (
                <li
                  key={o.value}
                  data-index={i}
                  role="option"
                  aria-selected={sel}
                  onClick={() => commit(i)}
                  onMouseEnter={() => setActiveIndex(i)}
                  className={`px-4 py-3 cursor-pointer border-b-2 border-ink last:border-b-0 transition-colors ${
                    act ? "bg-ink text-on-ink" : "text-ink"
                  } ${sel ? "" : ""}`}
                >
                  <div className="flex items-center gap-3 font-mono text-[0.92rem]">
                    <span aria-hidden className={`inline-block w-2.5 h-2.5 ${act ? "bg-accent" : sel ? "bg-accent" : "bg-ink/30"}`} />
                    <span>{o.label}</span>
                  </div>
                  {o.description && (
                    <p className={`mt-1 ml-6 font-sans text-[0.82rem] leading-[1.45] ${act ? "text-on-ink/75" : "text-ink-muted"}`}>
                      {o.description}
                    </p>
                  )}
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
