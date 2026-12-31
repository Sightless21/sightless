import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import styles from "./kbd.module.css";

export const p5rKbdVariants = cva(styles.kbd, {
  variants: {
    variant: {
      paper: styles.variantPaper,
      blue: styles.variantBlue,
      ink: styles.variantInk,
    },
    size: {
      default: "",
      sm: styles.sizeSm,
    },
  },
  defaultVariants: {
    variant: "paper",
    size: "default",
  },
});

export type P5RKbdProps = ComponentProps<"kbd"> &
  VariantProps<typeof p5rKbdVariants>;

export function P5RKbd({
  className,
  variant,
  size,
  children,
  ...props
}: P5RKbdProps) {
  return (
    <kbd
      data-slot="p5r-kbd"
      className={cn(p5rKbdVariants({ variant, size }), className)}
      {...props}
    >
      <span className={styles.inner}>{children}</span>
    </kbd>
  );
}

export function P5RKbdGroup({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      data-slot="p5r-kbd-group"
      className={cn(styles.group, className)}
      {...props}
    />
  );
}
