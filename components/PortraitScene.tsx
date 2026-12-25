"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./PortraitScene.module.css";

const clamp = (value: number) => Math.max(-1, Math.min(1, value));

export const PortraitScene = ({ children }: { children: ReactNode }) => {
  const sceneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;

    const motion = window.matchMedia(
      "(prefers-reduced-motion: no-preference) and (any-hover: hover) and (any-pointer: fine)",
    );
    let bounds: DOMRect | null = null;
    let frame: number | null = null;
    let pointerX = 0;
    let pointerY = 0;

    const updateLayers = () => {
      frame = null;
      bounds ??= scene.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;

      const x = clamp((2 * (pointerX - bounds.left)) / bounds.width - 1);
      const y = clamp((2 * (pointerY - bounds.top)) / bounds.height - 1);
      if (!scene.hasAttribute("data-tracking")) {
        scene.setAttribute("data-tracking", "");
      }
      scene.style.setProperty("--ribbon-yaw", `${(x * 4).toFixed(2)}deg`);
      scene.style.setProperty("--ribbon-pitch", `${(-y * 3).toFixed(2)}deg`);
    };

    const trackPointer = (event: PointerEvent) => {
      if (!motion.matches || event.pointerType === "touch") return;

      pointerX = event.clientX;
      pointerY = event.clientY;
      frame ??= requestAnimationFrame(updateLayers);
    };

    const reset = () => {
      if (frame !== null) cancelAnimationFrame(frame);
      frame = null;
      if (!bounds) return;

      bounds = null;
      scene.removeAttribute("data-tracking");
      scene.style.removeProperty("--ribbon-yaw");
      scene.style.removeProperty("--ribbon-pitch");
    };

    scene.addEventListener("pointermove", trackPointer, { passive: true });
    scene.addEventListener("pointerleave", reset);
    scene.addEventListener("pointercancel", reset);
    window.addEventListener("blur", reset);
    window.addEventListener("resize", reset);
    window.addEventListener("scroll", reset, { passive: true });
    motion.addEventListener("change", reset);

    return () => {
      reset();
      scene.removeEventListener("pointermove", trackPointer);
      scene.removeEventListener("pointerleave", reset);
      scene.removeEventListener("pointercancel", reset);
      window.removeEventListener("blur", reset);
      window.removeEventListener("resize", reset);
      window.removeEventListener("scroll", reset);
      motion.removeEventListener("change", reset);
    };
  }, []);

  return (
    <div className={styles.scene} ref={sceneRef}>
      <div className={styles.back} aria-hidden="true" />
      <div className={styles.subject}>{children}</div>
      <div className={styles.front} aria-hidden="true" />
    </div>
  );
};
