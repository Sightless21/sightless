import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import styles from "./button.module.css";

export const p5rButtonVariants = cva(styles.button, {
  variants: {
    variant: {
      blue: styles.variantBlue,
      paper: styles.variantPaper,
      ink: styles.variantInk,
      ghost: styles.variantGhost,
    },
    size: {
      default: "",
      sm: styles.sizeSm,
      lg: styles.sizeLg,
      icon: styles.sizeIcon,
    },
    font: {
      p5: "",
      clean: styles.fontClean,
    },
    fullWidth: {
      true: styles.fullWidth,
      false: "",
    },
  },
  defaultVariants: {
    variant: "blue",
    size: "default",
    font: "p5",
    fullWidth: false,
  },
});

export type P5RButtonProps = ComponentProps<"button"> &
  VariantProps<typeof p5rButtonVariants>;

export function P5RButton({
  className,
  variant,
  size,
  font,
  fullWidth,
  type = "button",
  children,
  ...props
}: P5RButtonProps) {
  return (
    <button
      type={type}
      data-slot="p5r-button"
      className={cn(p5rButtonVariants({ variant, size, font, fullWidth }), className)}
      {...props}
    >
      <span className={styles.inner}>{children}</span>
    </button>
  );
}
