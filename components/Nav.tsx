"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Pill from "./Pill";

const links = [
  { label: "Bouquets", href: "#bouquets" },
  { label: "Seasonal", href: "#seasonal" },
  { label: "Reviews", href: "#reviews" },
  { label: "Visit", href: "#visit" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="relative z-40">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10 py-5 md:py-6 grid grid-cols-3 items-center">
        <div className="justify-self-start hidden md:flex items-center gap-2">
          <Pill href="#bouquets">Bouquets</Pill>
          <Pill href="#seasonal">Seasonal</Pill>
          <Pill href="#reviews">Reviews</Pill>
        </div>

        <a
          href="#top"
          className="justify-self-start md:justify-self-center font-serif italic font-bold text-2xl md:text-3xl"
        >
          Market Four Seasons<span aria-hidden>.</span>
        </a>

        <div className="hidden md:flex items-center gap-2 justify-self-end">
          <Pill href="#visit">Visit</Pill>
          <Pill variant="solid" href="tel:+14164810102">
            Call →
          </Pill>
        </div>

        <button
          className="md:hidden justify-self-end font-mono text-xs tracking-[0.25em] uppercase border border-ink rounded-full px-4 py-1.5"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-bone"
          >
            <div className="mx-auto max-w-[1400px] px-5 py-5 flex items-center justify-between">
              <span className="font-serif italic font-bold text-2xl">
                Market Four Seasons.
              </span>
              <button
                onClick={() => setOpen(false)}
                className="font-mono text-xs tracking-[0.25em] uppercase border border-ink rounded-full px-4 py-1.5"
              >
                Close
              </button>
            </div>

            <motion.nav
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="mx-auto max-w-[1400px] px-5 mt-10 flex flex-col gap-4"
            >
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="font-serif italic font-bold text-5xl"
                >
                  {l.label}
                </a>
              ))}
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
