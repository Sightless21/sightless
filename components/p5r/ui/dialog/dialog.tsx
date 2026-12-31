"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, type ComponentProps, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { P5RCloseIcon } from "../../P5RShapes";
import { P5RButton } from "../button/button";
import styles from "./dialog.module.css";

export type P5RDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: ReactNode;
  className?: string;
  showCloseButton?: boolean;
};

export function P5RDialog({
  open,
  onOpenChange,
  children,
  className,
  showCloseButton = true,
}: P5RDialogProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onOpenChange(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onOpenChange]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          key="p5r-dialog-backdrop"
          data-slot="p5r-dialog-backdrop"
          className={styles.backdrop}
          role="dialog"
          aria-modal="true"
          onClick={() => onOpenChange(false)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            data-slot="p5r-dialog-content"
            className={cn(styles.content, className)}
            onClick={(e) => e.stopPropagation()}
            initial={{ scale: 0.88, rotate: -3, y: 28, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, rotate: 2, y: 18, opacity: 0 }}
            transition={{ duration: 0.26 }}
          >
            {showCloseButton ? (
              <P5RButton
                variant="ink"
                size="icon"
                aria-label="Close dialog"
                onClick={() => onOpenChange(false)}
                style={{ position: "absolute", top: 18, right: 18 }}
              >
                <P5RCloseIcon size={18} />
              </P5RButton>
            ) : null}
            {children}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export function P5RDialogHeader({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="p5r-dialog-header"
      className={cn(styles.header, className)}
      {...props}
    />
  );
}

export function P5RDialogTitle({ className, ...props }: ComponentProps<"h2">) {
  return (
    <h2
      data-slot="p5r-dialog-title"
      className={cn(styles.title, className)}
      {...props}
    />
  );
}

export function P5RDialogDescription({ className, ...props }: ComponentProps<"p">) {
  return (
    <p
      data-slot="p5r-dialog-description"
      className={cn(styles.description, className)}
      {...props}
    />
  );
}

export function P5RDialogBody({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="p5r-dialog-body"
      className={cn(styles.body, className)}
      {...props}
    />
  );
}

export function P5RDialogFooter({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="p5r-dialog-footer"
      className={cn(styles.footer, className)}
      {...props}
    />
  );
}
