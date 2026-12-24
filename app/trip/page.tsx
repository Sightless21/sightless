import type { Metadata } from "next";
import { Kanit } from "next/font/google";
import { TripPlanner } from "@/components/trip/TripPlanner/TripPlanner";

const kanit = Kanit({
  subsets: ["thai", "latin"],
  weight: ["400", "600", "900"],
  style: ["normal", "italic"],
  variable: "--font-trip",
  display: "swap",
});

export const metadata: Metadata = {
  title: "เดตคริสต์มาส เจริญกรุง — SIGHTLESS",
  description:
    "แผนเดตวันคริสต์มาสในกรุงเทพ เลือกและเรียงจุดแวะ ร้านอาหาร ดูเวลา บันทึกและแชร์แผนได้",
};

export default function TripPage() {
  return <TripPlanner fontClass={kanit.variable} />;
}
