/**
 * Two-row checker divider strip in the WILD STEMS style — orange/cream
 * on top, pink/cream below. Variants override colors.
 */
type Variant = "orange" | "pink" | "ink";

export default function Checker({
  variants = ["orange", "pink"],
  height = 22,
}: {
  variants?: Variant[];
  height?: number;
}) {
  return (
    <div aria-hidden className="w-full">
      {variants.map((v, i) => (
        <div
          key={i}
          className={`checker w-full ${v === "pink" ? "pink" : v === "ink" ? "ink" : ""}`}
          style={{ height }}
        />
      ))}
    </div>
  );
}
