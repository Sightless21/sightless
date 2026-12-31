import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import styles from "./chip.module.css";

export type P5RChipProps = ComponentProps<"button"> & {
  active?: boolean;
  font?: "p5" | "clean";
};

export function P5RChip({
  className,
  active = false,
  font = "p5",
  type = "button",
  children,
  ...props
}: P5RChipProps) {
  return (
    <button
      type={type}
      data-slot="p5r-chip"
      data-active={active || undefined}
      aria-pressed={active}
      className={cn(
        styles.chip,
        active && styles.active,
        font === "clean" && styles.fontClean,
        className,
      )}
      {...props}
    >
      <span className={styles.inner}>{children}</span>
    </button>
  );
}
