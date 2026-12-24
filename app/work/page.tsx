import type { Metadata } from "next";
import { WorkView } from "@/components/p5r/WorkView/WorkView";

export const metadata: Metadata = {
  title: "Missions — SIGHTLESS",
};

export default function WorkPage() {
  return <WorkView />;
}
