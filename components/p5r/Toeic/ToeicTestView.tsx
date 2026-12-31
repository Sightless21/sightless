"use client";

import { ArrowLeft, ArrowRight, Eye, EyeOff, Headphones, RotateCcw, Volume2 } from "lucide-react";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import {
  P5RBadge,
  P5RButton,
  P5RCard,
  P5RChip,
  P5RPageBanner,
  P5RPageBannerAccent,
  P5RPageBannerDescription,
  P5RPageBannerTitle,
  P5RStar,
  p5rButtonVariants,
} from "@/components/p5r/ui";
import { P5RLink } from "@/components/p5r/P5RTransition/P5RTransition";
import type { ToeicLoadedTest, ToeicPart } from "@/lib/toeic";
import { cn } from "@/lib/utils";
import { ToeicAudioPlayer } from "./ToeicAudioPlayer";
import styles from "./ToeicTestView.module.css";

function audioUrl(prefix: string, rel: string) {
  return `${prefix.replace(/\/+$/, "")}/${rel.replace(/^\/+/, "")}`;
}

export function ToeicTestView({ loaded }: { loaded: ToeicLoadedTest }) {
  const { summary, data } = loaded;
  const storageKey = `sightless-toeic-${summary.id}`;

  const [partNum, setPartNum] = useState<number>(data.parts[0]?.part ?? 1);
  const [groupIndex, setGroupIndex] = useState<number>(0);
  const [passageMode, setPassageMode] = useState<"fullSet" | "passage">("fullSet");
  const [studyMode, setStudyMode] = useState<"practice" | "review">("practice");
  const [showThai, setShowThai] = useState<boolean>(true);
  const [hideChoices, setHideChoices] = useState<boolean>(false);
  const [autoNext, setAutoNext] = useState<boolean>(false);
  const [showScript, setShowScript] = useState<boolean>(false);
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [jumpInput, setJumpInput] = useState<string>("");
  const [fullPartOpen, setFullPartOpen] = useState<boolean>(false);
  const [jumpToTime, setJumpToTime] = useState<number>(0);
  const [jumpNonce, setJumpNonce] = useState<number>(0);
  const [autoPlayNonce, setAutoPlayNonce] = useState<number>(0);

  useEffect(() => {
    let cancelled = false;
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved) as Record<number, string>;
        if (parsed && typeof parsed === "object") {
          queueMicrotask(() => {
            if (!cancelled) setAnswers(parsed);
          });
        }
      }
    } catch {
      // ignore storage errors
    }
    return () => {
      cancelled = true;
    };
  }, [storageKey]);

  function saveAnswer(qNum: number, choice: string) {
    setAnswers((prev) => {
      const next = { ...prev, [qNum]: choice };
      try {
        window.localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }

  function resetAll() {
    setAnswers({});
    setRevealed({});
    try {
      window.localStorage.removeItem(storageKey);
    } catch {
      // ignore
    }
  }

  const activePart: ToeicPart | undefined =
    data.parts.find((p) => p.part === partNum) ?? data.parts[0];
  const activeGroup = activePart?.groups[groupIndex] ?? activePart?.groups[0];

  const allQuestionsFlat = useMemo(() => {
    const out: { number: number; part: number; groupIdx: number; answer: string }[] = [];
    for (const p of data.parts) {
      p.groups.forEach((g, idx) => {
        for (const q of g.questions) {
          out.push({ number: q.number, part: p.part, groupIdx: idx, answer: q.answer });
        }
      });
    }
    return out;
  }, [data.parts]);

  const totalAnswered = Object.keys(answers).length;
  const totalCorrect = allQuestionsFlat.reduce(
    (sum, item) => sum + (answers[item.number] === item.answer ? 1 : 0),
    0,
  );

  function goToQuestion(num: number) {
    const target = allQuestionsFlat.find((item) => item.number === num);
    if (!target) return;
    setPartNum(target.part);
    setGroupIndex(target.groupIdx);
    setAutoPlayNonce((n) => n + 1);
  }

  function handleJumpSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const num = Number(jumpInput.trim());
    if (Number.isInteger(num)) {
      goToQuestion(num);
      setJumpInput("");
    }
  }

  const currentPartIdx = data.parts.findIndex((p) => p.part === activePart?.part);
  const hasPrevGroup = Boolean(activePart && (groupIndex > 0 || currentPartIdx > 0));
  const hasNextGroup = Boolean(
    activePart &&
      (groupIndex < activePart.groups.length - 1 || currentPartIdx < data.parts.length - 1),
  );

  function moveGroup(delta: number, shouldAutoPlay = false) {
    if (!activePart) return;
    const nextIdx = groupIndex + delta;
    if (nextIdx >= 0 && nextIdx < activePart.groups.length) {
      setGroupIndex(nextIdx);
      if (shouldAutoPlay) setAutoPlayNonce((n) => n + 1);
      return;
    }
    const pIdx = data.parts.findIndex((p) => p.part === activePart.part);
    const nextPart = data.parts[pIdx + delta];
    if (nextPart) {
      setPartNum(nextPart.part);
      setGroupIndex(delta > 0 ? 0 : nextPart.groups.length - 1);
      if (shouldAutoPlay) setAutoPlayNonce((n) => n + 1);
    }
  }

  const groupStartInPart =
    activeGroup?.audio?.fullSet?.startInPart ??
    activeGroup?.questions[0]?.audio?.startInPart ??
    0;

  return (
    <div className={styles.root}>
      <div className={styles.topBar}>
        <P5RLink
          href="/toeic"
          stampLabel="TOEIC"
          stampSub="LISTENING STUDIO"
          className={p5rButtonVariants({ variant: "paper", size: "sm" })}
        >
          <span style={{ display: "inline-flex", alignItems: "center", gap: 6, transform: "skewX(12deg)" }}>
            <ArrowLeft size={14} />
            All Tests
          </span>
        </P5RLink>

        <div className={styles.scoreBox}>
          <span>SCORE: {totalCorrect}/{summary.totalQuestions}</span>
          <span>•</span>
          <span>ANSWERED: {totalAnswered}</span>
        </div>
      </div>

      <P5RPageBanner style={{ marginBottom: 0 }}>
        <P5RBadge>
          <P5RStar size={11} />
          {summary.code}
        </P5RBadge>
        <P5RPageBannerTitle font="clean">
          {summary.title} <P5RPageBannerAccent>LC</P5RPageBannerAccent>
        </P5RPageBannerTitle>
        <P5RPageBannerDescription font="clean">
          {summary.subtitle}
        </P5RPageBannerDescription>
      </P5RPageBanner>

      {/* Main Toolbar */}
      <div className={styles.toolbar}>
        <div className={styles.toolbarGroup} role="tablist" aria-label="TOEIC parts">
          {data.parts.map((p) => (
            <P5RChip
              key={p.part}
              font="clean"
              active={partNum === p.part}
              onClick={() => {
                setPartNum(p.part);
                setGroupIndex(0);
              }}
            >
              Part {p.part}
            </P5RChip>
          ))}
        </div>

        <div className={styles.toolbarGroup}>
          <form onSubmit={handleJumpSubmit} className={styles.jumpForm}>
            <input
              type="number"
              min={1}
              max={summary.totalQuestions}
              placeholder="Q#"
              value={jumpInput}
              onChange={(e) => setJumpInput(e.target.value)}
              className={styles.jumpInput}
              aria-label="Jump to question number"
            />
            <P5RButton type="submit" variant="blue" size="sm" font="clean">
              Go
            </P5RButton>
          </form>

          <P5RChip
            font="clean"
            active={studyMode === "review"}
            onClick={() => setStudyMode((m) => (m === "practice" ? "review" : "practice"))}
          >
            {studyMode === "review" ? <Eye size={13} /> : <EyeOff size={13} />}
            {studyMode === "review" ? "Key Shown" : "Practice Mode"}
          </P5RChip>

          <P5RChip
            font="clean"
            active={hideChoices}
            onClick={() => setHideChoices((v) => !v)}
          >
            <Headphones size={13} />
            {hideChoices ? "Audio Only ON" : "Hide Choices"}
          </P5RChip>

          <P5RChip
            font="clean"
            active={autoNext}
            onClick={() => setAutoNext((v) => !v)}
          >
            Auto Next {autoNext ? "ON" : "OFF"}
          </P5RChip>

          <P5RChip font="clean" active={showThai} onClick={() => setShowThai((v) => !v)}>
            TH {showThai ? "ON" : "OFF"}
          </P5RChip>

          <P5RButton variant="ghost" size="sm" font="clean" onClick={resetAll} aria-label="Reset progress">
            <RotateCcw size={13} />
            Reset
          </P5RButton>
        </div>
      </div>

      <div className={styles.layout}>
        {/* Left Sidebar: Instant Question Jump Grid */}
        <aside className={styles.sidebar}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <h2 className={styles.sideTitle}>Part {activePart?.part} Navigator</h2>
            <button
              type="button"
              onClick={() => setFullPartOpen((v) => !v)}
              style={{
                background: "none",
                border: 0,
                color: "var(--blue-hover)",
                fontFamily: "var(--font-mono)",
                fontSize: "0.7rem",
                fontWeight: 700,
                cursor: "pointer",
                textDecoration: "underline",
              }}
            >
              {fullPartOpen ? "Hide Full" : "Full Audio"}
            </button>
          </div>

          <div className={styles.qGrid}>
            {activePart?.groups.flatMap((g, gIdx) =>
              g.questions.map((q) => {
                const isCurrent = gIdx === groupIndex;
                const userAns = answers[q.number];
                const isShown = studyMode === "review" || revealed[q.number];
                const stateCls =
                  isShown && userAns
                    ? userAns === q.answer
                      ? styles.qBtnCorrect
                      : styles.qBtnWrong
                    : userAns
                      ? styles.qBtnAnswered
                      : "";
                return (
                  <button
                    key={q.number}
                    type="button"
                    className={cn(styles.qBtn, stateCls, isCurrent && styles.qBtnActive)}
                    onClick={() => {
                      setGroupIndex(gIdx);
                      setAutoPlayNonce((n) => n + 1);
                    }}
                  >
                    {q.number}
                  </button>
                );
              }),
            )}
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, fontFamily: "var(--font-mono)", fontSize: "0.66rem", color: "var(--text-dim)" }}>
            <span>Click any number to jump straight to that audio clip.</span>
          </div>
        </aside>

        {/* Main Stage */}
        <section className={styles.stage}>
          {fullPartOpen && activePart?.fullAudio ? (
            <div className={styles.fullPartPanel}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                <span className={styles.sideTitle}>
                  <Volume2 size={13} style={{ display: "inline", marginRight: 6 }} />
                  Full Part {activePart.part} Audio
                </span>
                <P5RButton
                  variant="blue"
                  size="sm"
                  font="clean"
                  onClick={() => {
                    setJumpToTime(groupStartInPart);
                    setJumpNonce((n) => n + 1);
                  }}
                >
                  Jump to {activeGroup?.id} ({Math.floor(groupStartInPart)}s)
                </P5RButton>
              </div>
              <ToeicAudioPlayer
                src={audioUrl(summary.audioPrefix, activePart.fullAudio)}
                label={`PART ${activePart.part} // FULL TRACK`}
                jumpToTime={jumpToTime}
                jumpNonce={jumpNonce}
              />
              {activePart.directionsAudio ? (
                <ToeicAudioPlayer
                  src={audioUrl(summary.audioPrefix, activePart.directionsAudio)}
                  label={`PART ${activePart.part} // DIRECTIONS`}
                />
              ) : null}
            </div>
          ) : null}

          {activeGroup ? (
            <>
              <P5RCard variant="ink">
                <div className={styles.groupHeader}>
                  <div>
                    <P5RBadge variant="blue" font="clean">
                      PART {activePart?.part} {"//"} {activeGroup.id}
                    </P5RBadge>
                    <h2 className={styles.groupTitle} style={{ marginTop: 10 }}>
                      {activeGroup.questions.length > 1
                        ? `Questions ${activeGroup.questions[0].number}–${activeGroup.questions[activeGroup.questions.length - 1].number}`
                        : `Question ${activeGroup.questions[0].number}`}
                    </h2>
                  </div>

                  {activeGroup.audio?.fullSet && activeGroup.audio?.passage ? (
                    <div className={styles.modeSwitch}>
                      <P5RChip
                        font="clean"
                        active={passageMode === "fullSet"}
                        onClick={() => setPassageMode("fullSet")}
                      >
                        Full Set
                      </P5RChip>
                      <P5RChip
                        font="clean"
                        active={passageMode === "passage"}
                        onClick={() => setPassageMode("passage")}
                      >
                        Passage Only
                      </P5RChip>
                    </div>
                  ) : null}
                </div>

                {/* Part 3 & 4 Script toggle */}
                {activeGroup.script && activeGroup.script.length > 0 ? (
                  <div>
                    <div style={{ marginBottom: showScript || studyMode === "review" ? 10 : 0 }}>
                      <P5RChip
                        font="clean"
                        active={showScript || studyMode === "review"}
                        onClick={() => setShowScript((v) => !v)}
                      >
                        {showScript || studyMode === "review" ? "Hide Transcript" : "Show Transcript"}
                      </P5RChip>
                    </div>

                    {showScript || studyMode === "review" ? (
                      <div className={styles.scriptBox}>
                        {activeGroup.script.map((line, idx) => (
                          <p key={idx} className={styles.scriptLine}>
                            {line.speaker ? <span className={styles.speakerTag}>{line.speaker}</span> : null}
                            {line.text}
                          </p>
                        ))}
                      </div>
                    ) : null}
                  </div>
                ) : null}
              </P5RCard>

              {/* Individual Question Cards */}
              {activeGroup.questions.map((q) => {
                const keys = Object.keys(q.choicesEn ?? q.choicesTh ?? {});
                const userAns = answers[q.number];
                const isRevealed = studyMode === "review" || Boolean(revealed[q.number]);
                const isBlind = hideChoices && !isRevealed;
                const hasGroupAudio = Boolean(activeGroup.audio?.fullSet);

                return (
                  <article key={q.number} className={styles.questionCard}>
                    <div className={styles.questionTop}>
                      <span className={styles.qNumber}>
                        <P5RBadge variant="blue" font="clean">
                          Q{q.number}
                        </P5RBadge>
                        {isRevealed ? (
                          <P5RBadge variant="ink" font="clean">
                            ANSWER: {q.answer}
                          </P5RBadge>
                        ) : null}
                      </span>

                      <P5RButton
                        variant={isRevealed ? "paper" : "ink"}
                        size="sm"
                        font="clean"
                        onClick={() =>
                          setRevealed((prev) => ({ ...prev, [q.number]: !prev[q.number] }))
                        }
                      >
                        {isRevealed ? <EyeOff size={13} /> : <Eye size={13} />}
                        {isRevealed ? "Hide Key" : "Show Answer"}
                      </P5RButton>
                    </div>

                    {/* For Part 3 & 4, provide individual sliced question clip too! */}
                    {hasGroupAudio ? (
                      <ToeicAudioPlayer
                        src={audioUrl(summary.audioPrefix, q.audio.src)}
                        initialDuration={q.audio.duration}
                        label={`Q${String(q.number).padStart(3, "0")} // QUESTION CLIP ONLY`}
                      />
                    ) : null}

                    {isBlind ? (
                      <p className={styles.blindNote}>
                        Audio-Only Mode — Listen carefully and pick A / B / C{keys.length > 3 ? " / D" : ""}.
                      </p>
                    ) : q.questionEn || (showThai && q.questionTh) ? (
                      <div>
                        {q.questionEn ? <p className={styles.qPromptEn}>{q.questionEn}</p> : null}
                        {showThai && q.questionTh ? <p className={styles.qPromptTh}>{q.questionTh}</p> : null}
                      </div>
                    ) : (
                      <p className={styles.qPromptTh} style={{ marginTop: 0 }}>
                        Listen to the audio and select the best response.
                      </p>
                    )}

                    <div className={isBlind ? styles.choiceBlindGrid : styles.choices}>
                      {keys.map((k) => {
                        const en = q.choicesEn?.[k];
                        const th = q.choicesTh?.[k];
                        const selected = userAns === k;
                        const isRight = isRevealed && k === q.answer;
                        const isWrong = isRevealed && selected && k !== q.answer;

                        return (
                          <button
                            key={k}
                            type="button"
                            className={cn(
                              styles.choiceBtn,
                              isBlind && styles.choiceBlindBtn,
                              selected && !isRevealed && styles.choiceSelected,
                              isRight && styles.choiceCorrect,
                              isWrong && styles.choiceWrong,
                            )}
                            onClick={() => saveAnswer(q.number, k)}
                          >
                            <span className={styles.choiceKey}>{k}</span>
                            {!isBlind ? (
                              <span className={styles.choiceText}>
                                {en ? <span>{en}</span> : null}
                                {showThai && th ? (
                                  <span className={en ? styles.choiceSub : undefined}>{th}</span>
                                ) : null}
                              </span>
                            ) : null}
                          </button>
                        );
                      })}
                    </div>

                    {isRevealed ? (
                      <div className={styles.explanationBox}>
                        <div className={styles.explanationHead}>
                          <span>Correct Answer: ({q.answer})</span>
                          {userAns ? (
                            <span>
                              • Your pick: ({userAns}) {userAns === q.answer ? "✓" : "✗"}
                            </span>
                          ) : null}
                        </div>
                        {q.explanationTh ? (
                          <p style={{ margin: 0 }}>{q.explanationTh}</p>
                        ) : (
                          <p style={{ margin: 0, color: "#425070" }}>
                            Correct choice is ({q.answer})
                            {q.choicesEn?.[q.answer] ? `: “${q.choicesEn[q.answer]}”` : ""}
                            {showThai && q.choicesTh?.[q.answer] ? ` — ${q.choicesTh[q.answer]}` : ""}.
                          </p>
                        )}
                      </div>
                    ) : null}
                  </article>
                );
              })}

              <div className={styles.navFooter}>
                <P5RButton variant="paper" font="clean" disabled={!hasPrevGroup} onClick={() => moveGroup(-1, true)}>
                  <ArrowLeft size={15} />
                  Previous
                </P5RButton>
                <P5RButton variant="blue" font="clean" disabled={!hasNextGroup} onClick={() => moveGroup(1, true)}>
                  Next Set
                  <ArrowRight size={15} />
                </P5RButton>
              </div>
            </>
          ) : null}
        </section>
      </div>

      {/* Unified Sticky Playing Track Deck */}
      {activeGroup ? (
        <div className={styles.trackDeck}>
          <ToeicAudioPlayer
            src={
              activeGroup.audio?.fullSet
                ? audioUrl(
                    summary.audioPrefix,
                    passageMode === "passage" && activeGroup.audio.passage
                      ? activeGroup.audio.passage.src
                      : activeGroup.audio.fullSet.src,
                  )
                : audioUrl(summary.audioPrefix, activeGroup.questions[0].audio.src)
            }
            initialDuration={
              activeGroup.audio?.fullSet
                ? passageMode === "passage" && activeGroup.audio.passage
                  ? activeGroup.audio.passage.duration
                  : activeGroup.audio.fullSet.duration
                : activeGroup.questions[0].audio.duration
            }
            label={`NOW PLAYING // PART ${activePart?.part} • ${activeGroup.id}${autoNext ? " • AUTO NEXT" : ""}`}
            autoPlayNonce={autoPlayNonce}
            hasPrev={hasPrevGroup}
            hasNext={hasNextGroup}
            onPrev={() => moveGroup(-1, true)}
            onNext={() => moveGroup(1, true)}
            onTrackEnded={() => {
              if (autoNext && hasNextGroup) {
                moveGroup(1, true);
              }
            }}
          />
        </div>
      ) : null}
    </div>
  );
}
