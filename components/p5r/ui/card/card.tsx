import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import styles from "./card.module.css";

export const p5rCardVariants = cva(styles.card, {
  variants: {
    variant: {
      paper: styles.variantPaper,
      blue: styles.variantBlue,
      ink: styles.variantInk,
    },
    interactive: {
      true: styles.interactive,
      false: "",
    },
  },
  defaultVariants: {
    variant: "paper",
    interactive: false,
  },
});

export type P5RCardProps = ComponentProps<"div"> &
  VariantProps<typeof p5rCardVariants>;

export function P5RCard({
  className,
  variant,
  interactive,
  ...props
}: P5RCardProps) {
  return (
    <div
      data-slot="p5r-card"
      className={cn(p5rCardVariants({ variant, interactive }), className)}
      {...props}
    />
  );
}

export function P5RCardHeader({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="p5r-card-header"
      className={cn(styles.header, className)}
      {...props}
    />
  );
}

export function P5RCardTitle({ className, ...props }: ComponentProps<"h3">) {
  return (
    <h3
      data-slot="p5r-card-title"
      className={cn(styles.title, className)}
      {...props}
    />
  );
}

export function P5RCardDescription({ className, ...props }: ComponentProps<"p">) {
  return (
    <p
      data-slot="p5r-card-description"
      className={cn(styles.description, className)}
      {...props}
    />
  );
}

export function P5RCardContent({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="p5r-card-content"
      className={cn(styles.content, className)}
      {...props}
    />
  );
}

export function P5RCardFooter({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="p5r-card-footer"
      className={cn(styles.footer, className)}
      {...props}
    />
  );
}
