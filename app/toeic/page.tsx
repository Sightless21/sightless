import type { Metadata } from "next";
import { ToeicListView } from "@/components/p5r/Toeic/ToeicListView";
import { getAllToeicTests } from "@/lib/toeic";

export const metadata: Metadata = {
  title: "TOEIC Listening Studio — SIGHTLESS",
  description: "Sliced per-question TOEIC listening tests with instant audio jumps and explanations.",
};

export default function ToeicPage() {
  const tests = getAllToeicTests();
  return <ToeicListView tests={tests} />;
}
