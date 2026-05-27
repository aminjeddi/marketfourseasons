"use client";

import { motion } from "framer-motion";
import { Reveal } from "./Reveal";
import Pill from "./Pill";
import Tag from "./Tag";

/* tiny line-art doodles to sit at the top of each card */
function BasketIcon() {
  return (
    <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
      <path
        d="M14 26h36l-4 24a4 4 0 0 1-4 4H22a4 4 0 0 1-4-4l-4-24Z"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path d="M22 26c0-8 4-14 10-14s10 6 10 14" stroke="currentColor" strokeWidth="1.4" />
      <path d="M14 26h36" stroke="currentColor" strokeWidth="1.4" />
      <path d="M22 36v14M32 36v14M42 36v14" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}
function BoxIcon() {
  return (
    <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
      <path d="M10 22 L32 12 L54 22 V46 L32 56 L10 46 Z" stroke="currentColor" strokeWidth="1.4" />
      <path d="M10 22 L32 32 L54 22" stroke="currentColor" strokeWidth="1.4" />
      <path d="M32 32 V56" stroke="currentColor" strokeWidth="1.4" />
      <path d="M32 6 V14 M28 10 H36" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}
function BloomIcon() {
  return (
    <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
      <circle cx="32" cy="22" r="6" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="22" cy="28" r="6" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="42" cy="28" r="6" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="27" cy="36" r="6" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="37" cy="36" r="6" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="32" cy="30" r="3" fill="currentColor" />
      <path d="M32 42 V58" stroke="currentColor" strokeWidth="1.4" />
      <path d="M32 50 C 26 50, 24 47, 23 44" stroke="currentColor" strokeWidth="1.2" fill="none" />
      <path d="M32 54 C 38 54, 40 51, 41 48" stroke="currentColor" strokeWidth="1.2" fill="none" />
    </svg>
  );
}

const cards = [
  {
    icon: <BasketIcon />,
    title: "Build Your Own",
    body: "Walk in, take your time, pick your stems. We'll wrap it beautifully — gift-ready, on the house.",
    ctaLabel: "Visit the shop ↓",
    ctaHref: "#visit",
  },
  {
    icon: <BoxIcon />,
    title: "Delivery",
    body: "Same-day delivery across Toronto. Call before 1pm to order for the same afternoon.",
    ctaLabel: "Call to order →",
    ctaHref: "tel:+14164810102",
  },
  {
    icon: <BloomIcon />,
    title: "Bouquet Club",
    body: "Fresh, hand-tied flowers delivered weekly or every other Friday — switch it up by the season.",
    ctaLabel: "Sign up →",
    ctaHref:
      "mailto:hello@marketfourseasons.com?subject=Bouquet%20Club%20sign-up",
  },
];

export default function Bouquets() {
  return (
    <section id="bouquets" className="py-16 md:py-24 bg-peach">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="flex justify-center mb-10 md:mb-14">
          <Tag>Bouquets</Tag>
        </div>

        <div className="grid md:grid-cols-3 gap-5 md:gap-7">
          {cards.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08}>
              <motion.article
                whileHover={{ y: -4 }}
                transition={{ duration: 0.4 }}
                className="relative bg-paper border hairline rounded-[28px] p-8 md:p-10 flex flex-col items-center text-center min-h-[340px]"
              >
                <div className="mb-5 opacity-90">{c.icon}</div>
                <h3 className="font-serif font-semibold text-2xl md:text-3xl mb-3">
                  {c.title}
                </h3>
                <p className="text-[14px] md:text-[15px] opacity-80 leading-relaxed max-w-xs">
                  {c.body}
                </p>
                <div className="mt-auto pt-6">
                  <Pill href={c.ctaHref} variant="solid">
                    {c.ctaLabel}
                  </Pill>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
