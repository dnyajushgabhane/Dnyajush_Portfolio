import { NextResponse } from "next/server";

interface ProbeResult {
  name: string;
  url: string;
  status: number;
  ok: boolean;
  latencyMs: number;
}

async function probeEndpoint(name: string, url: string): Promise<ProbeResult> {
  const start = performance.now();
  try {
    const res = await fetch(url, {
      method: "HEAD",
      cache: "no-store",
      signal: AbortSignal.timeout(4500),
    });
    const latencyMs = Math.round(performance.now() - start);
    return {
      name,
      url,
      status: res.status,
      ok: res.ok || res.status < 400,
      latencyMs,
    };
  } catch {
    return {
      name,
      url,
      status: 0,
      ok: false,
      latencyMs: Math.round(performance.now() - start),
    };
  }
}

export async function GET() {
  const [mundleProbe, raagvidyaProbe, githubRes] = await Promise.all([
    probeEndpoint("mundlepaints.in", "https://www.mundlepaints.in/"),
    probeEndpoint(
      "RaagVidya",
      "https://classical-music-learning-platform.vercel.app"
    ),
    fetch("https://api.github.com/users/dnyajushgabhane", {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "dnyajush-portfolio-health",
      },
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(4500),
    }).catch(() => null),
  ]);

  let githubStats: { publicRepos: number | null; followers: number | null } = {
    publicRepos: null,
    followers: null,
  };

  if (githubRes && githubRes.ok) {
    try {
      const ghData = (await githubRes.json()) as {
        public_repos?: number;
        followers?: number;
      };
      githubStats = {
        publicRepos:
          typeof ghData.public_repos === "number" ? ghData.public_repos : null,
        followers:
          typeof ghData.followers === "number" ? ghData.followers : null,
      };
    } catch {
      // ignore JSON parse failure
    }
  }

  return NextResponse.json(
    {
      checkedAt: new Date().toISOString(),
      services: [mundleProbe, raagvidyaProbe],
      github: githubStats,
      leetcodeSolved: "200+",
    },
    {
      status: 200,
      headers: {
        "Cache-Control": "public, s-maxage=300, stale-while-revalidate=60",
      },
    }
  );
}
