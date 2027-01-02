import fs from "node:fs";
import path from "node:path";

export type ToeicAudioClip = {
  src: string;
  duration: number;
  startInPart?: number;
};

export type ToeicScriptLine = {
  speaker: string | null;
  text: string;
};

export type ToeicQuestion = {
  number: number;
  audio: ToeicAudioClip;
  answer: string;
  questionEn: string | null;
  questionTh: string | null;
  choicesEn: Record<string, string> | null;
  choicesTh: Record<string, string> | null;
  explanationTh: string;
  image?: string | null;
};

export type ToeicGroup = {
  id: string;
  audio?: {
    fullSet?: ToeicAudioClip;
    passage?: ToeicAudioClip;
  };
  script?: ToeicScriptLine[];
  questions: ToeicQuestion[];
};

export type ToeicPart = {
  part: number;
  directionsAudio?: string;
  fullAudio?: string;
  groups: ToeicGroup[];
};

export type ToeicTestData = {
  testId: string;
  audioBase?: string;
  introAudio?: string;
  endAudio?: string;
  parts: ToeicPart[];
};

export type ToeicTestSummary = {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  parts: number[];
  totalQuestions: number;
  audioPrefix: string;
  dataFile: string;
  choicesFiles?: string[];
};

type ToeicChoicesOverlay = {
  questions?: Record<
    string,
    {
      questionEn?: string | null;
      choicesEn?: Record<string, string> | null;
    }
  >;
};

export type ToeicLoadedTest = {
  summary: ToeicTestSummary;
  data: ToeicTestData;
};

const TOEIC_CONTENT_DIR = path.join(process.cwd(), "content", "toeic");
const TESTS_MANIFEST_PATH = path.join(TOEIC_CONTENT_DIR, "tests.json");

export function getAllToeicTests(): ToeicTestSummary[] {
  if (!fs.existsSync(TESTS_MANIFEST_PATH)) return [];
  try {
    const raw = fs.readFileSync(TESTS_MANIFEST_PATH, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as ToeicTestSummary[]) : [];
  } catch {
    return [];
  }
}

export function getToeicTestById(id: string): ToeicLoadedTest | null {
  const safeId = path.basename(id);
  const summary = getAllToeicTests().find((t) => t.id === safeId);
  if (!summary) return null;

  const dataPath = path.join(TOEIC_CONTENT_DIR, summary.dataFile);
  if (!fs.existsSync(dataPath)) return null;

  try {
    const raw = fs.readFileSync(dataPath, "utf8");
    const data = JSON.parse(raw) as ToeicTestData;
    for (const choicesFile of summary.choicesFiles ?? []) {
      applyChoicesOverlay(data, choicesFile);
    }
    return { summary, data };
  } catch {
    return null;
  }
}

function applyChoicesOverlay(data: ToeicTestData, relPath: string): void {
  const overlayPath = path.join(TOEIC_CONTENT_DIR, relPath);
  if (!fs.existsSync(overlayPath)) return;
  try {
    const parsed = JSON.parse(fs.readFileSync(overlayPath, "utf8")) as ToeicChoicesOverlay;
    const entries = parsed?.questions;
    if (!entries || typeof entries !== "object") return;

    for (const part of data.parts) {
      for (const group of part.groups) {
        for (const question of group.questions) {
          const entry = entries[String(question.number)];
          if (!entry) continue;

          if (!question.questionEn && typeof entry.questionEn === "string") {
            const value = entry.questionEn.trim();
            if (value) question.questionEn = value;
          }

          if (entry.choicesEn && typeof entry.choicesEn === "object") {
            for (const [key, rawValue] of Object.entries(entry.choicesEn)) {
              if (typeof rawValue !== "string") continue;
              const value = rawValue.trim();
              if (!value) continue;
              question.choicesEn = { ...(question.choicesEn ?? {}), [key]: value };
            }
          }
        }
      }
    }
  } catch {
    // Ignore malformed overlay files so the base test still loads.
  }
}

export function resolveToeicAudioUrl(audioPrefix: string, relPath: string): string {
  const cleanPrefix = audioPrefix.replace(/\/+$/, "");
  const cleanRel = relPath.replace(/^\/+/, "");
  return `${cleanPrefix}/${cleanRel}`;
}
