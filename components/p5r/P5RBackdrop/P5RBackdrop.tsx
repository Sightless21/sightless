"use client";

import { AnimatePresence, motion } from "motion/react";
import type { CSSProperties } from "react";
import { P5RStar, P5RStarburst } from "../P5RShapes";
import styles from "./P5RBackdrop.module.css";

type StageId =
  | "home"
  | "work"
  | "blog"
  | "blogPost"
  | "bookshelf"
  | "toeic"
  | "toeicTest"
  | "contact"
  | "trip";

function resolveStage(pathname: string): StageId {
  if (pathname === "/") return "home";
  if (pathname.startsWith("/work")) return "work";
  if (pathname.startsWith("/blog/")) return "blogPost";
  if (pathname.startsWith("/blog")) return "blog";
  if (pathname.startsWith("/bookshelf")) return "bookshelf";
  if (pathname.startsWith("/toeic/")) return "toeicTest";
  if (pathname.startsWith("/toeic")) return "toeic";
  if (pathname.startsWith("/contact")) return "contact";
  if (pathname.startsWith("/trip")) return "trip";
  return "home";
}

const BOOK_SPINES: Array<{ bw: string; bh: string; bg: string; bd: string; dur: string; delay: string }> = [
  { bw: "42px", bh: "44vh", bg: "var(--blue-deep)", bd: "var(--paper)", dur: "9s", delay: "-1s" },
  { bw: "58px", bh: "62vh", bg: "var(--blue)", bd: "var(--black)", dur: "11s", delay: "-3s" },
  { bw: "36px", bh: "38vh", bg: "rgba(242, 241, 232, 0.2)", bd: "var(--paper)", dur: "8s", delay: "-2s" },
  { bw: "66px", bh: "74vh", bg: "var(--black-2)", bd: "var(--blue)", dur: "12s", delay: "-5s" },
  { bw: "46px", bh: "52vh", bg: "var(--blue)", bd: "var(--paper)", dur: "10s", delay: "-4s" },
  { bw: "54px", bh: "68vh", bg: "var(--blue-deep)", bd: "var(--black)", dur: "9.5s", delay: "-6s" },
];

const BEAT_STEPS: Array<{ peak: number; dur: string; delay: string; bg: string }> = [
  { peak: 0.48, dur: "1.6s", delay: "-0.1s", bg: "var(--blue-deep)" },
  { peak: 0.88, dur: "2.0s", delay: "-0.5s", bg: "var(--blue)" },
  { peak: 0.62, dur: "1.4s", delay: "-0.9s", bg: "var(--blue-deep)" },
  { peak: 0.94, dur: "2.2s", delay: "-0.3s", bg: "var(--blue)" },
  { peak: 0.42, dur: "1.8s", delay: "-1.1s", bg: "rgba(242, 241, 232, 0.22)" },
  { peak: 0.78, dur: "1.7s", delay: "-0.6s", bg: "var(--blue)" },
  { peak: 0.56, dur: "2.1s", delay: "-1.3s", bg: "var(--blue-deep)" },
  { peak: 0.9, dur: "1.5s", delay: "-0.2s", bg: "var(--blue)" },
  { peak: 0.46, dur: "1.9s", delay: "-0.8s", bg: "var(--blue-deep)" },
  { peak: 0.84, dur: "2.3s", delay: "-1.4s", bg: "var(--blue)" },
  { peak: 0.66, dur: "1.6s", delay: "-0.4s", bg: "rgba(242, 241, 232, 0.18)" },
  { peak: 0.74, dur: "2.0s", delay: "-1.0s", bg: "var(--blue)" },
  { peak: 0.52, dur: "1.5s", delay: "-0.7s", bg: "var(--blue-deep)" },
  { peak: 0.92, dur: "2.1s", delay: "-1.2s", bg: "var(--blue)" },
];

function HomeStage() {
  return (
    <div className={`${styles.scene} ${styles.home}`}>
      <div className={`${styles.hardHalftone} ${styles.homeDots}`} />
      <div className={styles.homeBottomWedge} />
      <div className={styles.homeBackSlab} />
      <div className={styles.homeMainSlab} />
      <div className={styles.homeEdgeSlash} />
      <div className={styles.homeBurst}>
        <P5RStarburst size={640} className="w-full h-full" />
      </div>
      <span className={`${styles.starFloat} ${styles.homeStar1}`}>
        <P5RStar size={32} />
      </span>
      <span className={`${styles.starFloat} ${styles.homeStar2}`}>
        <P5RStar size={24} />
      </span>
      <span className={`${styles.starFloat} ${styles.homeStar3}`}>
        <P5RStar size={28} />
      </span>
      <span className={`${styles.starFloat} ${styles.homeStar4}`}>
        <P5RStar size={34} />
      </span>
    </div>
  );
}

