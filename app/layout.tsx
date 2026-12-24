import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { P5RShell } from "@/components/p5r/P5RShell/P5RShell";
import { P5RTransitionProvider } from "@/components/p5r/P5RTransition/P5RTransition";
import { p5FontVariables } from "./fonts";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SIGHTLESS — Persona 5 Royal Blue Portfolio",
  description:
    "Personal portfolio, programming blog, and bookshelf of Sightless — built in Persona 5 Royal Blue style with Motion transitions.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${p5FontVariables} h-full antialiased`}
    >
      <body className="min-h-full">
        <P5RTransitionProvider>
          <P5RShell>{children}</P5RShell>
        </P5RTransitionProvider>
      </body>
    </html>
  );
}
