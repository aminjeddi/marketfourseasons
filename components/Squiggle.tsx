type Props = {
  className?: string;
  strokeWidth?: number;
  count?: number;
  amplitude?: number;
  height?: number;
};

/** Hand-drawn-feeling wavy horizontal line, full-width via preserveAspectRatio="none". */
export default function Squiggle({
  className = "",
  strokeWidth = 1.6,
  count = 36,
  amplitude = 5,
  height = 14,
}: Props) {
  const w = 1000;
  const h = height;
  const mid = h / 2;
  const step = w / count;

  let d = `M0 ${mid}`;
  for (let i = 0; i < count; i++) {
    const x1 = step * i + step / 4;
    const y1 = i % 2 === 0 ? mid - amplitude : mid + amplitude;
    const x2 = step * i + step / 2;
    const x3 = step * i + (3 * step) / 4;
    const y3 = i % 2 === 0 ? mid + amplitude : mid - amplitude;
    const x4 = step * (i + 1);
    d += ` Q ${x1} ${y1}, ${x2} ${mid} Q ${x3} ${y3}, ${x4} ${mid}`;
  }

  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${w} ${h}`}
      preserveAspectRatio="none"
      className={`block w-full ${className}`}
      style={{ height: h }}
    >
      <path
        d={d}
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </svg>
  );
}
