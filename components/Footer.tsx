"use client";

import { motion } from "framer-motion";
import Squiggle from "./Squiggle";

export default function Footer() {
  return (
    <footer className="bg-paper text-ink">
      {/* squiggle separator */}
      <div className="px-5 md:px-10 pt-2">
        <Squiggle amplitude={6} count={42} strokeWidth={1.6} height={18} />
      </div>

      <div className="mx-auto max-w-[1400px] px-5 md:px-10 pt-6 md:pt-10 pb-8 md:pb-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <p className="font-serif italic font-bold leading-[0.95] tracking-[-0.02em] text-[16vw] md:text-[12vw]">
            <span className="block">Market</span>
            <span className="block">
              Four Seasons<span className="not-italic">.</span>
            </span>
          </p>
        </motion.div>

        <div className="mt-8 md:mt-10 flex flex-col md:flex-row md:items-center md:justify-between gap-3 font-mono text-[11px] tracking-[0.25em] uppercase opacity-70">
          <p>© {new Date().getFullYear()} Market Four Seasons</p>
          <p>Toronto · Florist</p>
          <p className="inline-flex items-center gap-2">
            Built with
            <svg
              aria-label="love"
              role="img"
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="opacity-80"
            >
              <path d="M12 21s-7-4.534-9.428-9C1.18 9.36 2.33 5.5 6 5.5c2 0 3.5 1.2 4.4 2.7C11.3 6.7 12.8 5.5 14.8 5.5c3.67 0 4.82 3.86 3.428 6.5C19 16.466 12 21 12 21Z" />
            </svg>
          </p>
        </div>
      </div>
    </footer>
  );
}
