import type { Metadata } from "next";
import { ContactView } from "@/components/p5r/ContactView/ContactView";

export const metadata: Metadata = {
  title: "Calling Card — SIGHTLESS",
};

export default function ContactPage() {
  return <ContactView />;
}
