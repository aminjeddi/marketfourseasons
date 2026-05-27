/**
 * Scalloped rectangular frame.
 *
 * Renders an SVG whose viewBox stretches to fill its parent (via
 * preserveAspectRatio="none"). The path goes once around the perimeter
 * with semicircular bumps on each of the four edges, then closes.
 *
 * Uses cubic Bézier approximations of half-circles rather than SVG arcs
 * because <path> arcs render incorrectly under non-uniform scaling
 * (preserveAspectRatio="none") — beziers transform cleanly under any
 * affine scale.
 *
 * Children should sit on top — give the parent `position: relative` and
 * inset them so they stay clear of the bumps.
 */
type Props = {
  /** number of scallop bumps along the horizontal edges */
  bumpsX?: number;
  /** number of scallop bumps along the vertical edges */
  bumpsY?: number;
  stroke?: string;
  strokeWidth?: number;
  fill?: string;
  className?: string;
};

// Magic constant for approximating a half-circle with one cubic Bézier:
//   control points sit at distance r * k perpendicular to the chord
const K = 1.333; // ~ (4/3) * tan(π/4)

export default function Scallop({
  bumpsX = 28,
  bumpsY = 16,
  stroke = "currentColor",
  strokeWidth = 1.6,
  fill = "var(--paper)",
  className = "",
}: Props) {
  const w = 1200;
  const h = 700;

  const bumpW = w / bumpsX;
  const bumpH = h / bumpsY;
  const rX = bumpW / 2; // bump height on top/bottom edges
  const rY = bumpH / 2; // bump width on left/right edges

  // Start at top-left corner, walk clockwise:
  //   top L→R · right T→B · bottom R→L · left B→T
  let d = `M 0 0`;

  // top edge — bumps pointing UP (y = -)
  for (let i = 0; i < bumpsX; i++) {
    const x0 = i * bumpW;
    const x1 = (i + 1) * bumpW;
    const cy = -rX * K;
    d += ` C ${x0} ${cy} ${x1} ${cy} ${x1} 0`;
  }

  // right edge — bumps pointing RIGHT (x = +)
  for (let i = 0; i < bumpsY; i++) {
    const y0 = i * bumpH;
    const y1 = (i + 1) * bumpH;
    const cx = w + rY * K;
    d += ` C ${cx} ${y0} ${cx} ${y1} ${w} ${y1}`;
  }

  // bottom edge — bumps pointing DOWN (y = +), right → left
  for (let i = 0; i < bumpsX; i++) {
    const x0 = w - i * bumpW;
    const x1 = w - (i + 1) * bumpW;
    const cy = h + rX * K;
    d += ` C ${x0} ${cy} ${x1} ${cy} ${x1} ${h}`;
  }

  // left edge — bumps pointing LEFT (x = -), bottom → top
  for (let i = 0; i < bumpsY; i++) {
    const y0 = h - i * bumpH;
    const y1 = h - (i + 1) * bumpH;
    const cx = -rY * K;
    d += ` C ${cx} ${y0} ${cx} ${y1} 0 ${y1}`;
  }

  d += " Z";

  // viewBox is padded so the bumps that stick out aren't clipped
  const padX = rX + strokeWidth;
  const padY = rY + strokeWidth;
  const vb = `${-padY} ${-padX} ${w + 2 * padY} ${h + 2 * padX}`;

  return (
    <svg
      aria-hidden
      viewBox={vb}
      preserveAspectRatio="none"
      className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}
    >
      <path
        d={d}
        fill={fill}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}
