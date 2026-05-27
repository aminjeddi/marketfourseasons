"use client";

import { Reveal } from "./Reveal";

export default function TaglinePill() {
  return (
    <section className="bg-lemon py-14 md:py-20">
      <div className="mx-auto max-w-[1100px] px-5 md:px-10">
        <Reveal>
          <div className="relative mx-auto" style={{ aspectRatio: "6 / 1" }}>
            {(() => {
              const w = 1200, h = 200, bumps = 18;
              const bw = (w - h) / bumps;
              const r = bw / 2;
              const bumpH = r * 0.55; // how far the top/bottom bumps stick out
              const pad = bumpH + 4;  // viewBox padding so bumps aren't clipped

              // Use cubic Béziers (not arcs) so the path renders cleanly
              // under non-uniform scaling via preserveAspectRatio="none".
              const K = 1.333; // half-circle bezier approximation constant

              let d = `M ${h / 2} 0`;
              // top bumps (bulge up, y<0)
              for (let i = 0; i < bumps; i++) {
                const x0 = h / 2 + i * bw;
                const x1 = h / 2 + (i + 1) * bw;
                const cy = -bumpH * K;
                d += ` C ${x0} ${cy} ${x1} ${cy} ${x1} 0`;
              }
              // right cap — true half circle
              const rx = h / 2;
              d += ` C ${w - h / 2 + rx * K} 0 ${w} ${h / 2 - rx * K} ${w} ${h / 2}`;
              d += ` C ${w} ${h / 2 + rx * K} ${w - h / 2 + rx * K} ${h} ${w - h / 2} ${h}`;
              // bottom bumps (bulge down, y>h)
              for (let i = 0; i < bumps; i++) {
                const x0 = w - h / 2 - i * bw;
                const x1 = w - h / 2 - (i + 1) * bw;
                const cy = h + bumpH * K;
                d += ` C ${x0} ${cy} ${x1} ${cy} ${x1} ${h}`;
              }
              // left cap
              d += ` C ${h / 2 - rx * K} ${h} 0 ${h / 2 + rx * K} 0 ${h / 2}`;
              d += ` C 0 ${h / 2 - rx * K} ${h / 2 - rx * K} 0 ${h / 2} 0`;
              d += " Z";

              const vb = `${-pad} ${-pad} ${w + 2 * pad} ${h + 2 * pad}`;

              return (
                <svg
                  aria-hidden
                  viewBox={vb}
                  preserveAspectRatio="none"
                  className="absolute inset-0 w-full h-full"
                >
                  <path
                    d={d}
                    fill="var(--paper)"
                    stroke="currentColor"
                    strokeWidth={1.5}
                    strokeLinejoin="round"
                  />
                </svg>
              );
            })()}

            <div className="absolute inset-0 flex items-center justify-center px-16 md:px-32">
              <p className="text-center font-serif italic text-base md:text-2xl leading-snug">
                A neighbourhood florist for lovers, friends &amp; the occasional
                stranger — fresh stems, hand-tied, on the corner of Yonge.
              </p>
            </div>

            <Basket className="absolute -left-2 md:left-6 top-1/2 -translate-y-1/2" />
            <Stems  className="absolute -right-2 md:right-6 top-1/2 -translate-y-1/2" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Basket({ className = "" }: { className?: string }) {
  return (
    <svg className={className} width="60" height="60" viewBox="0 0 64 64" fill="none">
      <ellipse cx="32" cy="44" rx="22" ry="6" stroke="currentColor" strokeWidth="1.4" />
      <path d="M10 44 L14 24 H50 L54 44" stroke="currentColor" strokeWidth="1.4" fill="none" />
      <path d="M14 24 C 18 8, 46 8, 50 24" stroke="currentColor" strokeWidth="1.4" fill="none" />
      <circle cx="22" cy="20" r="3" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="32" cy="16" r="3" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="42" cy="20" r="3" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}
function Stems({ className = "" }: { className?: string }) {
  return (
    <svg className={className} width="60" height="60" viewBox="0 0 64 64" fill="none">
      <path d="M22 54 L22 26" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M42 54 L42 30" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="22" cy="20" r="6" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="42" cy="24" r="6" stroke="currentColor" strokeWidth="1.2" />
      <path d="M22 38 C 16 38, 14 35, 13 31" stroke="currentColor" strokeWidth="1" fill="none" />
      <path d="M42 42 C 48 42, 50 39, 51 35" stroke="currentColor" strokeWidth="1" fill="none" />
    </svg>
  );
}
