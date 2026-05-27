"use client";

import { motion } from "framer-motion";
import { Reveal } from "./Reveal";
import Tag from "./Tag";

/* ────────────────────────────────────────────────
   Hand-drawn season illustrations.
   Each fills a 3:4 card (viewBox 100 × 130).
   ──────────────────────────────────────────────── */

function SpringArt() {
  return (
    <svg viewBox="0 0 100 130" className="absolute inset-0 h-full w-full">
      {/* tulip stems */}
      <g
        stroke="#1b1a17"
        strokeWidth="1.3"
        strokeLinecap="round"
        fill="none"
      >
        <path d="M28 118 C 27 95, 30 70, 30 45" />
        <path d="M50 120 C 50 95, 50 65, 50 30" />
        <path d="M72 118 C 73 95, 70 75, 70 52" />
        {/* leaves */}
        <path d="M30 90 C 22 88, 18 82, 16 75 C 24 85, 28 88, 30 90" fill="#1b1a17" />
        <path d="M50 80 C 60 78, 64 72, 66 65 C 56 75, 52 78, 50 80" fill="#1b1a17" />
        <path d="M70 95 C 78 93, 82 87, 84 80 C 76 90, 72 93, 70 95" fill="#1b1a17" />
      </g>

      {/* tulip 1 (left, peach) */}
      <g stroke="#1b1a17" strokeWidth="1.4" strokeLinejoin="round">
        <path
          d="M28 45 C 22 48, 20 56, 22 62 C 24 65, 28 64, 28 60 C 28 64, 32 65, 34 62 C 36 56, 34 48, 28 45 Z"
          fill="#f4cfb6"
        />
        <path d="M28 45 C 27 52, 27 58, 28 62" fill="none" />
      </g>

      {/* tulip 2 (center, taller, paper) */}
      <g stroke="#1b1a17" strokeWidth="1.4" strokeLinejoin="round">
        <path
          d="M50 30 C 42 34, 40 44, 43 50 C 45 53, 49 52, 50 48 C 51 52, 55 53, 57 50 C 60 44, 58 34, 50 30 Z"
          fill="#faf6ec"
        />
        <path d="M50 30 C 49 38, 49 46, 50 50" fill="none" />
      </g>

      {/* tulip 3 (right, peach) */}
      <g stroke="#1b1a17" strokeWidth="1.4" strokeLinejoin="round">
        <path
          d="M70 52 C 64 55, 62 63, 64 69 C 66 72, 70 71, 70 67 C 70 71, 74 72, 76 69 C 78 63, 76 55, 70 52 Z"
          fill="#f4cfb6"
        />
        <path d="M70 52 C 69 59, 69 65, 70 69" fill="none" />
      </g>

      {/* ground line */}
      <path
        d="M14 122 C 30 119, 70 119, 86 122"
        stroke="#1b1a17"
        strokeWidth="1"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SummerArt() {
  return (
    <svg viewBox="0 0 100 130" className="absolute inset-0 h-full w-full">
      {/* vase */}
      <g stroke="#1b1a17" strokeWidth="1.4" strokeLinejoin="round">
        <path
          d="M34 88 L 32 122 L 68 122 L 66 88 Z"
          fill="#faf6ec"
        />
        <line x1="32" y1="92" x2="68" y2="92" />
      </g>

      {/* stems */}
      <g stroke="#1b1a17" strokeWidth="1.3" strokeLinecap="round" fill="none">
        <path d="M44 88 C 42 70, 38 55, 32 42" />
        <path d="M50 88 C 50 70, 50 55, 50 38" />
        <path d="M56 88 C 58 70, 62 58, 70 48" />
      </g>

      {/* big dahlia (center, lemon) */}
      <g stroke="#1b1a17" strokeWidth="1.3">
        <g transform="translate(50 28)">
          {Array.from({ length: 10 }).map((_, i) => {
            const a = (i * 360) / 10;
            return (
              <ellipse
                key={i}
                cx="0"
                cy="-10"
                rx="5"
                ry="9"
                transform={`rotate(${a})`}
                fill="#f0e6a6"
              />
            );
          })}
          <circle cx="0" cy="0" r="4" fill="#1b1a17" />
        </g>
      </g>

      {/* rose (left, peach) */}
      <g transform="translate(32 42)" stroke="#1b1a17" strokeWidth="1.3">
        <circle cx="0" cy="0" r="8" fill="#f4cfb6" />
        <path d="M-5 -2 C -3 -5, 3 -5, 5 -2 M -4 1 C -1 -1, 3 0, 4 2 M -2 4 C 0 2, 2 3, 2 5" fill="none" />
      </g>

      {/* small bloom (right, paper) */}
      <g transform="translate(70 48)" stroke="#1b1a17" strokeWidth="1.3">
        <circle cx="0" cy="-3" r="3.5" fill="#faf6ec" />
        <circle cx="-3" cy="2" r="3.5" fill="#faf6ec" />
        <circle cx="3" cy="2" r="3.5" fill="#faf6ec" />
        <circle cx="0" cy="0" r="2" fill="#1b1a17" />
      </g>

      {/* leaves on stems */}
      <g fill="#1b1a17" stroke="#1b1a17" strokeWidth="1">
        <path d="M44 65 C 38 64, 34 60, 32 56 C 38 64, 42 65, 44 65 Z" />
        <path d="M56 70 C 62 69, 66 65, 68 61 C 62 69, 58 70, 56 70 Z" />
      </g>
    </svg>
  );
}

function AutumnArt() {
  return (
    <svg viewBox="0 0 100 130" className="absolute inset-0 h-full w-full">
      {/* dried wheat stems behind */}
      <g stroke="#1b1a17" strokeWidth="1.2" strokeLinecap="round" fill="none">
        <path d="M30 120 C 28 90, 26 60, 22 32" />
        <path d="M50 120 C 50 88, 50 56, 50 26" />
        <path d="M70 120 C 72 90, 74 60, 78 32" />

        {/* wheat heads — small angled grains */}
        {[
          [22, 32, -8],
          [50, 26, 0],
          [78, 32, 8],
        ].map(([x, y, r], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
            {[0, 1, 2, 3, 4].map((j) => (
              <g key={j}>
                <ellipse cx="-3" cy={-2 + j * 5} rx="2" ry="3" fill="#f4cfb6" />
                <ellipse cx="3" cy={1 + j * 5} rx="2" ry="3" fill="#f4cfb6" />
              </g>
            ))}
          </g>
        ))}
      </g>

      {/* pumpkin (rose/rust) */}
      <g stroke="#1b1a17" strokeWidth="1.5" strokeLinejoin="round">
        <ellipse cx="50" cy="98" rx="26" ry="18" fill="#efb7b1" />
        <ellipse cx="42" cy="98" rx="10" ry="18" fill="#efb7b1" />
        <ellipse cx="58" cy="98" rx="10" ry="18" fill="#efb7b1" />
        <ellipse cx="50" cy="98" rx="6" ry="18" fill="#efb7b1" />
        {/* stem */}
        <path
          d="M48 82 L48 76 C 48 74, 52 74, 52 76 L52 82"
          fill="#1b1a17"
        />
        {/* curly tendril */}
        <path
          d="M54 78 C 60 76, 62 80, 58 82 C 56 84, 60 86, 64 84"
          fill="none"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

function WinterArt() {
  return (
    <svg viewBox="0 0 100 130" className="absolute inset-0 h-full w-full">
      {/* pine branch */}
      <g stroke="#1b1a17" strokeWidth="1.4" strokeLinecap="round" fill="none">
        <path d="M50 122 L 50 24" />
        {/* needles — pairs of short angled strokes along the trunk */}
        {Array.from({ length: 16 }).map((_, i) => {
          const y = 30 + i * 6;
          const len = 12 - Math.min(i * 0.4, 6);
          return (
            <g key={i}>
              <line x1="50" y1={y} x2={50 - len} y2={y + 4} strokeWidth="1.2" />
              <line x1="50" y1={y} x2={50 + len} y2={y + 4} strokeWidth="1.2" />
            </g>
          );
        })}
      </g>

      {/* sky-blue berries clusters */}
      <g stroke="#1b1a17" strokeWidth="1.2">
        <g transform="translate(28 70)">
          <circle cx="0" cy="0" r="4" fill="#c9d8e5" />
          <circle cx="-5" cy="4" r="4" fill="#c9d8e5" />
          <circle cx="5" cy="5" r="4" fill="#c9d8e5" />
        </g>
        <g transform="translate(72 92)">
          <circle cx="0" cy="0" r="4" fill="#c9d8e5" />
          <circle cx="-5" cy="4" r="4" fill="#c9d8e5" />
          <circle cx="5" cy="5" r="4" fill="#c9d8e5" />
        </g>
      </g>

      {/* pinecone */}
      <g transform="translate(70 50)" stroke="#1b1a17" strokeWidth="1.2" strokeLinejoin="round">
        <ellipse cx="0" cy="0" rx="6" ry="9" fill="#faf6ec" />
        <path d="M-4 -6 C 0 -3, 4 -6, 4 -6 M -5 -2 C 0 1, 5 -2, 5 -2 M -5 2 C 0 5, 5 2, 5 2 M -4 6 C 0 8, 4 6, 4 6" fill="none" />
      </g>

      {/* ground snow line */}
      <path
        d="M10 122 C 30 119, 70 119, 90 122"
        stroke="#1b1a17"
        strokeWidth="1"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* ────────────────────────────────────────────────
   Section
   ──────────────────────────────────────────────── */

const seasons = [
  { name: "Spring", notes: "Tulips · Ranunculus · Peonies · Lilac", Art: SpringArt },
  { name: "Summer", notes: "Garden roses · Dahlias · Sweet pea",     Art: SummerArt },
  { name: "Autumn", notes: "Dried stems · Pumpkins · Marigold",      Art: AutumnArt },
  { name: "Winter", notes: "Evergreens · Amaryllis · Pine",           Art: WinterArt },
];

export default function Seasonal() {
  return (
    <section id="seasonal" className="py-16 md:py-24 bg-lemon">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="flex flex-col items-center text-center mb-10 md:mb-14 gap-4">
          <Tag>Four Seasons</Tag>
          <h2 className="font-serif font-semibold text-4xl md:text-6xl tracking-tight max-w-2xl">
            A selection that changes with the weather.
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {seasons.map((s, i) => (
            <Reveal key={s.name} delay={i * 0.07}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.4 }}
                className="group"
              >
                <div className="relative aspect-[3/4] overflow-hidden rounded-[20px] border hairline bg-paper">
                  <s.Art />
                  <div className="absolute top-3 left-3">
                    <span className="font-mono text-[10px] tracking-[0.25em] uppercase bg-paper text-ink px-2.5 py-1 rounded-full border hairline">
                      0{i + 1}
                    </span>
                  </div>
                </div>
                <div className="mt-3 px-1">
                  <p className="font-serif font-semibold text-xl">{s.name}</p>
                  <p className="mt-1 text-[12px] opacity-70 leading-relaxed">
                    {s.notes}
                  </p>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
