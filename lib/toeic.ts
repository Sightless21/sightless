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
    return { summary, data };
  } catch {
    return null;
  }
}

export function resolveToeicAudioUrl(audioPrefix: string, relPath: string): string {
  const cleanPrefix = audioPrefix.replace(/\/+$/, "");
  const cleanRel = relPath.replace(/^\/+/, "");
  return `${cleanPrefix}/${cleanRel}`;
}