function WorkStage() {
  return (
    <div className={`${styles.scene} ${styles.work}`}>
      <div className={styles.workDiagonalBand} />
      <div className={styles.workTopCut} />
      <div className={styles.workRightBlockShadow} />
      <div className={styles.workRightBlock} />
      <div className={`${styles.hardHalftone} ${styles.workDots}`} />
      <div className={styles.workStarEmblem}>
        <P5RStarburst size={310} className="w-full h-full" />
      </div>
      <span className={`${styles.starFloat} ${styles.workStar1}`}>
        <P5RStar size={28} />
      </span>
      <span className={`${styles.starFloat} ${styles.workStar2}`}>
        <P5RStar size={22} />
      </span>
    </div>
  );
}

function BlogStage({ calm }: { calm: boolean }) {
  return (
    <div className={`${styles.scene} ${styles.blog} ${calm ? styles.blogPost : ""}`}>
      <div className={styles.blogPanelCorner} />
      <div className={styles.blogStripBlue} />
      <div className={styles.blogStripPaper} />
      <div className={`${styles.hardHalftone} ${styles.blogHalftoneA}`} />
      <div className={`${styles.hardHalftone} ${styles.blogHalftoneB}`} />
      <span className={`${styles.starFloat} ${styles.blogStar1}`}>
        <P5RStar size={26} />
      </span>
      <span className={`${styles.starFloat} ${styles.blogStar2}`}>
        <P5RStar size={30} />
      </span>
    </div>
  );
}

function BookshelfStage() {
  return (
    <div className={`${styles.scene} ${styles.bookshelf}`}>
      <div className={`${styles.hardHalftone} ${styles.bookDots}`} />
      <div className={styles.bookDiagonalRibbon} />
      <div className={styles.bookSpines}>
        {BOOK_SPINES.map((spine, index) => (
          <span
            key={index}
            className={styles.bookBar}
            style={
              {
                "--bw": spine.bw,
                "--bh": spine.bh,
                "--bg": spine.bg,
                "--bd": spine.bd,
                "--dur": spine.dur,
                "--delay": spine.delay,
              } as CSSProperties
            }
          />
        ))}
      </div>
      <span className={`${styles.starFloat} ${styles.bookStar1}`}>
        <P5RStar size={24} />
      </span>
      <span className={`${styles.starFloat} ${styles.bookStar2}`}>
        <P5RStar size={30} />
      </span>
    </div>
  );
}

function ToeicStage({ focused }: { focused: boolean }) {
  return (
    <div className={`${styles.scene} ${styles.toeic} ${focused ? styles.toeicTest : ""}`}>
      <div className={styles.toeicChevronBand} />
      <div className={styles.toeicBurstCut}>
        <P5RStarburst size={560} className="w-full h-full" />
      </div>
      <div className={`${styles.hardHalftone} ${styles.toeicDots}`} />
      <div className={styles.toeicSteps}>
        {BEAT_STEPS.map((bar, index) => (
          <span
            key={index}
            className={styles.toeicStepBar}
            style={
              {
                "--peak": bar.peak,
                "--dur": bar.dur,
                "--delay": bar.delay,
                "--bar-bg": bar.bg,
              } as CSSProperties
            }
          />
        ))}
      </div>
    </div>
  );
}

function ContactStage() {
  return (
    <div className={`${styles.scene} ${styles.contact}`}>
      <div className={styles.contactStripes} />
      <div className={styles.contactSlashBar} />
      <div className={styles.contactCardCut}>
        <div className={styles.contactCardInner}>
          <div className={styles.contactCardStar}>
            <P5RStarburst size={180} />
          </div>
        </div>
      </div>
      <span className={`${styles.starFloat} ${styles.contactStar1}`}>
        <P5RStar size={34} />
      </span>
      <span className={`${styles.starFloat} ${styles.contactStar2}`}>
        <P5RStar size={26} />
      </span>
      <span className={`${styles.starFloat} ${styles.contactStar3}`}>
        <P5RStar size={22} />
      </span>
    </div>
  );
}

function renderStage(stage: StageId) {
  switch (stage) {
    case "home":
      return <HomeStage />;
    case "work":
      return <WorkStage />;
    case "blog":
      return <BlogStage calm={false} />;
    case "blogPost":
      return <BlogStage calm />;
    case "bookshelf":
      return <BookshelfStage />;
    case "toeic":
      return <ToeicStage focused={false} />;
    case "toeicTest":
      return <ToeicStage focused />;
    case "contact":
      return <ContactStage />;
    case "trip":
      return <div className={`${styles.scene} ${styles.trip}`} />;
  }
}

export function P5RBackdrop({ pathname }: { pathname: string }) {
  const stage = resolveStage(pathname);

  return (
    <div className={styles.stage} aria-hidden="true">
      <AnimatePresence mode="sync">
        <motion.div
          key={stage}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className={styles.scene}
        >
          {renderStage(stage)}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
