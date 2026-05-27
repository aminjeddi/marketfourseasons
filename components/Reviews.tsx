"use client";

import { Reveal } from "./Reveal";
import Tag from "./Tag";

const reviews = [
  {
    quote:
      "One of the best floral shops I've been to. The customer service was top tier — I had no clue about flowers and was guided into the most beautiful build-your-own bouquet.",
    name: "R B",
  },
  {
    quote:
      "Beautiful flowers and excellent customer service — especially by Alexia. I cannot believe how quickly she puts together the most gorgeous bouquets.",
    name: "Jessica W.",
  },
  {
    quote:
      "This place is like a sacred garden. Such a nice place with a great variety. They make amazing arrangements and are very creative.",
    name: "Navid A.",
  },
  {
    quote:
      "Friendly service and amazing selection. You can build your own bouquet or buy premade — including wonderful seasonal planters.",
    name: "Nick B.",
  },
  {
    quote:
      "People deserve flowers no matter the occasion or lack thereof — and this is the place to get them.",
    name: "C W.",
  },
  {
    quote:
      "My favourite flower shop in Toronto. Great selection of fresh flowers and seasonal things like pumpkins and dried stems in the fall.",
    name: "Elizabeth P.",
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="py-16 md:py-24 bg-rose/60">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="flex flex-col items-center text-center mb-10 md:mb-14 gap-4">
          <Tag>Kind words</Tag>
          <h2 className="font-serif font-semibold text-4xl md:text-6xl tracking-tight max-w-3xl">
            A neighbourhood that keeps coming back.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {reviews.map((r, i) => (
            <Reveal key={i} delay={(i % 3) * 0.08}>
              <figure className="bg-paper border hairline rounded-[24px] p-7 md:p-8 h-full flex flex-col">
                <span className="font-serif text-4xl leading-none mb-3">
                  &ldquo;
                </span>
                <blockquote className="font-serif text-[16px] md:text-[18px] leading-snug">
                  {r.quote}
                </blockquote>
                <figcaption className="mt-6 font-mono text-[11px] tracking-[0.25em] uppercase opacity-70">
                  — {r.name}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
