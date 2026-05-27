"use client";

import { Reveal } from "./Reveal";
import Scallop from "./Scallop";

export default function About() {
  return (
    <section id="about" className="relative py-16 md:py-24 bg-sky">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10 grid md:grid-cols-2 gap-10 md:gap-16 items-center">
        {/* left – cream card with text */}
        <Reveal>
          <div className="bg-paper border hairline rounded-[28px] p-8 md:p-12">
            <p className="font-mono text-[11px] tracking-[0.3em] uppercase mb-6">
              Who we are
            </p>
            <p className="text-[15px] md:text-[17px] leading-relaxed opacity-90 max-w-md">
              Market Four Seasons is a neighbourhood florist built around the
              quiet ritual of choosing flowers. Fresh stems every morning,
              arranged by hand, wrapped with care — for any occasion, or no
              occasion at all.
            </p>

            <p className="mt-8 font-mono text-[11px] tracking-[0.3em] uppercase mb-3">
              Our Specialties
            </p>
            <ul className="font-serif italic text-lg md:text-xl space-y-1.5">
              <li>· Seasonal wildflowers</li>
              <li>· Hand-tied bouquets</li>
              <li>· Build-your-own arrangements</li>
              <li>· Outdoor planters, all four seasons</li>
            </ul>

          </div>
        </Reveal>

        {/* right – scalloped image */}
        <Reveal delay={0.1}>
          <div className="relative" style={{ aspectRatio: "4 / 5" }}>
            <Scallop bumpsX={22} bumpsY={26} fill="var(--paper)" />
            <div className="absolute inset-[3%] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=1600&q=80"
                alt="Hands wrapping a fresh bouquet"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
