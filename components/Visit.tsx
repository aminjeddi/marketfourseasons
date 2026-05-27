"use client";

import { motion } from "framer-motion";
import { Reveal } from "./Reveal";
import Pill from "./Pill";
import Tag from "./Tag";

export default function Visit() {
  return (
    <section id="visit" className="py-16 md:py-24 bg-sage">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="flex flex-col items-center text-center mb-12 md:mb-16 gap-4">
          <Tag>Visit</Tag>
          <h2 className="font-serif font-semibold text-5xl md:text-7xl tracking-tight">
            Come say hello.
          </h2>
        </div>

        <div className="bg-paper border hairline rounded-[28px] p-8 md:p-12 grid md:grid-cols-3 gap-10 md:gap-14">
          <Reveal delay={0.05}>
            <div>
              <p className="font-mono text-[11px] tracking-[0.3em] uppercase opacity-60 mb-3">
                Address
              </p>
              <p className="font-serif text-xl md:text-2xl leading-snug">
                2032 Avenue Rd<br />
                North York, ON M5M 4A4
              </p>
              <a
                href="https://www.google.com/maps/search/?api=1&query=2032+Avenue+Rd+North+York+ON+M5M+4A4"
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-block font-mono text-[11px] tracking-[0.25em] uppercase opacity-70 hover:opacity-100 border-b hairline pb-0.5"
              >
                Get directions →
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div>
              <p className="font-mono text-[11px] tracking-[0.3em] uppercase opacity-60 mb-3">
                Hours
              </p>
              <ul className="font-serif text-lg md:text-xl space-y-1">
                <li className="flex justify-between gap-4"><span>Mon — Sun</span><span className="opacity-70">9 — 6</span></li>
                <li className="flex justify-between gap-4 opacity-60"><span>Open daily</span><span>Year-round</span></li>
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.25}>
            <div>
              <p className="font-mono text-[11px] tracking-[0.3em] uppercase opacity-60 mb-3">
                Get in touch
              </p>
              <p className="font-serif text-lg md:text-xl leading-snug">
                <a href="tel:+14164810102" className="hover:opacity-60 transition-opacity">
                  +1 (416) 481 — 0102
                </a>
                <br />
                <a
                  href="mailto:hello@marketfourseasons.com"
                  className="opacity-70 hover:opacity-100 transition-opacity"
                >
                  hello@marketfourseasons.com
                </a>
              </p>
              <motion.div
                whileHover={{ x: 4 }}
                transition={{ duration: 0.4 }}
                className="mt-8 inline-block"
              >
                <Pill href="tel:+14164810102" variant="solid">
                  Call the shop →
                </Pill>
              </motion.div>
            </div>
          </Reveal>
        </div>

        {/* embedded map */}
        <Reveal delay={0.2}>
          <div className="mt-6 md:mt-8 overflow-hidden rounded-[28px] border hairline bg-paper">
            <iframe
              title="Map to Market Four Seasons, 2032 Avenue Rd, North York"
              src="https://www.google.com/maps?q=2032+Avenue+Rd,+North+York,+ON+M5M+4A4&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="block w-full h-[320px] md:h-[440px] grayscale-[15%] contrast-[0.98]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
