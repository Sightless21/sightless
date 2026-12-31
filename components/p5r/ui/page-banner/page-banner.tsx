import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import styles from "./page-banner.module.css";

export function P5RPageBanner({ className, ...props }: ComponentProps<"section">) {
  return (
    <section
      data-slot="p5r-page-banner"
      className={cn(styles.banner, className)}
      {...props}
    />
  );
}

export function P5RPageBannerTitle({
  className,
  font = "p5",
  ...props
}: ComponentProps<"h1"> & { font?: "p5" | "clean" }) {
  return (
    <h1
      data-slot="p5r-page-banner-title"
      className={cn(styles.title, font === "clean" && styles.titleClean, className)}
      {...props}
    />
  );
}

export function P5RPageBannerAccent({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      data-slot="p5r-page-banner-accent"
      className={cn(styles.accent, className)}
      {...props}
    />
  );
}

export function P5RPageBannerDescription({
  className,
  font = "p5",
  ...props
}: ComponentProps<"p"> & { font?: "p5" | "clean" }) {
  return (
    <p
      data-slot="p5r-page-banner-description"
      className={cn(
        styles.description,
        font === "clean" && styles.descriptionClean,
        className,
      )}
      {...props}
    />
  );
}
