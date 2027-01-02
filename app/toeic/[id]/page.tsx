import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ToeicTestView } from "@/components/p5r/Toeic/ToeicTestView";
import { getAllToeicTests, getToeicTestById } from "@/lib/toeic";

export function generateStaticParams() {
  return getAllToeicTests().map((t) => ({ id: t.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const loaded = getToeicTestById(id);
  return {
    title: loaded ? `${loaded.summary.title} — TOEIC Listening Studio` : "Test Not Found — SIGHTLESS",
  };
}

export default async function ToeicTestPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const loaded = getToeicTestById(id);
  if (!loaded) notFound();
  return <ToeicTestView loaded={loaded} />;
}
