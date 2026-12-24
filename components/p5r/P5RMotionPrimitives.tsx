"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

export function P5RSlam({
  children,
  delay = 0,
  x = 0,
  y = 28,
  rotate = -1.5,
  className,
}: {
  children: ReactNode;
  delay?: number;
  x?: number;
  y?: number;
  rotate?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, x, y, rotate, scale: 0.96 }}
      whileInView={{ opacity: 1, x: 0, y: 0, rotate: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
