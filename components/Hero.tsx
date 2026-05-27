"use client";

import { motion, useReducedMotion } from "framer-motion";
import Scallop from "./Scallop";
import Sticker from "./Sticker";
import Pill from "./Pill";

/* ───────── doodles ───────── */
function Daisy({ className = "", size = 96 }: { className?: string; size?: number }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 100 100" fill="none">
      {Array.from({ length: 8 }).map((_, i) => {
        const a = (i * Math.PI * 2) / 8;
        const cx = 50 + Math.cos(a) * 22;
        const cy = 50 + Math.sin(a) * 22;
        return (
          <ellipse
            key={i}
            cx={cx}
            cy={cy}
            rx="8"
            ry="14"
            transform={`rotate(${(a * 180) / Math.PI + 90} ${cx} ${cy})`}
            stroke="currentColor"
            strokeWidth="1.4"
            fill="var(--paper)"
          />
        );
      })}
      <circle cx="50" cy="50" r="8" fill="currentColor" />
    </svg>
  );
}

function Tulip({ className = "", size = 80 }: { className?: string; size?: number }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 100 120" fill="none">
      <path
        d="M50 12 C 38 18, 32 32, 32 46 C 32 56, 40 62, 50 62 C 60 62, 68 56, 68 46 C 68 32, 62 18, 50 12 Z"
        stroke="currentColor"
        strokeWidth="1.4"
        fill="var(--paper)"
      />
      <path d="M50 12 C 48 28, 48 48, 50 62" stroke="currentColor" strokeWidth="1.2" fill="none" />
      <path d="M50 62 V112" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path
        d="M50 90 C 40 88, 34 82, 32 72"
        stroke="currentColor"
        strokeWidth="1.2"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Asterisk({ className = "", size = 64 }: { className?: string; size?: number }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 64 64" fill="none">
      {Array.from({ length: 6 }).map((_, i) => {
        const a = (i * Math.PI) / 3;
        const x1 = 32 + Math.cos(a) * 6;
        const y1 = 32 + Math.sin(a) * 6;
        const x2 = 32 + Math.cos(a) * 28;
        const y2 = 32 + Math.sin(a) * 28;
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        );
      })}
    </svg>
  );
}

/* ───────── hero ───────── */
export default function Hero() {
  const reduce = useReducedMotion();

  return (
    <section id="top" className="relative bg-sage">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10 pt-2 md:pt-4 pb-10 md:pb-16">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
          style={{ aspectRatio: "16 / 11" }}
        >
          {/* scalloped paper card */}
          <Scallop bumpsX={34} bumpsY={20} fill="var(--paper)" />

          {/* color swatches behind the type */}
          <motion.span
            aria-hidden
            initial={reduce ? false : { scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="hidden md:block absolute left-[6%] top-[44%] w-[130px] h-[130px] rounded-full bg-peach"
          />
          <motion.span
            aria-hidden
            initial={reduce ? false : { scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.65, duration: 0.7 }}
            className="hidden md:block absolute right-[8%] top-[34%] w-[160px] h-[160px] rounded-full bg-lemon"
          />
          <motion.span
            aria-hidden
            initial={reduce ? false : { scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.7 }}
            className="hidden md:block absolute left-[28%] bottom-[16%] w-[100px] h-[100px] rounded-full bg-sky"
          />

          {/* doodles */}
          <motion.div
            initial={reduce ? false : { opacity: 0, rotate: -20 }}
            animate={{ opacity: 1, rotate: -8 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="absolute left-[10%] top-[18%] text-ink"
          >
            <Daisy size={86} />
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, rotate: 18 }}
            animate={{ opacity: 1, rotate: 10 }}
            transition={{ delay: 1.0, duration: 0.8 }}
            className="absolute right-[12%] top-[12%] text-ink"
          >
            <Tulip size={84} />
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 0.6 }}
            className="absolute right-[20%] bottom-[18%] text-ink"
          >
            <Asterisk size={56} />
          </motion.div>

          {/* main wordmark — bold serif, stacked, with italic accent */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none px-6">
            <motion.span
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="font-mono text-[10px] md:text-xs tracking-[0.45em] uppercase mb-4 md:mb-6"
            >
              Est. Toronto · A neighbourhood florist
            </motion.span>

            <motion.h1
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif font-bold leading-[0.88] tracking-[-0.025em] text-[16vw] md:text-[12.5vw]"
            >
              <span className="block">Market</span>
              <span className="block italic font-medium">
                Four <span aria-hidden>✿</span> Seasons
              </span>
            </motion.h1>

            <motion.p
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="mt-5 md:mt-8 font-serif italic text-base md:text-2xl max-w-xl"
            >
              Fresh stems · hand-tied · all year round.
            </motion.p>
          </div>

          {/* bottom-left — small mono meta block */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.6 }}
            className="absolute bottom-[5%] left-[4%] hidden md:block font-mono text-[10px] tracking-[0.25em] uppercase space-y-1"
          >
            <p>(01) 2032 Avenue Rd</p>
            <p>(02) North York, ON</p>
            <p>(03) 416 · 481 · 0102</p>
          </motion.div>

          {/* bottom-right — explore pill */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="absolute bottom-[5%] right-[4%] flex items-center gap-3"
          >
            <span className="hidden md:inline font-serif italic text-sm opacity-70">
              come on in →
            </span>
            <Pill variant="solid" href="#bouquets">
              See bouquets ↓
            </Pill>
          </motion.div>
        </motion.div>
      </div>

      {/* sticker hanging in the upper-right corner */}
      <div className="absolute -top-2 right-3 md:top-3 md:right-6 z-10">
        <Sticker label="Open" sub="daily · 9–6" rotate={12} />
      </div>
    </section>
  );
}
