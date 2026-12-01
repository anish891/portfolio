// ─── Type Definitions ────────────────────────────────────────────────────────

export interface NavItem {
  label: string;
  href: string;
}

/** A numbered callout for a project screenshot. x and y are pixels in the 1280x800 screenshot. */
export interface Annotation {
  x: number;
  y: number;
  title: string;
  text: string;
}

export const SCREENSHOT_SIZE = { width: 1280, height: 800 } as const;

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  features: string[];
  /** Short, checkable facts shown on the project row (tests, scope, guarantees). */
  proof: string[];
  techStack: string[];
  category: "ai" | "web" | "mobile";
  /** Where the project stands today, shown next to it. */
  status: ProjectStatus;
  /** When the first public version shipped, e.g. "May 2025". Optional. */
  shipped?: string;
  deployedUrl?: string;
  githubUrl?: string;
  image?: string;
  /** Callouts drawn over `image` (a 1280x800 screenshot). */
  annotations?: Annotation[];
}

export type ProjectStatus = "live" | "demo" | "paused" | "archived";

export const projectStatusLabel: Record<ProjectStatus, string> = {
  live: "Live",
  demo: "Live demo",
  paused: "Paused",
  archived: "Archived",
};

/** "Live · Open source · Shipped May 2025": the status line shown with each project. */
export function projectStatusText(p: Pick<Project, "status" | "shipped" | "githubUrl">): string {
  return [
    projectStatusLabel[p.status],
    ...(p.githubUrl ? ["Open source"] : []),
    ...(p.shipped ? [`Shipped ${p.shipped}`] : []),
  ].join(" · ");
}

/** A smaller project listed in one line under the case studies. */
export interface OtherProject {
  title: string;
  description: string;
  url?: string;
  year?: string;
}

/** One group on the /uses page, e.g. "Hardware" or "Editor". */
export interface UsesSection {
  name: string;
  items: { name: string; note?: string }[];
}

export interface SkillCategory {
  name: string;
  skills: Skill[];
}

export interface Skill {
  name: string;
}

/** A project mentioned in the home page's "Now" section. `id` must match a project in `projects`. */
export interface NowItem {
  id: string;
  label: string;
  blurb: string;
}

export interface TimelineEntry {
  title: string;
  organization: string;
  url?: string;
  location?: string;
  start: string; // e.g. "Jun 2025"
  end: string; // e.g. "Present"
  highlights?: string[];
  tags?: string[];
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

// ─── Navigation ──────────────────────────────────────────────────────────────

// The fixed pages. mainNav() adds Work and Resume once they have content.
export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Writing", href: "/blog" },
  { label: "Uses", href: "/uses" },
];

// ─── Site ────────────────────────────────────────────────────────────────────

export const siteConfig = {
  url: "https://anishtejwani.dev",
  githubUsername: "anish891",
  githubUrl: "https://github.com/anish891",
  linkedinUrl: "https://linkedin.com/in/anishtejwani",
  xUrl: "https://x.com/anish_891",
};

// ─── Hero Content ────────────────────────────────────────────────────────────

export const heroContent = {
  name: "Anish Tejwani",
  intro:
    "I build tools that find the signal in messy data: option chains, spreadsheets, security graphs. I work across the stack, with a focus on AI-powered products and the systems behind them.",
  location: "Mumbai, India",
  status: "Open to full-time & freelance",
  email: "anishtejwani891@gmail.com",
};

// ─── Now ─────────────────────────────────────────────────────────────────────
// Home page "Now" section: the current project, then earlier ones. Keep "What I am working on"
// in content/blog/about-me-in-no-particular-order.mdx in step with this.

export const nowContent: { current: NowItem; previous: NowItem[] } = {
  current: {
    id: "chaindeck",
    label: "ChainDeck",
    blurb: "a live analytics dashboard for NIFTY options",
  },
  previous: [
    {
      id: "unbake",
      label: "Unbake",
      blurb: "which recovers spreadsheet formulas from plain values",
    },
    {
      id: "graph-sentinel",
      label: "GraphSentinel",
      blurb: "an investigation agent for security alerts",
    },
  ],
};

// ─── About ───────────────────────────────────────────────────────────────────

export const aboutContent = {
  /**
   * Specific topics backed by projects or posts on this site. Used as the Person schema's
   * knowsAbout, so search engines and AI tools can match the site to these subjects.
   */
  expertise: [
    "Full-stack web development",
    "LLM agents with human approval",
    "Graph databases (FalkorDB)",
    "Security investigation",
    "Options analytics (open interest, Max Pain, gamma exposure)",
    "Robust regression (RANSAC)",
    "Spreadsheet formula recovery",
    "Streaming statistics (Welford's algorithm)",
    "Next.js",
    "FastAPI",
    "TypeScript",
    "Python",
  ],
  interests: [
    "Artificial Intelligence",
    "Distributed Systems",
    "Backend Engineering",
    "Developer Productivity",
    "System Design",
    "Open Source",
  ],
};

