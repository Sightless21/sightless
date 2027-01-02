"use client";

import { Headphones } from "lucide-react";
import {
  P5RArrow,
  P5RBadge,
  P5RCard,
  P5RCardContent,
  P5RCardDescription,
  P5RCardFooter,
  P5RCardHeader,
  P5RCardTitle,
  P5RPageBanner,
  P5RPageBannerAccent,
  P5RPageBannerDescription,
  P5RPageBannerTitle,
  P5RStar,
  p5rButtonVariants,
} from "@/components/p5r/ui";
import { P5RLink } from "@/components/p5r/P5RTransition/P5RTransition";
import type { ToeicTestSummary } from "@/lib/toeic";
import styles from "./ToeicListView.module.css";

export function ToeicListView({ tests }: { tests: ToeicTestSummary[] }) {
  return (
    <div>
      <P5RPageBanner>
        <P5RBadge>
          <P5RStar size={11} />
          TOEIC // LISTENING STUDIO
        </P5RBadge>
        <P5RPageBannerTitle>
          Listening <P5RPageBannerAccent>Drills</P5RPageBannerAccent>
        </P5RPageBannerTitle>
        <P5RPageBannerDescription>
          TOEIC Listening only — Parts 1–4. Sliced per-question lossless audio (.m4a) with instant
          jumping, playback speed control, transcripts, bilingual choices, and detailed explanations.
        </P5RPageBannerDescription>
      </P5RPageBanner>

      <div className={styles.grid}>
        {tests.map((test, idx) => (
          <P5RCard key={test.id} variant={idx % 2 === 0 ? "paper" : "blue"}>
            <P5RCardHeader>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
                <P5RBadge variant={idx % 2 === 0 ? "blue" : "paper"}>{test.code}</P5RBadge>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.78rem", fontWeight: 700 }}>
                  LISTENING ONLY · {test.totalQuestions} Q
                </span>
              </div>
              <P5RCardTitle>{test.title}</P5RCardTitle>
              <P5RCardDescription>{test.subtitle}</P5RCardDescription>
            </P5RCardHeader>

            <P5RCardContent>
              <div className={styles.partPills}>
                {test.parts.map((part) => (
                  <span key={part} className={styles.partPill}>
                    PART {part}
                  </span>
                ))}
              </div>
            </P5RCardContent>

            <P5RCardFooter>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontFamily: "var(--font-mono)", fontSize: "0.74rem", fontWeight: 700 }}>
                <Headphones size={15} />
                LOSSLESS M4A
              </span>
              <P5RLink
                href={`/toeic/${test.id}`}
                stampLabel={test.id.toUpperCase()}
                stampSub="LISTENING TEST"
                className={p5rButtonVariants({ variant: idx % 2 === 0 ? "blue" : "paper", size: "sm" })}
              >
                <span style={{ display: "inline-flex", alignItems: "center", gap: 6, transform: "skewX(12deg)" }}>
                  Open Test
                  <P5RArrow size={14} />
                </span>
              </P5RLink>
            </P5RCardFooter>
          </P5RCard>
        ))}
      </div>

      <section className={styles.guide}>
        <P5RBadge variant="blue">REPO STRUCTURE</P5RBadge>
        <h2 className={styles.guideTitle}>Ready for More Listening Sets</h2>
        <p className={styles.guideText}>
          This studio is Listening only (Parts 1–4). Drop new test audio under <code style={{ fontFamily: "var(--font-mono)" }}>public/toeic/&lt;id&gt;/</code>,
          add <code style={{ fontFamily: "var(--font-mono)" }}>content/toeic/&lt;id&gt;/test.json</code>,
          and register it in <code style={{ fontFamily: "var(--font-mono)" }}>content/toeic/tests.json</code>.
          See <code style={{ fontFamily: "var(--font-mono)" }}>content/toeic/README.md</code> for the exact template.
        </p>
      </section>
    </div>
  );
}
