import { cn } from "@/lib/utils";
import { P5RStar } from "../../P5RShapes";
import styles from "./ribbon.module.css";

export function P5RRibbon({
  items,
  className,
}: {
  items: string[];
  className?: string;
}) {
  return (
    <div data-slot="p5r-ribbon" className={cn(styles.ribbon, className)} aria-hidden="true">
      <div className={styles.track}>
        {[0, 1].map((dup) => (
          <div key={dup} className={styles.group}>
            {items.map((word) => (
              <span key={`${dup}-${word}`} className={styles.item}>
                {word}
                <P5RStar size={14} className={styles.star} />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
