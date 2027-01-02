"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ComponentProps,
  type MouseEvent,
  type ReactNode,
} from "react";
import { P5RStarburst } from "../P5RShapes";
import styles from "./P5RTransition.module.css";

type TransitionState = {
  active: boolean;
  phase: "idle" | "cover" | "hold" | "reveal";
  label: string;
  sub: string;
};

type P5RTransitionContextValue = {
  navigate: (href: string, label?: string, sub?: string) => void;
  isTransitioning: boolean;
};

const P5RTransitionContext = createContext<P5RTransitionContextValue>({
  navigate: () => {},
  isTransitioning: false,
});

const LABEL_MAP: Record<string, { label: string; sub: string }> = {
  "/": { label: "HIDEOUT", sub: "BACK TO BASE" },
  "/work": { label: "MISSIONS", sub: "SELECT TARGET" },
  "/blog": { label: "DEV BLOG", sub: "FIELD DISPATCH" },
  "/bookshelf": { label: "BOOKSHELF", sub: "LIBRARY ARCHIVE" },
  "/toeic": { label: "TOEIC LISTENING", sub: "PARTS 1–4 ONLY" },
  "/contact": { label: "CALLING CARD", sub: "SEND NOTICE" },
};

function resolveStamp(href: string, explicitLabel?: string, explicitSub?: string) {
  if (explicitLabel) {
    return { label: explicitLabel, sub: explicitSub ?? "TAKE YOUR TIME" };
  }
  if (LABEL_MAP[href]) return LABEL_MAP[href];
  if (href.startsWith("/blog/")) return { label: "READING", sub: "DEV DISPATCH" };
  return { label: "LOADING", sub: "TAKE YOUR TIME" };
}

export function P5RTransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const timersRef = useRef<number[]>([]);
  const [state, setState] = useState<TransitionState>({
    active: false,
    phase: "idle",
    label: "HIDEOUT",
    sub: "TAKE YOUR TIME",
  });

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => () => clearTimers(), []);

  const navigate = useCallback(
    (href: string, explicitLabel?: string, explicitSub?: string) => {
      if (href === pathname) return;
      clearTimers();

      const stamp = resolveStamp(href, explicitLabel, explicitSub);
      setState({ active: true, phase: "cover", label: stamp.label, sub: stamp.sub });

      // Slow, theatrical Persona 5 Royal pacing (~1.2s total)
      timersRef.current.push(
        window.setTimeout(() => {
          setState((prev) => ({ ...prev, phase: "hold" }));
          router.push(href);
        }, 420),
      );

      timersRef.current.push(
        window.setTimeout(() => {
          window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
          setState((prev) => ({ ...prev, phase: "reveal" }));
        }, 780),
      );

      timersRef.current.push(
        window.setTimeout(() => {
          setState((prev) => ({ ...prev, active: false, phase: "idle" }));
        }, 1220),
      );
    },
    [pathname, router],
  );

  return (
    <P5RTransitionContext.Provider value={{ navigate, isTransitioning: state.active }}>
      {children}

      <AnimatePresence>
        {state.active ? (
          <motion.div
            key="p5r-slash-overlay"
            className={styles.overlay}
            aria-hidden="true"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.12 } }}
          >
            <motion.div
              className={`${styles.blade} ${styles.bladeBack}`}
              initial={{ x: "-115%", skewX: -14, rotate: -4 }}
              animate={
                state.phase === "reveal"
                  ? { x: "115%", skewX: -14, rotate: -4 }
                  : { x: "0%", skewX: -14, rotate: -4 }
              }
              transition={{ duration: 0.42, ease: [0.76, 0, 0.24, 1] }}
            />

            <motion.div
              className={`${styles.blade} ${styles.bladeMid}`}
              initial={{ x: "115%", skewX: -10, rotate: 3 }}
              animate={
                state.phase === "reveal"
                  ? { x: "-115%", skewX: -10, rotate: 3 }
                  : { x: "0%", skewX: -10, rotate: 3 }
              }
              transition={{ duration: 0.44, delay: 0.05, ease: [0.76, 0, 0.24, 1] }}
            />

            <motion.div
              className={`${styles.blade} ${styles.bladeFront}`}
              initial={{ x: "-120%", skewX: -12, rotate: -2 }}
              animate={
                state.phase === "reveal"
                  ? { x: "120%", skewX: -12, rotate: -2 }
                  : { x: "0%", skewX: -12, rotate: -2 }
              }
              transition={{ duration: 0.4, delay: 0.09, ease: [0.76, 0, 0.24, 1] }}
            >
              <motion.div
                className={styles.center}
                initial={{ scale: 0.55, rotate: -14, opacity: 0 }}
                animate={
                  state.phase === "reveal"
                    ? { scale: 1.32, rotate: 10, opacity: 0 }
                    : { scale: 1, rotate: 0, opacity: 1 }
                }
                transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
              >
                <motion.div
                  className={styles.burst}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                >
                  <P5RStarburst size={500} className="w-full h-full" />
                </motion.div>
                <div className={styles.label}>{state.label}</div>
                <div className={styles.sub}>{state.sub}</div>
              </motion.div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </P5RTransitionContext.Provider>
  );
}

export function useP5RTransition() {
  return useContext(P5RTransitionContext);
}

type P5RLinkProps = ComponentProps<typeof Link> & {
  stampLabel?: string;
  stampSub?: string;
};

export function P5RLink({
  href,
  stampLabel,
  stampSub,
  onClick,
  ...props
}: P5RLinkProps) {
  const { navigate } = useP5RTransition();
  const target = typeof href === "string" ? href : href.pathname ?? "/";

  function handleClick(e: MouseEvent<HTMLAnchorElement>) {
    onClick?.(e);
    if (
      e.defaultPrevented ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0 ||
      target.startsWith("http") ||
      target.startsWith("mailto:") ||
      target.startsWith("#")
    ) {
      return;
    }
    e.preventDefault();
    navigate(target, stampLabel, stampSub);
  }

  return <Link href={href} onClick={handleClick} {...props} />;
}
