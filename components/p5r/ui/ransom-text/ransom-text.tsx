"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import styles from "./ransom-text.module.css";

const TONES = [styles.paper, styles.blue, styles.black];
const ROTATIONS = [-4, 3, -2, 4, -3, 2];

export function P5RRansomText({
  text,
  as: Tag = "h1",
  className,
}: {
  text: string;
  as?: "h1" | "h2" | "p" | "div";
  className?: string;
}) {
  const chars = Array.from(text);

  return (
    <Tag data-slot="p5r-ransom-text" className={cn(styles.line, className)} aria-label={text}>
      {chars.map((ch, idx) => {
        if (ch === " ") {
          return <span key={`sp-${idx}`} style={{ width: "0.3em" }} aria-hidden="true" />;
        }
        const rot = ROTATIONS[idx % ROTATIONS.length];
        return (
          <motion.span
            key={`${ch}-${idx}`}
            className={cn(styles.tile, TONES[idx % TONES.length])}
            initial={{ opacity: 0, y: 42, rotate: rot * 2.6, scale: 0.72 }}
            animate={{ opacity: 1, y: idx % 2 === 0 ? 0 : -6, rotate: rot, scale: 1 }}
            transition={{
              delay: 0.06 + idx * 0.04,
              type: "spring",
              stiffness: 320,
              damping: 20,
            }}
            whileHover={{ y: -12, rotate: 0, scale: 1.1 }}
            aria-hidden="true"
          >
            {ch}
          </motion.span>
        );
      })}
    </Tag>
  );
}
