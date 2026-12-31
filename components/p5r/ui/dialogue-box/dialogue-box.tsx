import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";
import styles from "./dialogue-box.module.css";

export type P5RDialogueBoxProps = ComponentProps<"div"> & {
  speaker: ReactNode;
};

export function P5RDialogueBox({
  speaker,
  className,
  children,
  ...props
}: P5RDialogueBoxProps) {
  return (
    <div data-slot="p5r-dialogue-box" className={cn(styles.box, className)} {...props}>
      <div className={styles.speaker}>
        <span className={styles.speakerInner}>{speaker}</span>
      </div>
      <div className={styles.body}>{children}</div>
    </div>
  );
}
