"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import styles from "./Keypad.module.css";

type Keycap = {
  legend: string;
  tone: "graphite" | "ivory" | "code" | "returnKey";
  href: `#${string}`;
  caption: string;
};

const keycaps = [
  { legend: "esc", tone: "ivory", href: "#top", caption: "В начало" },
  {
    legend: "{ }",
    tone: "graphite",
    href: "#project-localeflow",
    caption: "LocaleFlow",
  },
  {
    legend: "TS",
    tone: "graphite",
    href: "#project-react-i18next-scanner",
    caption: "react-i18next-scanner",
  },
  { legend: "⌘", tone: "graphite", href: "#about", caption: "Обо мне" },
  { legend: "</>", tone: "code", href: "#projects", caption: "Все проекты" },
  {
    legend: "JS",
    tone: "graphite",
    href: "#project-math-speed",
    caption: "Math Speed",
  },
  { legend: "fn", tone: "graphite", href: "#experience", caption: "Опыт" },
  { legend: "#", tone: "graphite", href: "#skills", caption: "Мой стек" },
  { legend: "↵", tone: "returnKey", href: "#contact", caption: "Связаться" },
] as const satisfies readonly Keycap[];

const defaultCaption = "Нажмите на клавишу";
const tiltLimit = 3;
const clampAngle = (angle: number) =>
  Math.max(-tiltLimit, Math.min(tiltLimit, angle));

const releasePointer = (event: PointerEvent<HTMLAnchorElement>) => {
  if (event.isPrimary) event.currentTarget.removeAttribute("data-pointer-down");
};

export const Keypad = () => {
  const stageRef = useRef<HTMLElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [focused, setFocused] = useState<string | null>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const tilt = tiltRef.current;
    if (!stage || !tilt) return;

    const tiltAllowed = window.matchMedia(
      "(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    let bounds: DOMRect | null = null;
    let frame: number | null = null;
    let pointerX = 0;
    let pointerY = 0;

    const updateTilt = () => {
      frame = null;
      if (!bounds) {
        bounds = stage.getBoundingClientRect();
        tilt.setAttribute("data-tracking", "");
      }

      const x = (pointerX - bounds.left) / bounds.width;
      const y = (pointerY - bounds.top) / bounds.height;
      const yaw = clampAngle((2 * x - 1) * tiltLimit);
      const pitch = clampAngle((1 - 2 * y) * tiltLimit);
      tilt.style.setProperty("--tilt-x", `${pitch.toFixed(2)}deg`);
      tilt.style.setProperty("--tilt-y", `${yaw.toFixed(2)}deg`);
    };

    const trackPointer = (event: globalThis.PointerEvent) => {
      if (!tiltAllowed.matches || event.pointerType === "touch") return;

      pointerX = event.clientX;
      pointerY = event.clientY;
      frame ??= requestAnimationFrame(updateTilt);
    };

    const resetTilt = () => {
      if (frame !== null) cancelAnimationFrame(frame);
      frame = null;
      if (!bounds) return;

      bounds = null;
      tilt.removeAttribute("data-tracking");
      tilt.style.removeProperty("--tilt-x");
      tilt.style.removeProperty("--tilt-y");
    };

    stage.addEventListener("pointermove", trackPointer, { passive: true });
    stage.addEventListener("pointerleave", resetTilt);
    stage.addEventListener("pointercancel", resetTilt);
    window.addEventListener("scroll", resetTilt, { passive: true });
    window.addEventListener("resize", resetTilt);
    tiltAllowed.addEventListener("change", resetTilt);

    return () => {
      resetTilt();
      stage.removeEventListener("pointermove", trackPointer);
      stage.removeEventListener("pointerleave", resetTilt);
      stage.removeEventListener("pointercancel", resetTilt);
      window.removeEventListener("scroll", resetTilt);
      window.removeEventListener("resize", resetTilt);
      tiltAllowed.removeEventListener("change", resetTilt);
    };
  }, []);

  return (
    <nav className={styles.stage} ref={stageRef} aria-label="Клавиатура портфолио">
      <div className={styles.dots} aria-hidden="true" />
      <div className={styles.reflection} aria-hidden="true" />
      <div className={styles.tilt} ref={tiltRef}>
        <div className={styles.case}>
          <div className={styles.deck}>
            {keycaps.map(({ legend, tone, href, caption }) => (
              <a
                key={href}
                href={href}
                className={styles.key}
                aria-label={`${legend} — ${caption}`}
                onPointerEnter={(event) => {
                  if (event.pointerType !== "touch") setHovered(caption);
                }}
                onPointerLeave={(event) => {
                  if (event.pointerType !== "touch") setHovered(null);
                  releasePointer(event);
                }}
                onPointerDown={(event) => {
                  if (event.isPrimary && event.button === 0) {
                    event.currentTarget.setAttribute("data-pointer-down", "");
                  }
                }}
                onPointerUp={releasePointer}
                onPointerCancel={releasePointer}
                onFocus={() => setFocused(caption)}
                onBlur={(event) => {
                  setFocused(null);
                  event.currentTarget.removeAttribute("data-enter-down");
                }}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.currentTarget.setAttribute("data-enter-down", "");
                  }
                }}
                onKeyUp={(event) => {
                  if (event.key === "Enter") {
                    event.currentTarget.removeAttribute("data-enter-down");
                  }
                }}
              >
                <span className={`${styles.keycap} ${styles[tone]}`} aria-hidden="true">
                  <span className={styles.keyface}>
                    <span className={styles.legend}>{legend}</span>
                  </span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
      <p className={styles.caption} aria-hidden="true">
        <span className={styles.pointerIcon}>☝︎</span>
        {hovered ?? focused ?? defaultCaption}
      </p>
    </nav>
  );
};