// ─── Experience & Education ──────────────────────────────────────────────────
// Sections stay hidden while these arrays are empty. Newest entry first.
// Example entry:
//   { title: "Backend Developer", organization: "Acme", location: "Remote",
//     start: "Jun 2025", end: "Present", highlights: ["Did X, which led to Y"],
//     tags: ["Python", "FastAPI"] }

export const experience: TimelineEntry[] = [];

export const education: TimelineEntry[] = [];

/** True once there is any work history or education to show on /work. */
export const hasWorkHistory = experience.length > 0 || education.length > 0;

// ─── Résumé and photo ────────────────────────────────────────────────────────
// Résumé: put the PDF in public/ (e.g. public/resume.pdf) and set url to "/resume.pdf".
// A "Resume" link then appears in the nav and on /work. `updated` is shown next to it.
export const resume: { url: string; updated: string } | null = null;

// Photo or avatar: put the image in public/ (square, at least 256x256) and set src.
// It then shows next to your name on the home page and is added to the Person schema.
export const avatar: { src: string; alt: string } | null = null;

// ─── Uses ────────────────────────────────────────────────────────────────────
// Extra groups on /uses, shown under the tech stack. Empty groups are skipped.
// Example: { name: "Hardware", items: [{ name: "MacBook Pro 14\" M3", note: "daily driver" }] }
export const usesContent: UsesSection[] = [];

// ─── Tech Stack ──────────────────────────────────────────────────────────────

export const techStack: SkillCategory[] = [
  {
    name: "Languages",
    skills: [
      { name: "Java" },
      { name: "Python" },
      { name: "TypeScript" },
      { name: "JavaScript" },
    ],
  },
  {
    name: "Frontend",
    skills: [
      { name: "React" },
      { name: "Next.js" },
      { name: "Tailwind" },
      { name: "Flutter" },
    ],
  },
  {
    name: "Backend",
    skills: [
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "FastAPI" },
      { name: "REST APIs" },
    ],
  },
  {
    name: "Data & Cloud",
    skills: [
      { name: "PostgreSQL" },
      { name: "Supabase" },
      { name: "Firebase" },
      { name: "Redis" },
      { name: "FalkorDB" },
      { name: "Vercel" },
    ],
  },
  {
    name: "AI & ML",
    skills: [
      { name: "LangChain" },
      { name: "AI Agents" },
      { name: "LLM Integrations" },
    ],
  },
  {
    name: "Engineering",
    skills: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "CI/CD" },
      { name: "GitHub Actions" },
      { name: "Docker" },
      { name: "Agile" },
    ],
  },
];

// ─── Projects ────────────────────────────────────────────────────────────────

