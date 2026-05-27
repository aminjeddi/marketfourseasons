"use client";

import { motion } from "framer-motion";

/**
 * Rotated oval badge sticker (like "cnnn design" in the inspo).
 * Slowly bobs in place for a hand-stuck feel.
 */
export default function Sticker({
  label = "Toronto",
  sub = "florist",
  rotate = -12,
  className = "",
}: {
  label?: string;
  sub?: string;
  rotate?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, rotate: rotate - 8 }}
      animate={{ opacity: 1, scale: 1, rotate }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ rotate: rotate + 4, scale: 1.04 }}
      className={`pointer-events-auto inline-flex flex-col items-center justify-center w-[110px] h-[60px] md:w-[140px] md:h-[78px] rounded-[50%] bg-paper border border-ink text-center select-none ${className}`}
      style={{ transformOrigin: "center" }}
    >
      <span className="font-serif italic font-bold text-xl md:text-2xl leading-none">
        {label}
      </span>
      {sub && (
        <span className="mt-1 font-mono text-[9px] md:text-[10px] tracking-[0.25em] uppercase">
          {sub}
        </span>
      )}
    </motion.div>
  );
}
