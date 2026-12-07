"use client";

import { useEffect, useRef } from "react";

interface DataPacket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
}

const GRID_SPACING = 36;
const PROXIMITY_RADIUS = 180;

export function DynamicGridBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let isDark = document.documentElement.classList.contains("dark");
    let pointerX = -9999;
    let pointerY = -9999;
    let rafId = 0;

    const packets: DataPacket[] = [];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawnPacket = () => {
      if (packets.length >= 6 || width === 0 || height === 0) return;
      const cols = Math.floor(width / GRID_SPACING);
      const rows = Math.floor(height / GRID_SPACING);
      if (cols < 2 || rows < 2) return;

      const horizontal = Math.random() > 0.5;
      const col = Math.floor(Math.random() * cols);
      const row = Math.floor(Math.random() * rows);
      const speed = 1.4 + Math.random() * 1.1;

      packets.push({
        x: col * GRID_SPACING,
        y: row * GRID_SPACING,
        vx: horizontal ? (Math.random() > 0.5 ? speed : -speed) : 0,
        vy: horizontal ? 0 : Math.random() > 0.5 ? speed : -speed,
        life: 0,
        maxLife: 90 + Math.floor(Math.random() * 80),
      });
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      const dotColor = isDark
        ? "rgba(148, 163, 184, 0.14)"
        : "rgba(15, 23, 42, 0.14)";
      const vectorColorPrimary = isDark
        ? "rgba(56, 189, 248, 0.25)"
        : "rgba(2, 132, 199, 0.22)";
      const vectorColorSecondary = isDark
        ? "rgba(245, 158, 11, 0.2)"
        : "rgba(5, 150, 105, 0.18)";

      const cols = Math.ceil(width / GRID_SPACING) + 1;
      const rows = Math.ceil(height / GRID_SPACING) + 1;
      const rSq = PROXIMITY_RADIUS * PROXIMITY_RADIUS;

      const activeNodes: { x: number; y: number; strength: number }[] = [];

      // Draw base dot matrix + collect nodes near cursor
      ctx.fillStyle = dotColor;
      for (let c = 0; c < cols; c++) {
        const x = c * GRID_SPACING;
        for (let r = 0; r < rows; r++) {
          const y = r * GRID_SPACING;
          const dx = x - pointerX;
          const dy = y - pointerY;
          const distSq = dx * dx + dy * dy;

          if (distSq < rSq) {
            const strength = 1 - Math.sqrt(distSq) / PROXIMITY_RADIUS;
            activeNodes.push({ x, y, strength });
          } else {
            ctx.fillRect(x - 0.75, y - 0.75, 1.5, 1.5);
          }
        }
      }

      // Illuminate nearby nodes & hairline vectors to pointer
      for (let i = 0; i < activeNodes.length; i++) {
        const node = activeNodes[i];
        ctx.fillStyle =
          node.strength > 0.45 ? vectorColorPrimary : vectorColorSecondary;
        ctx.beginPath();
        ctx.arc(node.x, node.y, 1.2 + node.strength * 1.4, 0, Math.PI * 2);
        ctx.fill();

        if (node.strength > 0.32) {
          ctx.strokeStyle =
            node.strength > 0.6 ? vectorColorPrimary : vectorColorSecondary;
          ctx.lineWidth = 0.75;
          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(pointerX, pointerY);
          ctx.stroke();
        }
      }

      // Orthogonal data packets along grid lines
      if (!prefersReducedMotion) {
        if (Math.random() < 0.04) spawnPacket();

        for (let i = packets.length - 1; i >= 0; i--) {
          const p = packets[i];
          p.x += p.vx;
          p.y += p.vy;
          p.life += 1;

          const alpha =
            Math.sin((p.life / p.maxLife) * Math.PI) * (isDark ? 0.45 : 0.35);

          ctx.strokeStyle = isDark
            ? `rgba(245, 158, 11, ${alpha})`
            : `rgba(2, 132, 199, ${alpha})`;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - p.vx * 8, p.y - p.vy * 8);
          ctx.stroke();

          if (
            p.life >= p.maxLife ||
            p.x < -20 ||
            p.x > width + 20 ||
            p.y < -20 ||
            p.y > height + 20
          ) {
            packets.splice(i, 1);
          }
        }
      }
    };

    const tick = () => {
      if (document.hidden) return;
      drawFrame();
      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        cancelAnimationFrame(rafId);
      } else if (!prefersReducedMotion) {
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(tick);
      }
    };

    resize();
    tick();

    const onMouseMove = (e: MouseEvent) => {
      if (document.hidden) return;
      pointerX = e.clientX;
      pointerY = e.clientY;
      if (prefersReducedMotion) {
        drawFrame();
      }
    };

    const onMouseLeave = () => {
      pointerX = -9999;
      pointerY = -9999;
    };

    const themeObserver = new MutationObserver(() => {
      isDark = document.documentElement.classList.contains("dark");
      if (prefersReducedMotion) {
        drawFrame();
      }
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      cancelAnimationFrame(rafId);
      themeObserver.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