export const projects: Project[] = [
  {
    id: "chaindeck",
    title: "ChainDeck",
    description:
      "A live NIFTY 50 options analytics dashboard: OI buildup, Max Pain, Gamma Exposure, volatility panels and alerts, computed from live NSE data.",
    longDescription:
      "ChainDeck (formerly Nifty OI Tracker) is a live, auto-refreshing dashboard for NIFTY 50 options traders. It pulls the option chain from NSE and turns it into signals: Open Interest buildup, Put-Call Ratio, Max Pain, Central Pivot Range, Gamma Exposure with the zero-gamma level, 25-delta risk reversal and a composite market regime that feeds a plain-language trade setup.\n\nRecent work added a rolling ATM straddle panel, an IV vs realised volatility view on a trading-time basis (with IV percentile against saved sessions), a strike-wise OI structure chart, and configurable browser alerts. Under the hood, Max Pain uses prefix sums instead of a brute-force O(n²) scan, unusual OI flow is flagged with Welford\u0027s online algorithm, and cosine similarity over session feature vectors surfaces days that looked like today.\n\nIntraday snapshots (about one a minute) are stored on Upstash Redis over REST, which powers the timeline chart, the 5m/15m rate-of-change figures and end-of-day session summaries, with an in-memory fallback when no database is configured. A caching Express proxy with request coalescing handles NSE\u0027s cookie and header requirements. The app is hardened with a strict Content-Security-Policy, no third-party assets, input validation, rate limiting and authenticated cron endpoints, and ships with a verification test suite.",
    features: [
      "Live NSE option chain through a caching Express proxy",
      "Max Pain via prefix sums, plus Gamma Exposure and zero-gamma level",
      "Composite market regime and auto-generated trade setup",
      "Rolling ATM straddle and IV vs realised volatility panels",
      "Welford\u0027s algorithm for unusual-flow detection, cosine similarity for session matching",
      "Intraday history on Upstash Redis with in-memory fallback",
      "Configurable browser alerts and strike-wise OI structure chart",
      "Strict CSP, input validation, rate limiting and a test suite",
    ],
    techStack: [
      "JavaScript",
      "Node.js",
      "Express.js",
      "Upstash Redis",
      "Vercel",
    ],
    category: "web",
    status: "live",
    deployedUrl: "https://chaindeck.vercel.app/",
    image: "/projects/chaindeck.jpg",
    annotations: [
      {
        x: 700,
        y: 163,
        title: "Composite market regime",
        text: "Combines the individual signals into one plain-language regime, with a signal-agreement score.",
      },
      {
        x: 700,
        y: 247,
        title: "Live trade setup",
        text: "Bias, key target, invalidation level and strategy, synthesised from CPR, gamma zero-gamma level, PCR rate of change and straddle bounds.",
      },
      {
        x: 640,
        y: 393,
        title: "Smart money flow",
        text: "Flags unusual open-interest moves as they happen, for example a rapid put unwinding at a strike.",
      },
      {
        x: 925,
        y: 500,
        title: "Open interest and velocity",
        text: "Total call and put open interest with the 5-minute and 15-minute rate of change.",
      },
      {
        x: 1222,
        y: 500,
        title: "Key levels",
        text: "Max Pain, the largest call and put walls and how strong each is.",
      },
    ],
    githubUrl: "https://github.com/anish891/chaindeck",
    proof: ["Live NSE data", "Max Pain in one pass", "6 verification scripts"],
  },
  {
    id: "unbake",
    title: "Unbake",
    description:
      "Recovers the formulas behind a spreadsheet exported as plain values, and finds the cells someone typed wrong. Runs entirely in the browser.",
    longDescription:
      "Unbake is formula archaeology for spreadsheets. When a billing system, bank or payroll tool exports a sheet as plain values, every formula is replaced by the number it happened to produce. Unbake works backwards from those numbers: it figures out the formulas that must have made them, then uses those formulas to flag the cells someone typed wrong and to say what kind of slip it was, such as swapped digits or a slipped decimal point.\n\nFor each numeric column it builds a library of candidate terms (other columns, products, ratios, the previous row, lookup tables keyed by text columns) and fits combinations with RANSAC, so a few wrong cells cannot bend the answer. Coefficients snap to the simplest number that loses no rows, so 0.0824999 becomes 0.0825. It also finds rate tables, running totals and threshold IF rules such as overtime and tiered commission. A blame solver then picks the single cell whose correction repairs the most broken calculations without breaking any that hold.\n\nEverything runs in the browser with plain JavaScript and a Web Worker. There is no upload, no server and no AI service, and the deployment sets a strict Content-Security-Policy. It exports an Excel report with the formulas restored and suspect cells highlighted with explanations, ships a command-line version, and is covered by 22 tests, including a fuzz test that recovers 12 random hidden formulas and a check that random data yields no false formulas.",
    features: [
      "RANSAC fitting that survives typos in the data",
      "Recovers lookups, rate tables, running totals and IF rules",
      "Blame solver finds the single most likely mistyped cell",
      "Excel report with formulas restored and suspects highlighted",
      "Runs fully in the browser: no upload, no server, strict CSP",
      "22 tests including a fuzz test, plus a command-line version",
    ],
    techStack: ["JavaScript", "HTML5", "CSS3", "Vercel"],
    category: "web",
    status: "live",
    deployedUrl: "https://unbake.vercel.app/",
    image: "/projects/unbake.jpg",
    annotations: [
      {
        x: 1045,
        y: 100,
        title: "Summary",
        text: "How many formulas were recovered, over how many cells, and how many cells break them.",
      },
      {
        x: 610,
        y: 316,
        title: "Lookup recovered",
        text: "Unit price is a lookup table keyed by the SKU column, rebuilt from the data.",
      },
      {
        x: 600,
        y: 506,
        title: "Exact rows and breaks",
        text: "Each formula reports how many rows it explains exactly and how many break it.",
      },
      {
        x: 1190,
        y: 233,
        title: "Root cause",
        text: "The blame solver picks the cell whose correction repairs the most broken calculations.",
      },
      {
        x: 1180,
        y: 538,
        title: "Kind of slip",
        text: "Each suspect cell is labelled, for example swapped digits or a slipped decimal point.",
      },
    ],
    githubUrl: "https://github.com/anish891/unbake",
    proof: ["22 tests", "Runs in the browser", "No upload, no server"],
  },
  {
    id: "graph-sentinel",
    title: "GraphSentinel AI",
    description:
      "An explainable security investigation agent that traces attacks through a FalkorDB graph of identities, devices, services and incidents, then proposes response actions for human approval.",
    longDescription:
      "GraphSentinel investigates a security alert by traversing the relationships between identities, IPs, devices, services, vulnerabilities, indicators, evidence and past incidents stored in FalkorDB. An LLM agent (Azure OpenAI, Groq, or an offline deterministic planner) chooses which bounded, read-only graph tools to run. Deterministic engines then compute the risk score and decide which simulated response actions are eligible, and a human approves them.\n\nOn the demo dataset it finds a real 5-hop attack chain from the graph, links the alert to two earlier incidents through a shared indicator, collects supporting and contradicting evidence with provenance, and flags and ignores a prompt-injection attempt hidden in a helpdesk ticket. Every finding cites the graph records behind it, completed investigations are written back into the graph so related alerts can recall them, and every step lands in a hash-chained audit trail.\n\nThe backend is FastAPI and the frontend is React and TypeScript with React Flow, run together with Docker Compose. Access is role-based with four-eyes approval, so an investigator cannot approve their own investigation, plus CSRF protection and rate limiting. An evaluation suite runs 14 scenarios against a real FalkorDB (14 of 14 passing, 64 of 64 checks), and CI covers lint, type checks, tests, dependency audits, Trivy and gitleaks. All data is synthetic and all response actions are simulated. The hosted demo is a recorded replay of a real run, served as a static site; the full stack runs locally with Docker.",
    features: [
      "Bounded agent loop over typed, read-only graph tools",
      "Multi-hop attack paths and graph algorithms run inside FalkorDB",
      "Deterministic risk scoring and policy engine, with human approval",
      "Evidence with provenance, contradictions and prompt-injection detection",
      "Hash-chained audit trail and four-eyes approvals",
      "14-scenario evaluation and CI with security scans",
    ],
    techStack: ["Python", "FastAPI", "FalkorDB", "React", "TypeScript", "Docker"],
    category: "ai",
    status: "demo",
    deployedUrl: "https://graphsentinel-ai.vercel.app/",
    image: "/projects/graphsentinel.jpg",
    annotations: [
      {
        x: 1150,
        y: 24,
        title: "Labelled as a replay",
        text: "The hosted demo replays a real run on synthetic data, and says so at the top of every page.",
      },
      {
        x: 335,
        y: 190,
        title: "Deterministic risk score",
        text: "The score comes from a weighted-sum engine, not from the language model.",
      },
      {
        x: 860,
        y: 388,
        title: "Attack path",
        text: "A 5-hop path from the alert to a vulnerability, returned by FalkorDB.",
      },
      {
        x: 1235,
        y: 355,
        title: "Key paths",
        text: "The paths the agent found, including shorter ones that link the alert to earlier incidents.",
      },
      {
        x: 212,
        y: 232,
        title: "Human approval",
        text: "Response actions wait in an approvals queue, where a person signs off. Actions are simulated.",
      },
    ],
    githubUrl: "https://github.com/anish891/graph_sentinel",
    proof: ["14 of 14 scenarios", "64 of 64 checks", "CI with security scans"],
  },
];

// ─── Other projects ──────────────────────────────────────────────────────────
// Smaller builds, experiments and hackathon projects: one line each under the case studies on
// /projects. Newest first. The section stays hidden while this is empty.
export const otherProjects: OtherProject[] = [];

// ─── Social Links ────────────────────────────────────────────────────────────

export const socialLinks: SocialLink[] = [
  {
    name: "GitHub",
    url: "https://github.com/anish891",
    icon: "Github",
  },
  {
    name: "LinkedIn",
    url: "https://linkedin.com/in/anishtejwani",
    icon: "Linkedin",
  },
  {
    name: "X",
    url: "https://x.com/anish_891",
    icon: "X",
  },
  {
    name: "Email",
    url: "mailto:anishtejwani891@gmail.com",
    icon: "Mail",
  },
];

/**
 * The header navigation: the fixed pages, plus Work once there is work history or education and
 * Resume once a résumé is set, so the nav never links to an empty page.
 */
export function mainNav(): NavItem[] {
  const [home, ...rest] = navItems;
  return [
    home,
    ...(hasWorkHistory ? [{ label: "Work", href: "/work" }] : []),
    ...rest,
    ...(resume ? [{ label: "Resume", href: resume.url }] : []),
  ];
}
