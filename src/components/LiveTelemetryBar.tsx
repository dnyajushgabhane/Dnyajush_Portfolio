"use client";

import { useEffect, useState } from "react";
import { Activity, Code2 } from "lucide-react";
import { GithubIcon } from "./BrandIcons";

interface ServiceHealth {
  name: string;
  url: string;
  status: number;
  ok: boolean;
  latencyMs: number;
}

interface HealthResponse {
  services: ServiceHealth[];
  github: {
    publicRepos: number | null;
    followers: number | null;
  };
  leetcodeSolved: string;
}

export function LiveTelemetryBar() {
  const [health, setHealth] = useState<HealthResponse | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/health")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: HealthResponse | null) => {
        if (active && data) {
          setHealth(data);
        }
      })
      .catch(() => {
        // fail silently; fallback badges remain visible
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200/90 bg-white/80 px-4 py-2.5 font-mono text-[11px] backdrop-blur-md dark:border-[#262932] dark:bg-[#131519]/90">
      <div className="flex flex-wrap items-center gap-3">
        <span className="inline-flex items-center gap-1.5 font-semibold text-slate-700 dark:text-[#F3F4F6]">
          <Activity className="h-3.5 w-3.5 text-[#10B981]" />
          <span>Live System Telemetry</span>
        </span>

        {health ? (
          health.services.map((svc) => (
            <a
              key={svc.name}
              href={svc.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-slate-700 transition-colors hover:border-emerald-500/40 dark:border-[#262932] dark:bg-[#0C0D0F] dark:text-[#9CA3AF]"
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  svc.ok ? "bg-[#10B981]" : "bg-[#F59E0B]"
                }`}
              />
              <span>{svc.name}</span>
              <span className={svc.ok ? "text-[#10B981]" : "text-[#F59E0B]"}>
                {svc.status > 0 ? `${svc.status} OK` : "TIMEOUT"}
              </span>
              <span className="text-slate-400 dark:text-zinc-500">
                {svc.latencyMs}ms
              </span>
            </a>
          ))
        ) : (
          <span className="text-slate-500 dark:text-[#9CA3AF]">
            Probing production endpoints...
          </span>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-3 text-slate-600 dark:text-[#9CA3AF]">
        {health?.github.publicRepos !== null &&
          health?.github.publicRepos !== undefined && (
            <span className="inline-flex items-center gap-1.5">
              <GithubIcon className="h-3.5 w-3.5 text-amber-600 dark:text-[#F59E0B]" />
              <span>{health.github.publicRepos} Public Repos</span>
            </span>
          )}
        <span className="inline-flex items-center gap-1.5">
          <Code2 className="h-3.5 w-3.5 text-[#10B981]" />
          <span>{health?.leetcodeSolved ?? "200+"} LeetCode DSA</span>
        </span>
      </div>
    </div>
  );
}
