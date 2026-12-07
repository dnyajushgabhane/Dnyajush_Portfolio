"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type CursorMode = "default" | "sandbox" | "label" | "hidden";

export function CustomCursor() {
  const [mode, setMode] = useState<CursorMode>("default");
  const [label, setLabel] = useState<string>("");
  const [visible, setVisible] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  const springConfig = { stiffness: 550, damping: 38, mass: 0.4 };
  const ringX = useSpring(rawX, springConfig);
  const ringY = useSpring(rawY, springConfig);

  useEffect(() => {
    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    const isTouch = navigator.maxTouchPoints > 0 && isCoarse;
    if (isCoarse || isTouch) {
      return;
    }

    document.documentElement.classList.add("custom-cursor-active");

    const onMouseMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible((prev) => (prev ? prev : true));

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const isNativeInput = Boolean(
        target.closest("input, textarea, select, [contenteditable='true']")
      );
      if (isNativeInput) {
        setMode((prev) => (prev === "hidden" ? prev : "hidden"));
        return;
      }

      const cursorEl = target.closest<HTMLElement>("[data-cursor]");
      const cursorValue = cursorEl?.dataset.cursor;

      if (cursorValue === "sandbox") {
        setMode((prev) => (prev === "sandbox" ? prev : "sandbox"));
        setLabel("");
      } else if (cursorValue) {
        setMode((prev) => (prev === "label" ? prev : "label"));
        setLabel((prev) => (prev === cursorValue ? prev : cursorValue));
      } else {
        setMode((prev) => (prev === "default" ? prev : "default"));
        setLabel("");
      }
    };

    const onMouseLeave = () => setVisible(false);
    const onMouseEnter = () => setVisible(true);
    const onVisibilityChange = () => {
      if (document.hidden) {
        setVisible(false);
      }
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      document.documentElement.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [rawX, rawY]);

  if (!visible || mode === "hidden") {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] overflow-hidden"
    >
      {/* Core 8px Dot (tracks raw pointer directly for zero-lag feel) */}
      {mode === "default" && (
        <motion.div
          style={{ x: rawX, y: rawY }}
          className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2"
        >
          <div className="h-2 w-2 rounded-full bg-slate-900 dark:bg-[#F59E0B]" />
        </motion.div>
      )}

      {/* Smooth Spring Trailing Ring / Pill / Crosshair */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2"
      >
        {mode === "default" && (
          <div className="h-[30px] w-[30px] rounded-full border border-zinc-900/40 transition-transform duration-150 dark:border-zinc-100/40" />
        )}

        {mode === "sandbox" && (
          <div className="relative flex h-7 w-7 items-center justify-center">
            <span className="absolute h-4 w-[1.5px] bg-sky-600 dark:bg-[#F59E0B]" />
            <span className="absolute h-[1.5px] w-4 bg-sky-600 dark:bg-[#F59E0B]" />
          </div>
        )}

        {mode === "label" && (
          <div className="whitespace-nowrap rounded-full border border-slate-300 bg-white/95 px-3 py-1 font-mono text-[11px] font-semibold text-slate-900 shadow-lg backdrop-blur-md dark:border-[#F59E0B]/50 dark:bg-[#131519]/95 dark:text-[#F3F4F6]">
            {label}
          </div>
        )}
      </motion.div>
    </div>
  );
}
