export default function Marquee() {
  const items = [
    "Fresh-cut daily",
    "Build your own bouquet",
    "Free gift wrap",
    "Same-day delivery",
    "Hand-tied with care",
    "Open Tuesday — Sunday",
  ];
  const row = [...items, ...items, ...items];

  return (
    <div className="overflow-hidden bg-sage py-3 md:py-4 border-y hairline">
      <div className="flex whitespace-nowrap marquee-track-slow">
        {row.map((t, i) => (
          <span
            key={i}
            className="px-6 font-serif italic text-2xl md:text-4xl inline-flex items-center"
          >
            {t}
            <span className="mx-6 inline-block h-1.5 w-1.5 rounded-full bg-ink" />
          </span>
        ))}
      </div>
    </div>
  );
}
