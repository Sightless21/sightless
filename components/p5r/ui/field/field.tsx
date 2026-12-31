import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import styles from "./field.module.css";

export function P5RField({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="p5r-field" className={cn(styles.field, className)} {...props} />;
}

export function P5RLabel({ className, ...props }: ComponentProps<"label">) {
  return <label data-slot="p5r-label" className={cn(styles.label, className)} {...props} />;
}

export function P5RInput({ className, ...props }: ComponentProps<"input">) {
  return <input data-slot="p5r-input" className={cn(styles.control, className)} {...props} />;
}

export function P5RTextarea({ className, ...props }: ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="p5r-textarea"
      className={cn(styles.control, styles.textarea, className)}
      {...props}
    />
  );
}

export function P5RSelect({ className, ...props }: ComponentProps<"select">) {
  return <select data-slot="p5r-select" className={cn(styles.control, className)} {...props} />;
}
