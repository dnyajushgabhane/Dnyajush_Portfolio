"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Radio, Zap, ScanFace } from "lucide-react";

type WorkbenchTab = "webrtc" | "hydration" | "vit";

const TABS: { id: WorkbenchTab; label: string; tag: string }[] = [
  { id: "webrtc", label: "WebRTC Audio", tag: "RaagVidya" },
  { id: "hydration", label: "Hydration & CLS", tag: "Mundle Paints" },
  { id: "vit", label: "ViT Analyzer", tag: "DeepFake ViT" },
];

const VIT_INITIAL_WEIGHTS = [
  0.12, 0.18, 0.24, 0.31, 0.29, 0.22, 0.16, 0.11,
  0.19, 0.42, 0.68, 0.74, 0.71, 0.63, 0.38, 0.17,
  0.22, 0.64, 0.89, 0.94, 0.92, 0.84, 0.59, 0.21,
  0.25, 0.71, 0.95, 0.99, 0.97, 0.91, 0.66, 0.24,
  0.21, 0.58, 0.88, 0.93, 0.94, 0.86, 0.55, 0.19,
  0.16, 0.39, 0.62, 0.79, 0.76, 0.61, 0.34, 0.15,
  0.12, 0.24, 0.41, 0.53, 0.49, 0.37, 0.21, 0.11,
  0.09, 0.14, 0.21, 0.27, 0.25, 0.19, 0.13, 0.08,
];

