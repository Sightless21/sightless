"use client";

import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Eye,
  EyeOff,
  Flag,
  RotateCcw,
  Settings,
  Volume2,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import {
  P5RBadge,
  P5RButton,
  P5RCard,
  P5RChip,
  P5RDialog,
  P5RDialogBody,
  P5RDialogDescription,
  P5RDialogFooter,
  P5RDialogHeader,
  P5RDialogTitle,
  P5RKbd,
  P5RKbdGroup,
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

function formatTimer(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

type TestMode = "practice" | "exam" | "review";

type ToeicPrefs = {
  mode: TestMode;
  showThai: boolean;
  hideChoices: boolean;
  quickNext: boolean;
  autoNext: boolean;
  autoPlayOnNavigate: boolean;
  fullPartOpen: boolean;
  keyboardShortcuts: boolean;
  showTimer: boolean;
  playbackRate: number;
};

const DEFAULT_PREFS: ToeicPrefs = {
  mode: "practice",
  showThai: true,
  hideChoices: false,
  quickNext: false,
  autoNext: false,
  autoPlayOnNavigate: false,
  fullPartOpen: false,
  keyboardShortcuts: true,
  showTimer: true,
  playbackRate: 1,
};

const PREFS_KEY = "sightless-toeic-prefs-v2";
const SPEED_OPTIONS = [0.75, 1, 1.25, 1.5];

export function ToeicTestView({ loaded }: { loaded: ToeicLoadedTest }) {
  const { summary, data } = loaded;
  const storageKey = `sightless-toeic-${summary.id}`;
  const flagsKey = `sightless-toeic-flags-${summary.id}`;
  const advanceTimerRef = useRef<number | null>(null);

  const [partNum, setPartNum] = useState<number>(data.parts[0]?.part ?? 1);
  const [groupIndex, setGroupIndex] = useState<number>(0);
  const [passageMode, setPassageMode] = useState<"fullSet" | "passage">("fullSet");
  const [prefs, setPrefs] = useState<ToeicPrefs>(DEFAULT_PREFS);
  const [settingsOpen, setSettingsOpen] = useState<boolean>(false);
  const [showScript, setShowScript] = useState<boolean>(false);
  // Explicit per-question override (undefined = follow current mode default)
  const [keyOverrides, setKeyOverrides] = useState<Record<number, boolean>>({});
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [flags, setFlags] = useState<Record<number, boolean>>({});
  const [navFilter, setNavFilter] = useState<"all" | "flagged" | "wrong">("all");
  const [jumpInput, setJumpInput] = useState<string>("");
  const [jumpToTime, setJumpToTime] = useState<number>(0);
  const [jumpNonce, setJumpNonce] = useState<number>(0);
  const [autoPlayNonce, setAutoPlayNonce] = useState<number>(0);
  const [elapsedSec, setElapsedSec] = useState<number>(0);

  useEffect(() => {
    let cancelled = false;
    try {
      const savedAns = window.localStorage.getItem(storageKey);
      const savedFlags = window.localStorage.getItem(flagsKey);
      const savedPrefs = window.localStorage.getItem(PREFS_KEY);
      queueMicrotask(() => {
        if (cancelled) return;
        if (savedAns) {
          const parsed = JSON.parse(savedAns) as Record<number, string>;
          if (parsed && typeof parsed === "object") setAnswers(parsed);
        }
        if (savedFlags) {
          const parsed = JSON.parse(savedFlags) as Record<number, boolean>;
          if (parsed && typeof parsed === "object") setFlags(parsed);
        }
        if (savedPrefs) {
          const parsedPrefs = JSON.parse(savedPrefs) as Partial<ToeicPrefs>;
          if (parsedPrefs && typeof parsedPrefs === "object") {
            setPrefs((prev) => ({ ...prev, ...parsedPrefs }));
          }
        }
      });
    } catch {
      // ignore storage errors
    }
    return () => {
      cancelled = true;
      if (advanceTimerRef.current) window.clearTimeout(advanceTimerRef.current);
    };
  }, [storageKey, flagsKey]);

  useEffect(() => {
    if (!prefs.showTimer) return;
    const id = window.setInterval(() => setElapsedSec((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [prefs.showTimer]);

  const persistPrefs = useCallback((next: ToeicPrefs) => {
    setPrefs(next);
    try {
      window.localStorage.setItem(PREFS_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  }, []);

  function updatePref<K extends keyof ToeicPrefs>(key: K, value: ToeicPrefs[K]) {
    persistPrefs({ ...prefs, [key]: value });
  }

  function applyModePreset(mode: TestMode) {
    // Clear per-question overrides so every question follows the chosen mode immediately
    setKeyOverrides({});
    setShowScript(mode === "review");
    if (mode === "exam") {
      persistPrefs({
        ...prefs,
        mode: "exam",
        hideChoices: true,
        autoNext: true,
        quickNext: true,
        autoPlayOnNavigate: true,
        showThai: false,
        showTimer: true,
      });
    } else if (mode === "review") {
      persistPrefs({
        ...prefs,
        mode: "review",
        hideChoices: false,
        autoNext: false,
        quickNext: false,
        autoPlayOnNavigate: false,
        showThai: true,
      });
    } else {
      persistPrefs({
        ...prefs,
        mode: "practice",
        hideChoices: false,
        autoNext: false,
        autoPlayOnNavigate: false,
        showThai: true,
      });
    }
  }

  function toggleQuestionKey(qNum: number) {
    setKeyOverrides((prev) => {
      const currentlyRevealed = prev[qNum] ?? prefs.mode === "review";
      return { ...prev, [qNum]: !currentlyRevealed };
    });
  }

  function toggleFlag(qNum: number) {
    setFlags((prev) => {
      const next = { ...prev, [qNum]: !prev[qNum] };
      try {
        window.localStorage.setItem(flagsKey, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }

  function resetAll() {
    setAnswers({});
    setKeyOverrides({});
    setFlags({});
    setElapsedSec(0);
    try {
      window.localStorage.removeItem(storageKey);
      window.localStorage.removeItem(flagsKey);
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
  const flaggedCount = Object.values(flags).filter(Boolean).length;

  const currentPartIdx = data.parts.findIndex((p) => p.part === activePart?.part);
  const hasPrevGroup = Boolean(activePart && (groupIndex > 0 || currentPartIdx > 0));
  const hasNextGroup = Boolean(
    activePart &&
      (groupIndex < activePart.groups.length - 1 || currentPartIdx < data.parts.length - 1),
  );

  const moveGroup = useCallback(
    (delta: number, shouldAutoPlay = false) => {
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
    },
    [activePart, data.parts, groupIndex],
  );

  const saveAnswer = useCallback(
    (qNum: number, choice: string) => {
      const nextAnswers = { ...answers, [qNum]: choice };
      setAnswers(nextAnswers);
      try {
        window.localStorage.setItem(storageKey, JSON.stringify(nextAnswers));
      } catch {
        // ignore
      }

      if (prefs.quickNext && prefs.mode !== "review" && hasNextGroup && activeGroup) {
        const groupComplete = activeGroup.questions.every((q) => Boolean(nextAnswers[q.number]));
        if (groupComplete) {
          if (advanceTimerRef.current) window.clearTimeout(advanceTimerRef.current);
          advanceTimerRef.current = window.setTimeout(() => {
            moveGroup(1, prefs.autoPlayOnNavigate);
          }, 220);
        }
      }
    },
    [
      activeGroup,
      answers,
      hasNextGroup,
      moveGroup,
      prefs.autoPlayOnNavigate,
      prefs.mode,
      prefs.quickNext,
      storageKey,
    ],
  );

  // Keyboard shortcuts for effortless listening practice
  useEffect(() => {
    if (!prefs.keyboardShortcuts || settingsOpen) return;
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key === "ArrowRight") {
        e.preventDefault();
        if (hasNextGroup) moveGroup(1, prefs.autoPlayOnNavigate);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        if (hasPrevGroup) moveGroup(-1, prefs.autoPlayOnNavigate);
      } else if (e.key.toLowerCase() === "h" && activeGroup?.questions.length === 1) {
        toggleQuestionKey(activeGroup.questions[0].number);
      } else if (e.key.toLowerCase() === "f" && activeGroup?.questions.length === 1) {
        toggleFlag(activeGroup.questions[0].number);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  function goToQuestion(num: number) {
    const target = allQuestionsFlat.find((item) => item.number === num);
    if (!target) return;
    setPartNum(target.part);
    setGroupIndex(target.groupIdx);
    if (prefs.autoPlayOnNavigate) setAutoPlayNonce((n) => n + 1);
  }

  function handleJumpSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const num = Number(jumpInput.trim());
    if (Number.isInteger(num)) {
      goToQuestion(num);
      setJumpInput("");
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
          <span>DONE: {totalAnswered}</span>
          {prefs.showTimer ? (
            <>
              <span>•</span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                <Clock size={12} />
                {formatTimer(elapsedSec)}
              </span>
            </>
          ) : null}
        </div>
      </div>

      <P5RPageBanner style={{ marginBottom: 0 }}>
        <P5RBadge>
          <P5RStar size={11} />
          {summary.code}
        </P5RBadge>
        <P5RPageBannerTitle font="clean">
          {summary.title} <P5RPageBannerAccent>LISTENING · PARTS 1–4</P5RPageBannerAccent>
        </P5RPageBannerTitle>
        <P5RPageBannerDescription font="clean">
          {summary.subtitle}
        </P5RPageBannerDescription>
      </P5RPageBanner>

      {/* Toolbar: Parts + Quick Mode Switch + Q# Jump + Settings */}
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
          <div className={styles.modeTabs} role="group" aria-label="Study mode">
            {(["practice", "exam", "review"] as TestMode[]).map((m) => (
              <P5RChip
                key={m}
                font="clean"
                active={prefs.mode === m}
                onClick={() => applyModePreset(m)}
              >
                {m === "practice" ? "Practice" : m === "exam" ? "Exam" : "Review"}
              </P5RChip>
            ))}
          </div>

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

          <P5RButton
            variant="paper"
            size="sm"
            font="clean"
            onClick={() => setSettingsOpen(true)}
            aria-label="Open test settings"
          >
            <Settings size={14} />
            Settings
          </P5RButton>
        </div>
      </div>

      <div className={styles.layout}>
        {/* Left Sidebar: Instant Question Jump Grid */}
        <aside className={styles.sidebar}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <h2 className={styles.sideTitle}>Part {activePart?.part} Navigator</h2>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.66rem", color: "var(--blue-hover)" }}>
              {prefs.mode.toUpperCase()}
            </span>
          </div>

          <div className={styles.navFilterRow}>
            <button
              type="button"
              className={cn(styles.navFilterBtn, navFilter === "all" && styles.navFilterBtnActive)}
              onClick={() => setNavFilter("all")}
            >
              All
            </button>
            <button
              type="button"
              className={cn(styles.navFilterBtn, navFilter === "flagged" && styles.navFilterBtnActive)}
              onClick={() => setNavFilter("flagged")}
            >
              Flag ({flaggedCount})
            </button>
            <button
              type="button"
              className={cn(styles.navFilterBtn, navFilter === "wrong" && styles.navFilterBtnActive)}
              onClick={() => setNavFilter("wrong")}
            >
              Wrong
            </button>
          </div>

          <div className={styles.qGrid}>
            {activePart?.groups.flatMap((g, gIdx) =>
              g.questions
                .filter((q) => {
                  if (navFilter === "flagged") return Boolean(flags[q.number]);
                  if (navFilter === "wrong") {
                    const userAns = answers[q.number];
                    return Boolean(userAns && userAns !== q.answer);
                  }
                  return true;
                })
                .map((q) => {
                  const isCurrent = gIdx === groupIndex;
                  const userAns = answers[q.number];
                  const isShown = keyOverrides[q.number] ?? prefs.mode === "review";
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
                      className={cn(
                        styles.qBtn,
                        stateCls,
                        flags[q.number] && styles.qBtnFlagged,
                        isCurrent && styles.qBtnActive,
                      )}
                      onClick={() => {
                        setGroupIndex(gIdx);
                        if (prefs.autoPlayOnNavigate) setAutoPlayNonce((n) => n + 1);
                      }}
                    >
                      {q.number}
                    </button>
                  );
                }),
            )}
          </div>

          {prefs.keyboardShortcuts ? (
            <div className={styles.shortcutHint}>
              <div style={{ display: "grid", gap: 6 }}>
                <span style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 6 }}>
                  <span>Play / Pause</span>
                  <P5RKbd variant="ink" size="sm">Space</P5RKbd>
                </span>
                <span style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 6 }}>
                  <span>Replay / -5s / +5s</span>
                  <P5RKbdGroup>
                    <P5RKbd variant="ink" size="sm">R</P5RKbd>
                    <P5RKbd variant="ink" size="sm">[</P5RKbd>
                    <P5RKbd variant="ink" size="sm">]</P5RKbd>
                  </P5RKbdGroup>
                </span>
                <span style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 6 }}>
                  <span>Prev / Next</span>
                  <P5RKbdGroup>
                    <P5RKbd variant="ink" size="sm">←</P5RKbd>
                    <P5RKbd variant="ink" size="sm">→</P5RKbd>
                  </P5RKbdGroup>
                </span>
                <span style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 6 }}>
                  <span>Key / Flag</span>
                  <P5RKbdGroup>
                    <P5RKbd variant="ink" size="sm">H</P5RKbd>
                    <P5RKbd variant="ink" size="sm">F</P5RKbd>
                  </P5RKbdGroup>
                </span>
              </div>
            </div>
          ) : null}
        </aside>

        {/* Main Stage */}
        <section className={styles.stage}>
          {prefs.fullPartOpen && activePart?.fullAudio ? (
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
                autoPlayOnJump={prefs.autoPlayOnNavigate}
                playbackRate={prefs.playbackRate}
                onPlaybackRateChange={(r) => updatePref("playbackRate", r)}
              />
              {activePart.directionsAudio ? (
                <ToeicAudioPlayer
                  src={audioUrl(summary.audioPrefix, activePart.directionsAudio)}
                  label={`PART ${activePart.part} // DIRECTIONS`}
                  playbackRate={prefs.playbackRate}
                  onPlaybackRateChange={(r) => updatePref("playbackRate", r)}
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
                    <div style={{ marginBottom: showScript ? 10 : 0 }}>
                      <P5RChip
                        font="clean"
                        active={showScript}
                        onClick={() => setShowScript((v) => !v)}
                      >
                        {showScript ? "Hide Transcript" : "Show Transcript"}
                      </P5RChip>
                    </div>

                    {showScript ? (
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
                const keys = Array.from(
                  new Set([...Object.keys(q.choicesEn ?? {}), ...Object.keys(q.choicesTh ?? {})]),
                ).sort();
                const userAns = answers[q.number];
                const isRevealed = keyOverrides[q.number] ?? prefs.mode === "review";
                const isBlind = prefs.hideChoices && !isRevealed;
                const hasGroupAudio = Boolean(activeGroup.audio?.fullSet);
                const isFlagged = Boolean(flags[q.number]);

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

                      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                        <button
                          type="button"
                          className={cn(styles.flagBtn, isFlagged && styles.flagBtnActive)}
                          onClick={() => toggleFlag(q.number)}
                          aria-pressed={isFlagged}
                        >
                          <Flag size={13} />
                          {isFlagged ? "Flagged" : "Flag"}
                        </button>

                        <P5RButton
                          variant={isRevealed ? "paper" : "ink"}
                          size="sm"
                          font="clean"
                          onClick={() => toggleQuestionKey(q.number)}
                        >
                          {isRevealed ? <EyeOff size={13} /> : <Eye size={13} />}
                          {isRevealed ? "Hide Key" : "Show Answer"}
                        </P5RButton>
                      </div>
                    </div>

                    {hasGroupAudio ? (
                      <ToeicAudioPlayer
                        src={audioUrl(summary.audioPrefix, q.audio.src)}
                        initialDuration={q.audio.duration}
                        label={`Q${String(q.number).padStart(3, "0")} // QUESTION CLIP ONLY`}
                        playbackRate={prefs.playbackRate}
                        onPlaybackRateChange={(r) => updatePref("playbackRate", r)}
                      />
                    ) : null}

                    {isBlind ? (
                      <p className={styles.blindNote}>
                        Audio-Only Mode — Listen carefully and pick A / B / C{keys.length > 3 ? " / D" : ""}.
                      </p>
                    ) : q.questionEn || (prefs.showThai && q.questionTh) ? (
                      <div>
                        {q.questionEn ? <p className={styles.qPromptEn}>{q.questionEn}</p> : null}
                        {prefs.showThai && q.questionTh ? <p className={styles.qPromptTh}>{q.questionTh}</p> : null}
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
                                {prefs.showThai && th ? (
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
                            {prefs.showThai && q.choicesTh?.[q.answer] ? ` — ${q.choicesTh[q.answer]}` : ""}.
                          </p>
                        )}
                      </div>
                    ) : null}
                  </article>
                );
              })}

              <div className={styles.navFooter}>
                <P5RButton
                  variant="paper"
                  font="clean"
                  disabled={!hasPrevGroup}
                  onClick={() => moveGroup(-1, prefs.autoPlayOnNavigate)}
                >
                  <ArrowLeft size={15} />
                  Previous
                </P5RButton>
                <P5RButton
                  variant="blue"
                  font="clean"
                  disabled={!hasNextGroup}
                  onClick={() => moveGroup(1, prefs.autoPlayOnNavigate)}
                >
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
            label={`NOW PLAYING // PART ${activePart?.part} • ${activeGroup.id}${prefs.autoNext ? " • AUTO NEXT" : ""}`}
            autoPlayNonce={autoPlayNonce}
            enableHotkeys={prefs.keyboardShortcuts && !settingsOpen}
            playbackRate={prefs.playbackRate}
            onPlaybackRateChange={(r) => updatePref("playbackRate", r)}
            hasPrev={hasPrevGroup}
            hasNext={hasNextGroup}
            onPrev={() => moveGroup(-1, prefs.autoPlayOnNavigate)}
            onNext={() => moveGroup(1, prefs.autoPlayOnNavigate)}
            onTrackEnded={() => {
              if (prefs.autoNext && hasNextGroup) {
                moveGroup(1, true);
              }
            }}
          />
        </div>
      ) : null}

      {/* Consolidated Test Settings Dialog */}
      <P5RDialog open={settingsOpen} onOpenChange={setSettingsOpen}>
        <P5RDialogHeader>
          <div>
            <P5RBadge variant="blue" font="clean">
              TEST SETTINGS
            </P5RBadge>
            <P5RDialogTitle>Customize Experience</P5RDialogTitle>
            <P5RDialogDescription>
              Pick a quick mode preset or fine-tune individual toggles. Saved automatically.
            </P5RDialogDescription>
          </div>
        </P5RDialogHeader>

        <P5RDialogBody>
          <div className={styles.presetRow}>
            <button
              type="button"
              className={cn(styles.presetBtn, prefs.mode === "practice" && styles.presetBtnActive)}
              onClick={() => applyModePreset("practice")}
            >
              <span>Practice</span>
              <span className={styles.presetSub}>Flexible study</span>
            </button>
            <button
              type="button"
              className={cn(styles.presetBtn, prefs.mode === "exam" && styles.presetBtnActive)}
              onClick={() => applyModePreset("exam")}
            >
              <span>Real Exam</span>
              <span className={styles.presetSub}>Audio-only + auto</span>
            </button>
            <button
              type="button"
              className={cn(styles.presetBtn, prefs.mode === "review" && styles.presetBtnActive)}
              onClick={() => applyModePreset("review")}
            >
              <span>Review Key</span>
              <span className={styles.presetSub}>Show answers</span>
            </button>
          </div>

          <div className={styles.settingsList}>
            <div className={styles.settingRow}>
              <div className={styles.settingInfo}>
                <span className={styles.settingName}>Quick Next on Answer</span>
                <span className={styles.settingDesc}>
                  Jump to the next question/set right after answering (in Practice or Exam mode).
                </span>
              </div>
              <button
                type="button"
                className={cn(styles.settingToggle, prefs.quickNext && styles.settingToggleOn)}
                onClick={() => updatePref("quickNext", !prefs.quickNext)}
              >
                <span>{prefs.quickNext ? "ON" : "OFF"}</span>
              </button>
            </div>

            <div className={styles.settingRow}>
              <div className={styles.settingInfo}>
                <span className={styles.settingName}>Audio-Only Mode (Hide Choices)</span>
                <span className={styles.settingDesc}>
                  Hide prompts and choice text until revealed for authentic listening drills.
                </span>
              </div>
              <button
                type="button"
                className={cn(styles.settingToggle, prefs.hideChoices && styles.settingToggleOn)}
                onClick={() => updatePref("hideChoices", !prefs.hideChoices)}
              >
                <span>{prefs.hideChoices ? "ON" : "OFF"}</span>
              </button>
            </div>

            <div className={styles.settingRow}>
              <div className={styles.settingInfo}>
                <span className={styles.settingName}>Auto Next Track</span>
                <span className={styles.settingDesc}>
                  Automatically play the next clip when the current audio track finishes.
                </span>
              </div>
              <button
                type="button"
                className={cn(styles.settingToggle, prefs.autoNext && styles.settingToggleOn)}
                onClick={() => updatePref("autoNext", !prefs.autoNext)}
              >
                <span>{prefs.autoNext ? "ON" : "OFF"}</span>
              </button>
            </div>

            <div className={styles.settingRow}>
              <div className={styles.settingInfo}>
                <span className={styles.settingName}>Auto-Play on Navigate</span>
                <span className={styles.settingDesc}>
                  Automatically start audio when switching questions or jumping between sets. Off by default.
                </span>
              </div>
              <button
                type="button"
                className={cn(styles.settingToggle, prefs.autoPlayOnNavigate && styles.settingToggleOn)}
                onClick={() => updatePref("autoPlayOnNavigate", !prefs.autoPlayOnNavigate)}
              >
                <span>{prefs.autoPlayOnNavigate ? "ON" : "OFF"}</span>
              </button>
            </div>

            <div className={styles.settingRow}>
              <div className={styles.settingInfo}>
                <span className={styles.settingName}>Default Playback Speed</span>
                <span className={styles.settingDesc}>
                  Shared speed applied across the player deck and full-part tracks.
                </span>
              </div>
              <div className={styles.speedRow}>
                {SPEED_OPTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    className={cn(styles.speedPick, prefs.playbackRate === s && styles.speedPickActive)}
                    onClick={() => updatePref("playbackRate", s)}
                  >
                    {s}x
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.settingRow}>
              <div className={styles.settingInfo}>
                <span className={styles.settingName}>Show Thai Translations</span>
                <span className={styles.settingDesc}>
                  Show Thai prompts and choice translations alongside English.
                </span>
              </div>
              <button
                type="button"
                className={cn(styles.settingToggle, prefs.showThai && styles.settingToggleOn)}
                onClick={() => updatePref("showThai", !prefs.showThai)}
              >
                <span>{prefs.showThai ? "ON" : "OFF"}</span>
              </button>
            </div>

            <div className={styles.settingRow}>
              <div className={styles.settingInfo}>
                <span className={styles.settingName}>Keyboard Shortcuts</span>
                <span className={styles.settingDesc}>
                  Use Space play/pause, R replay, [ / ] seek 5s, ←/→ skip tracks, H key, and F flag.
                </span>
              </div>
              <button
                type="button"
                className={cn(styles.settingToggle, prefs.keyboardShortcuts && styles.settingToggleOn)}
                onClick={() => updatePref("keyboardShortcuts", !prefs.keyboardShortcuts)}
              >
                <span>{prefs.keyboardShortcuts ? "ON" : "OFF"}</span>
              </button>
            </div>

            <div className={styles.settingRow}>
              <div className={styles.settingInfo}>
                <span className={styles.settingName}>Elapsed Timer</span>
                <span className={styles.settingDesc}>
                  Display the session timer in the top score bar.
                </span>
              </div>
              <button
                type="button"
                className={cn(styles.settingToggle, prefs.showTimer && styles.settingToggleOn)}
                onClick={() => updatePref("showTimer", !prefs.showTimer)}
              >
                <span>{prefs.showTimer ? "ON" : "OFF"}</span>
              </button>
            </div>

            <div className={styles.settingRow}>
              <div className={styles.settingInfo}>
                <span className={styles.settingName}>Full Part Audio Panel</span>
                <span className={styles.settingDesc}>
                  Show the full-length Part track with timestamp jump buttons above each set.
                </span>
              </div>
              <button
                type="button"
                className={cn(styles.settingToggle, prefs.fullPartOpen && styles.settingToggleOn)}
                onClick={() => updatePref("fullPartOpen", !prefs.fullPartOpen)}
              >
                <span>{prefs.fullPartOpen ? "ON" : "OFF"}</span>
              </button>
            </div>
          </div>
        </P5RDialogBody>

        <P5RDialogFooter style={{ justifyContent: "space-between" }}>
          <P5RButton
            variant="ink"
            size="sm"
            font="clean"
            onClick={() => {
              resetAll();
              setSettingsOpen(false);
            }}
          >
            <RotateCcw size={14} />
            Reset Progress
          </P5RButton>

          <P5RButton variant="blue" size="sm" font="clean" onClick={() => setSettingsOpen(false)}>
            Done
          </P5RButton>
        </P5RDialogFooter>
      </P5RDialog>
    </div>
  );
}
