import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import styles from "./badge.module.css";

export const p5rBadgeVariants = cva(styles.badge, {
  variants: {
    variant: {
      blue: styles.variantBlue,
      paper: styles.variantPaper,
      ink: styles.variantInk,
    },
    font: {
      p5: "",
      clean: styles.fontClean,
    },
  },
  defaultVariants: {
    variant: "blue",
    font: "p5",
  },
});

export type P5RBadgeProps = ComponentProps<"span"> &
  VariantProps<typeof p5rBadgeVariants>;

export function P5RBadge({
  className,
  variant,
  font,
  children,
  ...props
}: P5RBadgeProps) {
  return (
    <span
      data-slot="p5r-badge"
      className={cn(p5rBadgeVariants({ variant, font }), className)}
      {...props}
    >
      <span className={styles.inner}>{children}</span>
    </span>
  );
}