export function EngineeringWorkbench() {
  const [activeTab, setActiveTab] = useState<WorkbenchTab>("webrtc");

  // Tab 1: WebRTC Audio/Latency state
  const [networkLoadMs, setNetworkLoadMs] = useState(48);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Tab 2: Hydration & CLS Inspector state
  const [hydrationMode, setHydrationMode] = useState<"eager" | "observer">(
    "observer"
  );

  // Tab 3: ViT Frame Analyzer state
  const [hoveredPatch, setHoveredPatch] = useState<number>(27);

  // Animate Canvas waveform for WebRTC tab
  useEffect(() => {
    if (activeTab !== "webrtc") return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let phase = 0;

    const render = () => {
      const width = canvas.width;
      const height = canvas.height;
      ctx.clearRect(0, 0, width, height);

      const jitterFactor = (networkLoadMs - 20) / 160; // 0 to 1
      const midY = height / 2;

      // Baseline grid line
      ctx.strokeStyle = "rgba(156, 163, 175, 0.15)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, midY);
      ctx.lineTo(width, midY);
      ctx.stroke();

      // Primary acoustic wave
      ctx.strokeStyle = networkLoadMs <= 120 ? "#10B981" : "#F59E0B";
      ctx.lineWidth = 2;
      ctx.beginPath();

      for (let x = 0; x < width; x++) {
        const normX = x / width;
        const envelope = Math.sin(normX * Math.PI);
        const harmonic =
          Math.sin(normX * 18 + phase) * 0.6 +
          Math.sin(normX * 37 - phase * 1.4) * 0.4;
        const packetJitter =
          jitterFactor > 0.35
            ? Math.sin(normX * 80 + phase * 3) * jitterFactor * 5
            : 0;
        const y =
          midY + (harmonic * (18 + jitterFactor * 8) * envelope + packetJitter);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      phase += 0.065;
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [activeTab, networkLoadMs]);

  // Derived WebRTC telemetry
  const sfuBitrate = Math.round(128 - ((networkLoadMs - 20) / 160) * 44);
  const jitterMs = Math.max(3, Math.round(networkLoadMs * 0.14));
  const packetLoss =
    networkLoadMs < 110
      ? "0.0%"
      : `${(((networkLoadMs - 110) / 70) * 1.4).toFixed(1)}%`;

  // Derived ViT telemetry
  const patchRow = Math.floor(hoveredPatch / 8) + 1;
  const patchCol = (hoveredPatch % 8) + 1;
  const patchAttention = (
    (VIT_INITIAL_WEIGHTS[hoveredPatch] ?? 0.5) * 100
  ).toFixed(1);

  return (
    <div
      data-cursor="sandbox"
      className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white/85 shadow-sm backdrop-blur-md dark:border-[#262932] dark:bg-[#131519]/95"
    >
      {/* Workbench Header */}
      <div className="flex items-center justify-between border-b border-zinc-200 bg-zinc-50/70 px-4 py-2.5 dark:border-[#262932] dark:bg-[#1A1D23]">
        <div className="flex items-center gap-2 font-mono text-[11px] font-medium text-zinc-600 dark:text-[#9CA3AF]">
          <span className="h-2 w-2 rounded-full bg-[#10B981]" />
          <span>WORKBENCH // INTERACTIVE TELEMETRY</span>
        </div>
        <span className="font-mono text-[10px] text-zinc-500 dark:text-[#9CA3AF]">
          v2.6-prod
        </span>
      </div>

      {/* Tabs */}
      <div
        className="flex gap-1 border-b border-zinc-200 bg-zinc-50/40 p-1.5 dark:border-[#262932] dark:bg-[#0C0D0F]/60"
        role="tablist"
        aria-label="Engineering Workbench Tabs"
      >
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`relative flex-1 rounded-lg px-2.5 py-1.5 text-left transition-colors ${
                isActive
                  ? "text-zinc-950 dark:text-[#F3F4F6]"
                  : "text-zinc-500 hover:text-zinc-800 dark:text-[#9CA3AF] dark:hover:text-[#F3F4F6]"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="workbenchActiveTab"
                  transition={{ type: "spring", stiffness: 380, damping: 28 }}
                  className="absolute inset-0 rounded-lg border border-zinc-200 bg-white shadow-xs dark:border-[#262932] dark:bg-[#1A1D23]"
                />
              )}
              <span className="relative z-10 block font-mono text-[11px] font-semibold">
                {tab.label}
              </span>
              <span className="relative z-10 block font-mono text-[9px] text-amber-600 dark:text-[#F59E0B]">
                {tab.tag}
              </span>
            </button>
          );
        })}
      </div>

      {/* Tab Body */}
      <div className="p-4 sm:p-5">
        {activeTab === "webrtc" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-zinc-800 dark:text-[#F3F4F6]">
                <Radio className="h-3.5 w-3.5 text-[#10B981]" />
                <span>LiveKit SFU Jitter-Buffer Sim</span>
              </div>
              <span
                className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-medium ${
                  networkLoadMs <= 120
                    ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-[#10B981]"
                    : "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-[#F59E0B]"
                }`}
              >
                {networkLoadMs <= 120 ? "NOMINAL <200ms" : "ADAPTIVE FEC"}
              </span>
            </div>

            <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-3 dark:border-[#262932] dark:bg-[#0C0D0F]">
              <canvas
                ref={canvasRef}
                width={420}
                height={88}
                className="h-[88px] w-full"
              />
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between font-mono text-[11px]">
                <label
                  htmlFor="webrtc-load-slider"
                  className="text-zinc-600 dark:text-[#9CA3AF]"
                >
                  Simulated Network Load
                </label>
                <span className="font-semibold text-zinc-900 dark:text-[#F3F4F6]">
                  {networkLoadMs} ms
                </span>
              </div>
              <input
                id="webrtc-load-slider"
                type="range"
                min={20}
                max={180}
                value={networkLoadMs}
                onChange={(e) => setNetworkLoadMs(Number(e.target.value))}
                className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-zinc-200 accent-[#F59E0B] dark:bg-[#262932]"
              />
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-2.5 dark:border-[#262932] dark:bg-[#0C0D0F]">
                <div className="font-mono text-[10px] text-zinc-500 dark:text-[#9CA3AF]">
                  SFU Bitrate
                </div>
                <div className="mt-0.5 font-mono text-sm font-bold text-zinc-900 dark:text-[#F3F4F6]">
                  {sfuBitrate} kbps
                </div>
              </div>
              <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-2.5 dark:border-[#262932] dark:bg-[#0C0D0F]">
                <div className="font-mono text-[10px] text-zinc-500 dark:text-[#9CA3AF]">
                  Jitter Buffer
                </div>
                <div className="mt-0.5 font-mono text-sm font-bold text-[#10B981]">
                  {jitterMs} ms
                </div>
              </div>
              <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-2.5 dark:border-[#262932] dark:bg-[#0C0D0F]">
                <div className="font-mono text-[10px] text-zinc-500 dark:text-[#9CA3AF]">
                  Packet Loss
                </div>
                <div className="mt-0.5 font-mono text-sm font-bold text-amber-600 dark:text-[#F59E0B]">
                  {packetLoss}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "hydration" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-zinc-800 dark:text-[#F3F4F6]">
                <Zap className="h-3.5 w-3.5 text-[#F59E0B]" />
                <span>Main-Thread &amp; CLS Profiler</span>
              </div>
              <div className="flex rounded-lg border border-zinc-200 bg-zinc-100 p-0.5 font-mono text-[10px] dark:border-[#262932] dark:bg-[#0C0D0F]">
                <button
                  type="button"
                  onClick={() => setHydrationMode("eager")}
                  className={`rounded-md px-2 py-1 transition-colors ${
                    hydrationMode === "eager"
                      ? "bg-white font-semibold text-zinc-900 shadow-xs dark:bg-[#1A1D23] dark:text-[#F3F4F6]"
                      : "text-zinc-500 dark:text-[#9CA3AF]"
                  }`}
                >
                  Eager
                </button>
                <button
                  type="button"
                  onClick={() => setHydrationMode("observer")}
                  className={`rounded-md px-2 py-1 transition-colors ${
                    hydrationMode === "observer"
                      ? "bg-white font-semibold text-emerald-700 shadow-xs dark:bg-[#1A1D23] dark:text-[#10B981]"
                      : "text-zinc-500 dark:text-[#9CA3AF]"
                  }`}
                >
                  Observer
                </button>
              </div>
            </div>

            {/* Simulated Flamegraph Bars */}
            <div className="space-y-2.5 rounded-xl border border-zinc-200 bg-zinc-50 p-3.5 dark:border-[#262932] dark:bg-[#0C0D0F]">
              {[
                {
                  label: "JS Parse & Eval",
                  eagerPct: 88,
                  observerPct: 58,
                  eagerMs: "142ms",
                  observerMs: "98ms (-30%)",
                },
                {
                  label: "Hydration Blocking",
                  eagerPct: 76,
                  observerPct: 24,
                  eagerMs: "118ms",
                  observerMs: "28ms",
                },
                {
                  label: "Layout Shift (CLS)",
                  eagerPct: 42,
                  observerPct: 3,
                  eagerMs: "0.14",
                  observerMs: "0.00 CLS",
                },
              ].map((bar) => {
                const pct =
                  hydrationMode === "eager" ? bar.eagerPct : bar.observerPct;
                const val =
                  hydrationMode === "eager" ? bar.eagerMs : bar.observerMs;
                return (
                  <div key={bar.label} className="space-y-1">
                    <div className="flex justify-between font-mono text-[10px]">
                      <span className="text-zinc-600 dark:text-[#9CA3AF]">
                        {bar.label}
                      </span>
                      <span
                        className={
                          hydrationMode === "observer"
                            ? "font-semibold text-emerald-600 dark:text-[#10B981]"
                            : "font-semibold text-amber-600 dark:text-[#F59E0B]"
                        }
                      >
                        {val}
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-[#1A1D23]">
                      <motion.div
                        initial={false}
                        animate={{ width: `${pct}%` }}
                        transition={{
                          type: "spring",
                          stiffness: 320,
                          damping: 30,
                        }}
                        className={`h-full rounded-full ${
                          hydrationMode === "observer"
                            ? "bg-[#10B981]"
                            : "bg-[#F59E0B]"
                        }`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <p className="font-mono text-[11px] leading-relaxed text-zinc-600 dark:text-[#9CA3AF]">
              {hydrationMode === "observer"
                ? "IntersectionObserver defers below-the-fold hydration — deployed on mundlepaints.in."
                : "Eager hydration parses all interactive chunks upfront, blocking first input."}
            </p>
          </div>
        )}

        {activeTab === "vit" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-zinc-800 dark:text-[#F3F4F6]">
                <ScanFace className="h-3.5 w-3.5 text-[#F59E0B]" />
                <span>ViT 16×16 Patch Attention</span>
              </div>
              <span className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-700 dark:text-[#10B981]">
                99.27% • &lt;500ms/frame
              </span>
            </div>

            <div className="flex flex-col items-center gap-4 sm:flex-row">
              <div
                className="grid grid-cols-8 gap-1 rounded-xl border border-zinc-200 bg-zinc-50 p-2.5 dark:border-[#262932] dark:bg-[#0C0D0F]"
                role="grid"
                aria-label="Vision Transformer attention patch grid"
              >
                {VIT_INITIAL_WEIGHTS.map((weight, idx) => {
                  const isSelected = hoveredPatch === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onMouseEnter={() => setHoveredPatch(idx)}
                      onClick={() => setHoveredPatch(idx)}
                      aria-label={`Patch ${idx + 1} attention ${(weight * 100).toFixed(0)}%`}
                      style={{
                        opacity: 0.25 + weight * 0.75,
                      }}
                      className={`h-4 w-4 rounded-[3px] transition-transform ${
                        isSelected
                          ? "scale-110 ring-2 ring-[#F59E0B]"
                          : "hover:scale-105"
                      } ${
                        weight > 0.7
                          ? "bg-[#F59E0B]"
                          : weight > 0.4
                            ? "bg-amber-500/60"
                            : "bg-zinc-400 dark:bg-zinc-600"
                      }`}
                    />
                  );
                })}
              </div>

              <div className="w-full flex-1 space-y-2 font-mono text-xs">
                <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-2.5 dark:border-[#262932] dark:bg-[#0C0D0F]">
                  <div className="text-[10px] text-zinc-500 dark:text-[#9CA3AF]">
                    Selected Token
                  </div>
                  <div className="mt-0.5 font-bold text-zinc-900 dark:text-[#F3F4F6]">
                    Patch [{patchRow}, {patchCol}]
                  </div>
                </div>
                <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-2.5 dark:border-[#262932] dark:bg-[#0C0D0F]">
                  <div className="text-[10px] text-zinc-500 dark:text-[#9CA3AF]">
                    Attention Weight
                  </div>
                  <div className="mt-0.5 font-bold text-amber-600 dark:text-[#F59E0B]">
                    {patchAttention}%
                  </div>
                </div>
                <div className="text-[10px] text-zinc-500 dark:text-[#9CA3AF]">
                  Hover patches to inspect self-attention heatmap across 1,90,000+ frames.
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
