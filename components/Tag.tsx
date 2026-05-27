/**
 * Non-interactive label pill — used for section headings ("Bouquets",
 * "Four Seasons", etc). Looks similar to <Pill> but renders a <span>
 * with no hover behavior so it doesn't read as a clickable button.
 */
export default function Tag({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full border border-ink/80 bg-paper px-4 py-1.5 md:px-5 md:py-2 font-mono text-[10px] md:text-[11px] tracking-[0.3em] uppercase ${className}`}
    >
      {children}
    </span>
  );
}
