"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { useMounted } from "./useMounted";
import styles from "./TripPlanner.module.css";

type Flake = {
  x: number;
  y: number;
  r: number;
  v: number;
};

/** Falling snow that piles up on the top edges of every `[data-snow]` card. */
export function SnowCanvas({ on }: { on: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const onRef = useRef(on);
  const mounted = useMounted();

  useEffect(() => {
    onRef.current = on;
  }, [on]);

  useEffect(() => {
    if (!mounted) return;
    const cv = canvasRef.current;
    if (!cv) return;
    const g = cv.getContext("2d");
    if (!g) return;

    const piles: Record<string, number[]> = {};
    const flakes: Flake[] = Array.from({ length: 150 }, () => ({
      x: Math.random(),
      y: Math.random() * window.innerHeight,
      r: 1.8 + Math.random() * 2.8,
      v: 0.4 + Math.random(),
    }));

    let raf = 0;
    const tick = () => {
      const W = (cv.width = window.innerWidth);
      const H = (cv.height = window.innerHeight);
      if (onRef.current) {
        const boxes = Array.from(
          document.querySelectorAll<HTMLElement>("[data-snow]"),
        ).map((el) => {
          const key = el.dataset.k ?? "";
          return {
            b: el.getBoundingClientRect(),
            h: piles[key] || (piles[key] = Array(40).fill(0)),
          };
        });
        g.fillStyle = "#fff";
        g.strokeStyle = "#9dbdac";
        g.lineWidth = 0.6;
        for (const k of flakes) {
          const old = k.y;
          k.y += k.v;
          const x = k.x * W + Math.sin(k.y / 40 + k.r * 9) * 12;
          for (const { b, h } of boxes) {
            if (
              x > b.left + 12 &&
              x < b.right - 12 &&
              old <= b.top &&
              k.y > b.top
            ) {
              const j = Math.floor(((x - b.left) / b.width) * 40);
              [j - 1, j, j + 1].forEach((q, n) => {
                if (q >= 0 && q < 40) {
                  h[q] = Math.min(11, h[q] + (n === 1 ? 1 : 0.5));
                }
              });
              k.y = H + 9;
              break;
            }
          }
          if (k.y > H) {
            k.y = -5;
            k.x = Math.random();
          }
          g.beginPath();
          g.arc(x, k.y, k.r, 0, 7);
          g.fill();
          g.stroke();
        }
        for (const { b, h } of boxes) {
          g.beginPath();
          g.moveTo(b.left + 10, b.top + 2);
          h.forEach((v, j) =>
            g.lineTo(b.left + 10 + (j * (b.width - 20)) / 39, b.top + 2 - v),
          );
          g.lineTo(b.right - 10, b.top + 2);
          g.fill();
          g.stroke();
        }
      }
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(raf);
  }, [mounted]);

  if (!mounted) return null;
  return createPortal(
    <canvas ref={canvasRef} className={styles.sky} aria-hidden="true" />,
    document.body,
  );
}
