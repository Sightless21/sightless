"use client";

import { BookOpen, Briefcase, Headphones, Home, Mail, PenLine } from "lucide-react";
import { motion } from "motion/react";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { PROFILE } from "@/lib/portfolio-data";
import { P5RBackdrop } from "../P5RBackdrop/P5RBackdrop";
import { P5RMaskEye, P5RStar } from "../P5RShapes";
import { P5RLink } from "../P5RTransition/P5RTransition";
import styles from "./P5RShell.module.css";

const ROUTES = [
  { href: "/", label: "Hideout", short: "Home", stamp: "HIDEOUT", sub: "BACK TO BASE", icon: Home },
  { href: "/work", label: "Work", short: "Work", stamp: "MISSIONS", sub: "SELECT TARGET", icon: Briefcase },
  { href: "/blog", label: "Blog", short: "Blog", stamp: "DEV BLOG", sub: "FIELD DISPATCH", icon: PenLine },
  { href: "/bookshelf", label: "Books", short: "Books", stamp: "BOOKSHELF", sub: "LIBRARY ARCHIVE", icon: BookOpen },
  { href: "/toeic", label: "TOEIC", short: "TOEIC", stamp: "TOEIC LISTENING", sub: "PARTS 1–4 ONLY", icon: Headphones },
  { href: "/contact", label: "Contact", short: "Contact", stamp: "CALLING CARD", sub: "SEND NOTICE", icon: Mail },
];

export function P5RShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  const isRouteActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <div className={styles.backdrop}>
      <P5RBackdrop pathname={pathname} />
      <header className={styles.hud}>
        <P5RLink href="/" className={styles.dateHud} stampLabel="HIDEOUT" stampSub="MAIN MENU">
          <span className={styles.dateBox}>
            <span className={styles.dateNum}>12/24</span>
            <span className={styles.dateDay}>THU</span>
          </span>
          <span className={styles.brandBox}>
            <P5RMaskEye size={22} />
            {PROFILE.codename}
          </span>
        </P5RLink>

        <nav className={styles.topnav} aria-label="Main menu">
          {ROUTES.map((route) => {
            const active = isRouteActive(route.href);
            return (
              <P5RLink
                key={route.href}
                href={route.href}
                stampLabel={route.stamp}
                stampSub={route.sub}
                className={`${styles.navBtn} ${active ? styles.navBtnActive : ""}`}
              >
                <span>
                  {active ? <P5RStar size={12} /> : null}
                  {route.label}
                </span>
              </P5RLink>
            );
          })}
        </nav>
      </header>

      <main className={styles.main}>
        <motion.div
          key={pathname}
          initial={{ opacity: 0, y: 24, rotate: -0.6 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 0.48, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
        >
          {children}
        </motion.div>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <span>© 2026 {PROFILE.codename} — Persona 5 Royal Blue Portfolio (Mock Data)</span>
          <div className={styles.footerLinks}>
            {ROUTES.map((route) => (
              <P5RLink
                key={route.href}
                href={route.href}
                stampLabel={route.stamp}
                stampSub={route.sub}
                className={styles.footerLink}
              >
                {route.short}
              </P5RLink>
            ))}
          </div>
        </div>
      </footer>

      <div className={styles.tyt} aria-hidden="true">
        <P5RStar size={11} />
        TAKE YOUR TIME
      </div>

      {/* Mobile P5R bottom tab bar — NO hamburger menu */}
      <nav className={styles.bottomNav} aria-label="Mobile menu">
        {ROUTES.map((route) => {
          const active = isRouteActive(route.href);
          const Icon = route.icon;
          return (
            <P5RLink
              key={route.href}
              href={route.href}
              stampLabel={route.stamp}
              stampSub={route.sub}
              className={`${styles.tabBtn} ${active ? styles.tabBtnActive : ""}`}
            >
              <Icon size={17} strokeWidth={active ? 2.5 : 2} />
              <span>{route.short}</span>
            </P5RLink>
          );
        })}
      </nav>
    </div>
  );
}
