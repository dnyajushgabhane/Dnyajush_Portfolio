"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mic, MicOff, Users, Shield, Search } from "lucide-react";

const PAINT_SWATCHES = [
  { name: "Warm Amber", hex: "#F59E0B", finish: "Matte Silk" },
  { name: "Terracotta", hex: "#EA580C", finish: "WeatherCoat" },
  { name: "Sage Leaf", hex: "#10B981", finish: "Satin Sheen" },
  { name: "Slate Mist", hex: "#64748B", finish: "Primer Base" },
];

export function MundlePaintsPreview() {
  const [selected, setSelected] = useState(PAINT_SWATCHES[0]);

  return (
    <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-3.5 dark:border-[#262932] dark:bg-[#0C0D0F]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 pb-2.5 dark:border-[#262932]">
        <div className="flex items-center gap-2">
          <span
            className="h-4 w-4 rounded-md border border-black/10"
            style={{ backgroundColor: selected.hex }}
          />
          <span className="font-mono text-[11px] font-semibold text-zinc-800 dark:text-[#F3F4F6]">
            {selected.name} • {selected.finish}
          </span>
        </div>
        <span className="rounded border border-emerald-500/30 bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-700 dark:text-[#10B981]">
          0.00 CLS
        </span>
      </div>

      {/* Swatch Picker */}
      <div className="mt-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5">
          {PAINT_SWATCHES.map((swatch) => (
            <button
              key={swatch.name}
              type="button"
              onClick={() => setSelected(swatch)}
              aria-label={`Select ${swatch.name}`}
              style={{ backgroundColor: swatch.hex }}
              className={`h-5 w-5 rounded-md transition-transform ${
                selected.name === swatch.name
                  ? "scale-110 ring-2 ring-zinc-900 ring-offset-1 dark:ring-[#F3F4F6] dark:ring-offset-[#0C0D0F]"
                  : "opacity-75 hover:opacity-100"
              }`}
            />
          ))}
        </div>
        <div className="font-mono text-[10px] text-zinc-500 dark:text-[#9CA3AF]">
          Edge Proxy → :8080 (REST + Socket.IO)
        </div>
      </div>
    </div>
  );
}

export function RaagVidyaPreview() {
  const [muted, setMuted] = useState(false);
  const [waitingRoom, setWaitingRoom] = useState(true);

  return (
    <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-3.5 dark:border-[#262932] dark:bg-[#0C0D0F]">
      {/* Topology Diagram */}
      <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
        <div className="rounded-lg border border-zinc-200 bg-white px-2 py-1.5 text-zinc-800 dark:border-[#262932] dark:bg-[#131519] dark:text-[#F3F4F6]">
          Instructor
        </div>

        <div className="relative flex-1 border-t border-dashed border-emerald-500/50">
          <motion.span
            animate={{ x: [0, 32, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
            className="absolute -top-1 left-0 h-2 w-2 rounded-full bg-[#10B981]"
          />
        </div>

        <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 px-2 py-1.5 font-semibold text-amber-700 dark:text-[#F59E0B]">
          LiveKit SFU
        </div>

        <div className="relative flex-1 border-t border-dashed border-emerald-500/50">
          <motion.span
            animate={{ x: [32, 0, 32] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
            className="absolute -top-1 left-0 h-2 w-2 rounded-full bg-[#10B981]"
          />
        </div>

        <div className="rounded-lg border border-zinc-200 bg-white px-2 py-1.5 text-zinc-800 dark:border-[#262932] dark:bg-[#131519] dark:text-[#F3F4F6]">
          Students
        </div>
      </div>

      {/* Interactive Controls */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            className={`inline-flex items-center gap-1 rounded-md border px-2 py-1 font-mono text-[10px] transition-colors ${
              muted
                ? "border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-[#F59E0B]"
                : "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-[#10B981]"
            }`}
          >
            {muted ? (
              <MicOff className="h-3 w-3" />
            ) : (
              <Mic className="h-3 w-3" />
            )}
            <span>{muted ? "Muted" : "Live Audio"}</span>
          </button>

          <button
            type="button"
            onClick={() => setWaitingRoom((w) => !w)}
            className="inline-flex items-center gap-1 rounded-md border border-zinc-200 bg-white px-2 py-1 font-mono text-[10px] text-zinc-700 transition-colors hover:border-zinc-300 dark:border-[#262932] dark:bg-[#131519] dark:text-[#9CA3AF]"
          >
            <Users className="h-3 w-3" />
            <span>{waitingRoom ? "Lobby: 2" : "Admitted"}</span>
          </button>
        </div>

        <span className="font-mono text-[10px] text-[#10B981]">&lt;200ms</span>
      </div>
    </div>
  );
}

export function CraftConnectPreview() {
  const [role, setRole] = useState<"buyer" | "artisan">("buyer");
  const [filter, setFilter] = useState<"All" | "Ceramics" | "Textiles">("All");

  return (
    <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-3.5 dark:border-[#262932] dark:bg-[#0C0D0F]">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 font-mono text-[10px] text-zinc-600 dark:text-[#9CA3AF]">
          <Shield className="h-3 w-3 text-[#F59E0B]" />
          <span>RBAC:</span>
          <button
            type="button"
            onClick={() => setRole(role === "buyer" ? "artisan" : "buyer")}
            className="rounded border border-amber-500/30 bg-amber-500/10 px-1.5 py-0.5 font-semibold text-amber-700 dark:text-[#F59E0B]"
          >
            {role === "buyer" ? "Buyer Flow" : "Artisan Admin"}
          </button>
        </div>

        <div className="flex items-center gap-1 font-mono text-[10px]">
          {(["All", "Ceramics", "Textiles"] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`rounded px-1.5 py-0.5 transition-colors ${
                filter === cat
                  ? "bg-zinc-900 text-white dark:bg-[#1A1D23] dark:text-[#F3F4F6]"
                  : "text-zinc-500 dark:text-[#9CA3AF]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-2.5 flex items-center justify-between rounded-lg border border-zinc-200 bg-white px-2.5 py-2 font-mono text-[10px] dark:border-[#262932] dark:bg-[#131519]">
        <span className="flex items-center gap-1.5 text-zinc-700 dark:text-[#F3F4F6]">
          <Search className="h-3 w-3 text-zinc-400" />
          {role === "buyer"
            ? `GET /catalog?category=${filter.toLowerCase()}`
            : `PATCH /artisan/inventory (${filter})`}
        </span>
        <span className="text-[#10B981]">200 OK</span>
      </div>
    </div>
  );
}

const MINI_PATCHES = [
  0.2, 0.5, 0.7, 0.4, 0.3, 0.1,
  0.4, 0.9, 0.98, 0.85, 0.6, 0.2,
  0.3, 0.82, 0.95, 0.91, 0.55, 0.2,
  0.15, 0.45, 0.65, 0.52, 0.3, 0.1,
];

export function DeepFakePreview() {
  const [activeIdx, setActiveIdx] = useState(8);

  return (
    <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-3.5 dark:border-[#262932] dark:bg-[#0C0D0F]">
      <div className="flex items-center justify-between gap-3">
        <div className="grid grid-cols-6 gap-1">
          {MINI_PATCHES.map((w, i) => (
            <button
              key={i}
              type="button"
              onMouseEnter={() => setActiveIdx(i)}
              onClick={() => setActiveIdx(i)}
              aria-label={`Attention patch ${i + 1}`}
              style={{ opacity: 0.25 + w * 0.75 }}
              className={`h-3.5 w-3.5 rounded-[2px] transition-transform ${
                activeIdx === i ? "scale-110 ring-1 ring-[#F59E0B]" : ""
              } ${w > 0.75 ? "bg-[#F59E0B]" : "bg-zinc-400 dark:bg-zinc-600"}`}
            />
          ))}
        </div>

        <div className="space-y-1 text-right font-mono text-[10px]">
          <div className="font-bold text-amber-600 dark:text-[#F59E0B]">
            99.27% ViT Accuracy
          </div>
          <div className="text-zinc-500 dark:text-[#9CA3AF]">
            1,90,000+ frames • &lt;500ms/frame
          </div>
          <div className="text-[#10B981]">
            Token #{activeIdx + 1}: {(MINI_PATCHES[activeIdx] * 100).toFixed(0)}% attn
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectBentoPreview({ projectId }: { projectId: string }) {
  const renderPreview = () => {
    switch (projectId) {
      case "mundle-paints":
        return <MundlePaintsPreview />;
      case "raagvidya":
        return <RaagVidyaPreview />;
      case "craftconnect":
        return <CraftConnectPreview />;
      case "deepfake-detection":
        return <DeepFakePreview />;
      default:
        return null;
    }
  };

  return <div data-cursor="sandbox">{renderPreview()}</div>;
}
