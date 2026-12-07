export type ProjectCategory =
  | "All"
  | "Full-Stack & Client"
  | "Real-Time & WebRTC"
  | "AI & ML";

export interface NavLink {
  label: string;
  href: string;
  shortcut: string;
}

export interface ProofMetric {
  value: string;
  label: string;
  sublabel: string;
}

export interface ExperienceHighlight {
  title: string;
  description: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  duration: string;
  tags: string[];
  highlights: ExperienceHighlight[];
}

export interface ProjectTradeOff {
  decision: string;
  chosen: string;
  alternative: string;
  rationale: string;
}

export interface ProjectCodeSnippet {
  label: string;
  language: string;
  code: string;
}

export interface ProjectRFC {
  bottleneck: string;
  architecture: string;
  securityAndPerf: string[];
  outcome: string[];
  tradeOffs: ProjectTradeOff[];
  codeSnippets: ProjectCodeSnippet[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle?: string;
  category: Exclude<ProjectCategory, "All">;
  timeline: string;
  liveUrl?: string;
  repoUrl?: string;
  bentoSpan: "wide" | "narrow";
  tags: string[];
  summary: string;
  highlights: string[];
  rfc: ProjectRFC;
}

export interface PublicationItem {
  title: string;
  venue: string;
  year: string;
  badge: string;
  description: string;
  url?: string;
}

export interface AchievementItem {
  title: string;
  metric: string;
  description: string;
  url?: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  duration: string;
  cgpa: string;
  location: string;
  coursework: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const PORTFOLIO_DATA = {
  profile: {
    name: "Dnyajush Gabhane",
    initials: "DG",
    eyebrow: "Backend & Full-Stack Software Engineer • VIT Pune '26",
    headline: "Dnyajush Gabhane",
    serifAccent: "Architecting resilient backends & tactile web systems",
    subheadline:
      "I build backend APIs that stay fast under load, real-time WebRTC rooms that don't drop frames, and frontends with zero layout shift.",
    availability: "Available for SDE-1 / Backend / Full-Stack Roles",
    resumeUrl:
      "https://github.com/dnyajushgabhane/Resume/blob/main/DnyajushGabhane_01-12-2026.pdf",
    email: "dnyajushgabhane@gmail.com",
    phone: "+91-7083148725",
    location: "Pune / Nagpur, Maharashtra, India",
    github: "https://github.com/dnyajushgabhane",
    linkedin: "https://www.linkedin.com/in/dnyajush-gabhane-653632290/",
  },

  navLinks: [
    { label: "About", href: "#about", shortcut: "1" },
    { label: "Experience", href: "#experience", shortcut: "2" },
    { label: "Projects", href: "#projects", shortcut: "3" },
    { label: "Research", href: "#research", shortcut: "4" },
    { label: "Skills", href: "#skills", shortcut: "5" },
    { label: "Contact", href: "#contact", shortcut: "6" },
  ] satisfies NavLink[],

  proofMetrics: [
    {
      value: "99.27%",
      label: "ViT DeepFake Detection",
      sublabel: "<500ms/frame inference",
    },
    {
      value: "<200ms",
      label: "LiveKit WebRTC Latency",
      sublabel: "Multi-peer SFU streaming",
    },
    {
      value: "0.00 CLS",
      label: "Production Performance",
      sublabel: "mundlepaints.in",
    },
    {
      value: "3 Papers",
      label: "IEEE Xplore & Scopus",
      sublabel: "200+ LeetCode DSA solved",
    },
  ] satisfies ProofMetric[],

  experience: [
    {
      role: "Backend Developer Intern",
      company: "Kelcalix Technologies Pvt. Ltd.",
      location: "Nagpur, Maharashtra",
      duration: "Feb 2026 – Apr 2026",
      tags: [
        "Node.js",
        "Express.js",
        "MongoDB Atlas",
        "Redis",
        "Docker",
        "Socket.IO",
      ],
      highlights: [
        {
          title: "API Architecture & Security",
          description:
            "Designed and built RESTful APIs and real-time event handlers using Node.js, Express.js, and Socket.IO, securing endpoints with HttpOnly JWT authentication, strict CORS, and multi-tier RBAC.",
        },
        {
          title: "Database & Caching Optimization",
          description:
            "Modeled schemas and indexed queries in MongoDB Atlas alongside Redis session caching to cut API response latency and handle concurrent client traffic.",
        },
        {
          title: "DevOps & Production Deployment",
          description:
            "Containerized backend services with Docker and configured automated CI/CD pipelines, health-check probes, and structured error logging, maintaining 100% build pass rates.",
        },
      ],
    },
  ] satisfies ExperienceItem[],

  projectCategories: [
    "All",
    "Full-Stack & Client",
    "Real-Time & WebRTC",
    "AI & ML",
  ] satisfies ProjectCategory[],

  projects: [
    {
      id: "mundle-paints",
      title: "Mundle Paints Web Platform",
      subtitle: "Client Production • mundlepaints.in",
      category: "Full-Stack & Client",
      timeline: "May 2026 – Aug 2026",
      liveUrl: "https://www.mundlepaints.in/",
      bentoSpan: "wide",
      tags: [
        "TypeScript",
        "Next.js",
        "React",
        "Express.js",
        "MongoDB",
        "Socket.IO",
      ],
      summary:
        "Commercial full-stack platform built and deployed in production for Mundle Paints with WebOTP auth, deferred hydration, and zero layout shift.",
      highlights: [
        "Decoupled Next.js / Express.js platform with WebOTP authentication and HttpOnly JWT sessions.",
        "Intersection Observer-based hydration reduced main-thread parsing by 30% and hit 0.00 CLS.",
        "Edge proxy rewrites, cold-start protections, and unified REST + Socket.IO on a shared port.",
      ],
      rfc: {
        bottleneck:
          "The client needed a commercial paint catalog and dealer inquiry platform that felt instant on low-end mobile devices while maintaining same-origin HttpOnly cookies and real-time Socket.IO updates across a decoupled frontend/backend.",
        architecture:
          "Deployed a Next.js App Router frontend with Edge proxy rewrites forwarding `/api/*` and WebSocket upgrades to a single-port Express.js + Socket.IO backend backed by MongoDB.",
        securityAndPerf: [
          "Replaced eager client hydration on heavy catalog sections with Intersection Observer triggers, reducing main-thread JS parsing by 30%.",
          "Locked image and card aspect ratios to guarantee 0.00 Cumulative Layout Shift (CLS) on mobile and desktop.",
          "Implemented WebOTP SMS verification backed by HttpOnly, SameSite JWT cookies and cold-start keep-alive probes.",
        ],
        outcome: [
          "0.00 CLS in production at mundlepaints.in",
          "30% reduction in main-thread JS parse time",
          "Unified REST + Socket.IO transport on a single shared port",
        ],
        tradeOffs: [
          {
            decision: "Hydration Strategy",
            chosen: "IntersectionObserver Hydration",
            alternative: "Eager Full-Page Hydration",
            rationale:
              "Deferring below-the-fold catalog chunks cut main-thread JS parsing by 30% and kept CLS at 0.00 on mobile.",
          },
          {
            decision: "API & Socket Routing",
            chosen: "Edge Proxy Rewrites + Shared Port",
            alternative: "Cross-Origin Subdomain API",
            rationale:
              "Eliminates CORS preflight overhead and allows HttpOnly SameSite cookies across Next.js and Express.",
          },
        ],
        codeSnippets: [
          {
            label: "Edge Proxy Rewrite",
            language: "ts",
            code: `// next.config.ts — unified same-origin routing
async rewrites() {
  return [
    {
      source: "/api/:path*",
      destination: \`\${process.env.BACKEND_URL}/api/:path*\`,
    },
    {
      source: "/socket.io/:path*",
      destination: \`\${process.env.BACKEND_URL}/socket.io/:path*\`,
    },
  ];
}`,
          },
          {
            label: "Observer Hydration",
            language: "tsx",
            code: `// Deferred hydration hook for heavy catalog sections
export function useInViewHydration(rootMargin = "160px") {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setReady(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin]);

  return { ref, ready };
}`,
          },
        ],
      },
    },
    {
      id: "raagvidya",
      title: "RaagVidya",
      subtitle: "Real-Time Classical Music Classroom",
      category: "Real-Time & WebRTC",
      timeline: "Feb 2026 – May 2026",
      liveUrl: "https://classical-music-learning-platform.vercel.app",
      bentoSpan: "narrow",
      tags: [
        "React 19",
        "Node.js",
        "Express",
        "MongoDB Atlas",
        "LiveKit SFU (WebRTC)",
        "Socket.IO",
        "Redis",
        "Docker",
      ],
      summary:
        "Low-latency virtual classroom engineered for interactive classical music instruction with multi-peer WebRTC audio/video.",
      highlights: [
        "LiveKit SFU and Socket.IO classroom delivering <200ms multi-peer audio/video streaming.",
        "Waiting rooms, instructor/student role controls, and real-time chat with Redis state.",
        "Decoupled Render/Vercel deployment with Docker, CI/CD, and React Error Boundaries.",
      ],
      rfc: {
        bottleneck:
          "Mesh WebRTC degrades rapidly past 3–4 peers and struggles with pitch-sensitive classical music audio under variable home broadband conditions.",
        architecture:
          "Built a Selective Forwarding Unit (SFU) media plane using LiveKit paired with Socket.IO for waiting-room signaling and chat, Redis for ephemeral room state, and a Dockerized Express + MongoDB Atlas API.",
        securityAndPerf: [
          "Issued short-lived room tokens scoped by multi-tier RBAC (instructor vs. student vs. waiting-room guest).",
          "Enforced HttpOnly JWT cookies, strict CORS allowlists, and React Error Boundaries around media tracks.",
          "Containerized backend services with Docker and automated CI/CD for zero-regression deployments.",
        ],
        outcome: [
          "<200ms multi-peer audio/video latency via LiveKit SFU",
          "100% zero-regression CI/CD build pass rate",
          "Live waiting room admission and role-gated media controls",
        ],
        tradeOffs: [
          {
            decision: "Media Topology",
            chosen: "LiveKit SFU (WebRTC)",
            alternative: "P2P Mesh WebRTC",
            rationale:
              "P2P mesh saturates student uplink beyond 3–4 peers; SFU scales multi-peer rooms under <200ms latency.",
          },
          {
            decision: "Session & Token Store",
            chosen: "HttpOnly JWT + Redis",
            alternative: "Stateless localStorage JWT",
            rationale:
              "Prevents XSS token exfiltration and enables instant room-kick/role revocation via Redis.",
          },
        ],
        codeSnippets: [
          {
            label: "LiveKit Token & RBAC",
            language: "ts",
            code: `// Scoped SFU access token generation
import { AccessToken } from "livekit-server-sdk";

export async function issueRoomToken(user: {
  id: string;
  role: "instructor" | "student";
  roomId: string;
}) {
  const token = new AccessToken(
    process.env.LIVEKIT_API_KEY,
    process.env.LIVEKIT_API_SECRET,
    { identity: user.id, ttl: "2h" }
  );
  token.addGrant({
    roomJoin: true,
    room: user.roomId,
    canPublish: user.role === "instructor",
    canPublishData: true,
  });
  return token.toJwt();
}`,
          },
          {
            label: "Redis Room State",
            language: "ts",
            code: `// Ephemeral waiting-room state in Redis
export async function admitParticipant(roomId: string, userId: string) {
  const lobbyKey = \`room:\${roomId}:lobby\`;
  const activeKey = \`room:\${roomId}:active\`;
  await redis.multi()
    .srem(lobbyKey, userId)
    .sadd(activeKey, userId)
    .expire(activeKey, 60 * 60 * 4)
    .exec();
}`,
          },
        ],
      },
    },
    {
      id: "craftconnect",
      title: "CraftConnect WebApp",
      subtitle: "Artisan Marketplace & RBAC Storefront",
      category: "Full-Stack & Client",
      timeline: "2026",
      liveUrl:
        "https://craft-connect-main.vercel.app?_vercel_share=d7J0HiKNI4p88bFIfVjQZZPABkkRJ6iO",
      bentoSpan: "narrow",
      tags: [
        "React",
        "Node.js",
        "Express.js",
        "MongoDB",
        "REST APIs",
        "JWT Authentication",
      ],
      summary:
        "Full-stack artisan marketplace connecting local creators directly with buyers through indexed discovery and role-gated order workflows.",
      highlights: [
        "Responsive storefront and seller dashboard for inventory management and customer inquiries.",
        "RESTful APIs with artisan vs. buyer RBAC, JWT sessions, and compound MongoDB indexes.",
        "Optimized media loading and clean component boundaries across desktop and mobile.",
      ],
      rfc: {
        bottleneck:
          "Local artisans needed a direct storefront to manage handcrafted inventory and buyer inquiries without paying marketplace commissions or dealing with slow, unindexed catalog queries.",
        architecture:
          "Designed a role-separated React client and Node.js/Express REST API with MongoDB compound indexes powering category filtering, search, and dual-role dashboards.",
        securityAndPerf: [
          "Enforced strict RBAC middleware separating Artisan inventory mutations from Buyer order/inquiry flows.",
          "Added MongoDB compound indexing on category, price, and artisan IDs for sub-50ms query responses.",
          "Implemented JWT session validation and lazy-loaded product media galleries.",
        ],
        outcome: [
          "Dual-role RBAC separating Artisan and Buyer permissions",
          "Fast indexed catalog search and filtering",
          "Mobile-first storefront and seller dashboard",
        ],
        tradeOffs: [
          {
            decision: "Catalog Querying",
            chosen: "MongoDB Compound Indexes",
            alternative: "In-Memory Application Filtering",
            rationale:
              "Pushing category, price, and artisan filters into compound B-tree indexes keeps queries under 50ms.",
          },
          {
            decision: "Authorization Boundary",
            chosen: "Express RBAC Middleware",
            alternative: "Client-Only Route Guards",
            rationale:
              "Enforces Artisan vs. Buyer mutation boundaries at the API layer regardless of client state.",
          },
        ],
        codeSnippets: [
          {
            label: "RBAC Middleware",
            language: "ts",
            code: `// Role-scoped Express middleware
export function requireRole(...allowed: Array<"artisan" | "buyer">) {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user || !allowed.includes(req.user.role)) {
      return res.status(403).json({ error: "Insufficient role permissions" });
    }
    return next();
  };
}`,
          },
          {
            label: "Indexed Catalog Query",
            language: "ts",
            code: `// Compound-indexed product discovery query
const products = await Product.find({
  category: req.query.category,
  inStock: true,
})
  .select("title price artisanId mediaUrl")
  .sort({ createdAt: -1 })
  .limit(24)
  .lean();`,
          },
        ],
      },
    },
    {
      id: "deepfake-detection",
      title: "DeepFake Detection System",
      subtitle: "Vision Transformer (ViT) Pipeline",
      category: "AI & ML",
      timeline: "Jan 2025 – May 2025",
      bentoSpan: "wide",
      tags: [
        "Python",
        "TensorFlow",
        "Vision Transformer (ViT)",
        "Computer Vision",
      ],
      summary:
        "High-precision deep learning pipeline built to detect manipulated facial media in near real time across video frames.",
      highlights: [
        "Trained a Vision Transformer (ViT) pipeline achieving 99.27% accuracy within 15 epochs.",
        "Processed 1,90,000+ facial image frames to strengthen digital content integrity.",
        "Cut inference latency to under 500ms/frame for near real-time stream analysis.",
      ],
      rfc: {
        bottleneck:
          "Standard CNN detectors miss subtle global facial inconsistencies introduced by modern generative models, while heavy ensembles are too slow for live-stream verification.",
        architecture:
          "Built a TensorFlow Vision Transformer (ViT) pipeline that extracts facial crops, splits them into fixed-size image patches, and applies multi-head self-attention to classify frame authenticity.",
        securityAndPerf: [
          "Curated and preprocessed 1,90,000+ facial frames with balanced augmentation to prevent overfitting.",
          "Converged to 99.27% validation accuracy within 15 training epochs.",
          "Optimized frame batching and preprocessing to keep per-frame inference under 500ms.",
        ],
        outcome: [
          "99.27% classification accuracy in 15 epochs",
          "1,90,000+ image frames processed",
          "<500ms/frame inference latency",
        ],
        tradeOffs: [
          {
            decision: "Backbone Architecture",
            chosen: "Vision Transformer (16×16 Patches)",
            alternative: "Standard ResNet/CNN",
            rationale:
              "Self-attention across facial patches captures global blending artifacts missed by local CNN kernels.",
          },
          {
            decision: "Stream Inference",
            chosen: "Vectorized Frame Batching",
            alternative: "Unbatched Per-Frame Calls",
            rationale:
              "Pre-allocating tensor batches cuts preprocessing overhead and keeps per-frame inference under 500ms.",
          },
        ],
        codeSnippets: [
          {
            label: "ViT Frame Inference",
            language: "py",
            code: `# Batched Vision Transformer frame inference
def predict_frame_batch(model, frames: np.ndarray) -> np.ndarray:
    # frames: (B, 224, 224, 3) normalized to [0, 1]
    logits = model.predict(frames, batch_size=16, verbose=0)
    probs = tf.nn.softmax(logits, axis=-1).numpy()
    return probs[:, 1]  # P(manipulated)`,
          },
        ],
      },
    },
  ] as ProjectItem[],

  publications: [
    {
      title:
        "Vakya: An Intelligent Framework for Automated Research Synthesis and Conference Recommendation",
      venue: "IEEE Xplore",
      year: "2026",
      badge: "IEEE Xplore • 2026",
      description:
        "Automated research synthesis and intelligent conference matching framework.",
      url: "https://ieeexplore.ieee.org/document/11566349",
    },
    {
      title: "DeepFake Detection using DL",
      venue: "Scopus / Crossref – AIDE-2025",
      year: "2025",
      badge: "Scopus / Crossref • AIDE-2025",
      description:
        "Deep learning approach to facial manipulation detection and media integrity verification.",
    },
    {
      title: "IoT-Based Smart Wheelchair",
      venue: "Scopus – CCIT-2024",
      year: "2024",
      badge: "Scopus • CCIT-2024",
      description:
        "Sensor-assisted IoT mobility system designed for enhanced accessibility and safety.",
    },
  ] as PublicationItem[],

  achievements: [
    {
      title: "LeetCode Data Structures & Algorithms",
      metric: "200+ Problems",
      description:
        "Consistent problem-solving across trees, graphs, dynamic programming, and sliding-window patterns.",
      url: "https://leetcode.com/u/dnyajushgabhane/",
    },
    {
      title: "Smart India Hackathon (SIH)",
      metric: "Pre-final Round",
      description:
        "Selected as a Pre-final Round Participant in India's premier national-level engineering hackathon.",
    },
  ] as AchievementItem[],

  education: {
    institution: "Vishwakarma Institute of Technology (VIT Pune)",
    degree: "Bachelor of Technology in Computer Engineering",
    duration: "Dec 2022 – May 2026",
    cgpa: "8.67",
    location: "Pune, Maharashtra",
    coursework: [
      "Data Structures & Algorithms",
      "Operating Systems",
      "Database Management",
      "Computer Networks",
      "Web Technology",
      "Software Development & Modelling",
      "OOP",
      "Cyber Security",
    ],
  } satisfies EducationItem,

  skills: [
    {
      category: "Languages",
      items: ["Java", "Python", "TypeScript", "JavaScript", "C", "SQL", "HTML", "CSS"],
    },
    {
      category: "Frontend",
      items: ["React.js", "Next.js", "Tailwind CSS", "Angular (Basic)"],
    },
    {
      category: "Backend & Real-Time",
      items: [
        "Node.js",
        "Express.js",
        "REST APIs",
        "Socket.IO",
        "LiveKit SFU (WebRTC)",
        "Mongoose",
      ],
    },
    {
      category: "Databases & Caching",
      items: ["MongoDB", "MySQL", "Redis"],
    },
    {
      category: "DevOps & Tools",
      items: [
        "Docker",
        "CI/CD",
        "Git",
        "GitHub",
        "Postman",
        "Figma",
        "IntelliJ IDEA",
        "VS Code",
      ],
    },
    {
      category: "Core Concepts",
      items: [
        "Data Structures & Algorithms (DSA)",
        "Object-Oriented Programming (OOP)",
        "JWT Authentication",
        "RBAC",
        "Agile Methodology",
      ],
    },
  ] satisfies SkillGroup[],
};
