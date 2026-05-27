import { ComponentPropsWithoutRef } from "react";

type Variant = "outline" | "solid";

type Props = ComponentPropsWithoutRef<"a"> & {
  variant?: Variant;
};

export default function Pill({
  variant = "outline",
  className = "",
  children,
  ...rest
}: Props) {
  const base =
    "inline-flex items-center gap-2 rounded-full px-4 py-1.5 md:px-5 md:py-2 text-[10px] md:text-[11px] tracking-[0.22em] uppercase font-mono transition-colors";
  const styles =
    variant === "solid"
      ? "bg-ink text-paper hover:bg-paper hover:text-ink hover:ring-1 hover:ring-ink"
      : "border border-ink text-ink bg-paper hover:bg-ink hover:text-paper";
  return (
    <a className={`${base} ${styles} ${className}`} {...rest}>
      {children}
    </a>
  );
}
