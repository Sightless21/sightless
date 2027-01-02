"use client";

import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw, SkipBack, SkipForward } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import styles from "./ToeicAudioPlayer.module.css";

const SPEEDS = [0.75, 1, 1.25, 1.5];

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return "00:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function ToeicAudioPlayer({
  src,
  label,
  initialDuration,
  autoPlayNonce,
  jumpToTime,
  jumpNonce,
  autoPlayOnJump = true,
  playbackRate,
  onPlaybackRateChange,
  onPrev,
  onNext,
  hasPrev = true,
  hasNext = true,
  onTrackEnded,
  enableHotkeys = false,
  className,
}: {
  src: string;
  label: string;
  initialDuration?: number;
  autoPlayNonce?: number;
  jumpToTime?: number;
  jumpNonce?: number;
  autoPlayOnJump?: boolean;
  playbackRate?: number;
  onPlaybackRateChange?: (rate: number) => void;
  onPrev?: () => void;
  onNext?: () => void;
  hasPrev?: boolean;
  hasNext?: boolean;
  onTrackEnded?: () => void;
  enableHotkeys?: boolean;
  className?: string;
}) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const lastAutoPlayNonceRef = useRef(0);
  const lastJumpNonceRef = useRef(0);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(initialDuration ?? 0);
  const [internalRate, setInternalRate] = useState(1);
  const rate = playbackRate ?? internalRate;

  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    el.pause();
    el.currentTime = 0;
    el.playbackRate = rate;
  }, [src, rate]);

  const [prevSrc, setPrevSrc] = useState(src);
  if (prevSrc !== src) {
    setPrevSrc(src);
    setPlaying(false);
    setCurrentTime(0);
    setDuration(initialDuration ?? 0);
  }

  useEffect(() => {
    if (!autoPlayNonce || autoPlayNonce === lastAutoPlayNonceRef.current) return;
    lastAutoPlayNonceRef.current = autoPlayNonce;
    const el = audioRef.current;
    if (!el) return;
    el.play().catch(() => {});
  }, [autoPlayNonce]);

  useEffect(() => {
    if (!jumpNonce || jumpNonce === lastJumpNonceRef.current || jumpToTime === undefined) return;
    lastJumpNonceRef.current = jumpNonce;
    const el = audioRef.current;
    if (!el) return;
    const target = Math.max(0, jumpToTime);
    el.currentTime = target;
    setCurrentTime(target);
    if (autoPlayOnJump) el.play().catch(() => {});
  }, [autoPlayOnJump, jumpNonce, jumpToTime]);

  function togglePlay() {
    const el = audioRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  }

  function seek(delta: number) {
    const el = audioRef.current;
    if (!el) return;
    const next = Math.min(duration || el.duration || 0, Math.max(0, el.currentTime + delta));
    el.currentTime = next;
    setCurrentTime(next);
  }

  function replay() {
    const el = audioRef.current;
    if (!el) return;
    el.currentTime = 0;
    setCurrentTime(0);
    el.play().catch(() => {});
  }

  function handleSpeed(nextRate: number) {
    if (onPlaybackRateChange) {
      onPlaybackRateChange(nextRate);
    } else {
      setInternalRate(nextRate);
    }
    if (audioRef.current) {
      audioRef.current.playbackRate = nextRate;
    }
  }

  useEffect(() => {
    if (!enableHotkeys) return;
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || tag === "BUTTON") return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      const el = audioRef.current;
      if (!el) return;

      if (e.code === "Space") {
        e.preventDefault();
        if (el.paused) {
          el.play().catch(() => {});
        } else {
          el.pause();
        }
      } else if (e.key.toLowerCase() === "r") {
        e.preventDefault();
        el.currentTime = 0;
        setCurrentTime(0);
        el.play().catch(() => {});
      } else if (e.key.toLowerCase() === "j" || e.key === "[") {
        e.preventDefault();
        const next = Math.max(0, el.currentTime - 5);
        el.currentTime = next;
        setCurrentTime(next);
      } else if (e.key.toLowerCase() === "l" || e.key === "]") {
        e.preventDefault();
        const next = Math.min(el.duration || duration || 0, el.currentTime + 5);
        el.currentTime = next;
        setCurrentTime(next);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [duration, enableHotkeys]);

  return (
    <div className={cn(styles.player, className)}>
      <audio
        ref={audioRef}
        src={src}
        preload="metadata"
        onLoadedMetadata={(e) => {
          const d = e.currentTarget.duration;
          if (Number.isFinite(d) && d > 0) setDuration(d);
        }}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => {
          setPlaying(false);
          onTrackEnded?.();
        }}
      />

      <div className={styles.topRow}>
        <span className={styles.label}>{label}</span>
        <span className={styles.time}>
          {formatTime(currentTime)} / {formatTime(duration)}
        </span>
      </div>

      <div className={styles.controlsRow}>
        {onPrev ? (
          <button
            type="button"
            className={styles.ctrlBtn}
            onClick={onPrev}
            disabled={!hasPrev}
            aria-label="Previous question track"
          >
            <ChevronLeft size={14} />
            <span>Prev</span>
          </button>
        ) : null}

        <button
          type="button"
          className={cn(styles.ctrlBtn, styles.playBtn)}
          onClick={togglePlay}
          aria-label={playing ? "Pause audio" : "Play audio"}
        >
          {playing ? <Pause size={14} /> : <Play size={14} />}
          <span>{playing ? "Pause" : "Play"}</span>
        </button>

        {onNext ? (
          <button
            type="button"
            className={styles.ctrlBtn}
            onClick={onNext}
            disabled={!hasNext}
            aria-label="Next question track"
          >
            <span>Next</span>
            <ChevronRight size={14} />
          </button>
        ) : null}

        <button type="button" className={styles.ctrlBtn} onClick={() => seek(-5)} aria-label="Rewind 5 seconds">
          <SkipBack size={13} />
          <span>-5s</span>
        </button>

        <button type="button" className={styles.ctrlBtn} onClick={() => seek(5)} aria-label="Forward 5 seconds">
          <SkipForward size={13} />
          <span>+5s</span>
        </button>

        <button type="button" className={styles.ctrlBtn} onClick={replay} aria-label="Replay clip">
          <RotateCcw size={13} />
        </button>

        <div className={styles.scrubberWrap}>
          <input
            type="range"
            className={styles.scrubber}
            min={0}
            max={duration || 1}
            step={0.1}
            value={Math.min(currentTime, duration || 1)}
            aria-label="Seek audio position"
            onChange={(e) => {
              const next = Number(e.target.value);
              if (audioRef.current) audioRef.current.currentTime = next;
              setCurrentTime(next);
            }}
          />
        </div>

        <div className={styles.speedGroup} role="group" aria-label="Playback speed">
          {SPEEDS.map((s) => (
            <button
              key={s}
              type="button"
              className={cn(styles.speedBtn, rate === s && styles.speedBtnActive)}
              onClick={() => handleSpeed(s)}
            >
              {s}x
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
