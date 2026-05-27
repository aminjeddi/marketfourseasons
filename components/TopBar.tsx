export default function TopBar() {
  const items = [
    "2032 Avenue Rd, North York",
    "Open daily · 9 a.m. — 6 p.m.",
    "Free gift wrapping, always",
    "Call the shop · 416 · 481 · 0102",
    "Build your own bouquet, stem by stem",
  ];
  const row = [...items, ...items, ...items, ...items];

  return (
    <div className="bg-ink text-paper overflow-hidden">
      <div className="flex whitespace-nowrap marquee-track py-2">
        {row.map((t, i) => (
          <span
            key={i}
            className="px-5 inline-flex items-center font-mono text-[11px] md:text-xs tracking-[0.25em] uppercase"
          >
            {t}
            <span className="mx-5 inline-block h-1 w-1 rounded-full bg-paper/70" />
          </span>
        ))}
      </div>
    </div>
  );
}
