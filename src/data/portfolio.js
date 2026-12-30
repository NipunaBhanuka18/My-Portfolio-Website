/**
 * Single source of truth for all portfolio content.
 * Edit this file to update text, links, projects or photos — no component changes needed.
 */

export const profile = {
  name: 'Nipuna Bhanuka',
  initials: 'NB',
  role: 'AI Engineer & Full-Stack Builder',
  tagline:
    'Architecting reliable AI agents, multi-tenant SaaS backends, and high-precision ML systems.',
  location: 'Colombo, Sri Lanka',
  timeZone: 'Asia/Colombo',
  status: 'AI Engineer Intern @ SLT-Mobitel · Open to 2027 Roles',

  // Swap images here. Paths are relative to /public.
  photos: {
    profileImage: '/hero.jpeg', // Hero portrait
    aboutImage: '/hero.jpeg', // About section frame
    galleryImages: [], // Optional: [{ src: '/photos/desk.jpg', alt: 'My workspace' }]
  },

  // CV download (Hero, Navbar, mobile menu, ⌘K palette). The file lives at public/Nipuna-Bhanuka-CV.pdf.
  // To update your CV, replace that file and keep the exact name (it's case-sensitive on Vercel).
  cvUrl: '/Nipuna-Bhanuka-CV.pdf',
  cvFileName: 'Nipuna-Bhanuka-CV.pdf', // Suggested filename for the browser's download

  contact: {
    email: 'bhanukakck2018@gmail.com',
    phone: '+94 76 286 4735',
    phoneHref: 'tel:+94762864735',
  },

  socials: {
    github: 'https://github.com/NipunaBhanuka18',
    linkedin: 'https://www.linkedin.com/in/bhanuka-samarasinghe-23ab732a9/',
  },

  about: [
    'I build AI systems that hold up in production: agents with deterministic guardrails, retrieval pipelines that cite their sources, and backends where tenant isolation and access control are designed in from day one.',
    'My approach is metrics first. I validate data before modelling, prove correctness with tests and parity checks, and treat an LLM as one component in a system rather than the whole system.',
  ],

  mindset: [
    { title: 'Deterministic first', body: 'Rules, schemas and validation wrap every model call, with explicit fallbacks when it fails.' },
    { title: 'Measured, not assumed', body: 'Held-out evaluation, coverage reports and parity checks before any claim of "it works".' },
    { title: 'Secure by design', body: 'RBAC, tenant isolation and audit logging are part of the architecture, not an afterthought.' },
  ],
};

export const navLinks = [
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'About', href: '#about' },
];

// Floating chips on the hero portrait. Every value comes from the CV.
export const heroChips = [
  { label: 'Currently', value: 'AI Engineer Intern · SLT-Mobitel' },
  { label: 'AegisMar', value: '92 tests · 94% coverage' },
];

export const experience = [
  {
    role: 'AI Engineer Intern',
    company: 'SLT-Mobitel',
    product: 'Omni Channel Platform (omni-channel-backend & omni-agent-ui)',
    period: 'Jul 2026 – Jan 2027',
    current: true,
    location: 'Colombo, Sri Lanka',
    highlights: [
      'Backend, Cloud & MCP: Built reusable multi-tenant REST APIs (TypeScript, Node.js, Express, DynamoDB, Terraform) with AWS Bedrock, Cognito JWT auth, S3, and an integrated Model Context Protocol (MCP) server.',
      'Security & Multi-Tenancy: Implemented strict tenant isolation, x-tenant-id header-only session validation, tenant-aware middleware, RBAC coverage, and audit logging across workspace onboarding and multi-agent routing workflows.',
      'Frontend UI & Design System: Built React, TypeScript, and Tailwind CSS v4 interfaces featuring a CSS-variable Dark/Light ThemeContext system, GPU-accelerated FibreBackground animations, live AI & MCP Online status badges, and accessible surface contrast.',
      'Project Leadership & Delivery Ownership: Led end-to-end project execution across a full-stack team—managing task breakdowns, delegation, sprint flow, and repository/PR integration (PRs #14, #17); served as the primary liaison with supervisors for milestone alignment, drove the project from development to completion, and delivered live multi-service office demos (:3001, :3002, :5173).',
      'Cross-Layer Debugging: Resolved agent display-name validation errors, nested tenantId response mismatches while preserving multi-tenant isolation, and overlay pointer-events input blocking.',
    ],
    tech: ['TypeScript', 'Node.js', 'Express', 'React', 'Tailwind CSS v4', 'AWS Bedrock', 'Cognito', 'S3', 'DynamoDB', 'Terraform', 'MCP', 'REST APIs'],
  },
];

export const projectCategories = ['All', 'AI & Agents', 'ML & Research', 'Full-Stack'];

/*
 * `flagship: true` renders that project as the wide Bento card when "All" is selected.
 * `pipeline` (3–4 steps) renders as the architecture strip on each card.
 * `tag` (optional) replaces the category chips on cards and in the modal header.
 * `demo` (optional) adds a Live Demo link to the card, the Details modal and the ⌘K palette.
 * `image` (optional, relative to /public) renders a 16:9 screenshot preview on the card and in the modal;
 * `imagePosition` (CSS object-position, default top centre) picks which part survives the crop.
 * `details` powers the in-page Details modal. It's restructured from the CV summary,
 * so edit freely to add more depth. `details.benchmarks` renders as a stat grid; `details.story`
 * ({ title, stack?, body }, `code` spans in backticks) renders as a numbered case study.
 * `githubLabel` (optional) overrides the modal's "View repository" button text.
 */
export const projects = [
  {
    slug: 'echoverse-sim',
    title: 'EchoVerse-Sim',
    subtitle: 'Neuro-Symbolic Multi-Agent Society & Economy Simulator',
    tag: 'Multi-Agent AI · Simulation & Systems',
    featured: true,
    flagship: true,
    categories: ['AI & Agents', 'Full-Stack'],
    image: '/echoverse-sim.png',
    imagePosition: '12% 0%', // 2:1 screenshot in a 16:9 frame: keep the logo, crop the right panel edge
    imageAlt:
      'EchoVerse-Sim studio dashboard in dark mode: residents trading rumours in speech bubbles around the market, an agent inspector with resident nudges and a committed BDI plan, a time-travel timeline and God Mode shock controls.',
    summary:
      'Most multi-agent simulations call an LLM on every tick—causing runaway API costs, latency, and broken world rules. EchoVerse-Sim lets classical AI and game theory run a 16-resident town at $0/tick, waking Gemini 3.5 Flash-Lite only for rare social friction, rumors, and economic shocks—complete with per-visitor isolated live worlds.',
    metrics: ['99.73% LLM Call Reduction', '54× Fewer Re-Deliberations', '30/30 Bit-Identical Replay', 'Per-Visitor Isolated Worlds'],
    pipeline: ['Seeded World Tick', 'A* + BDI Agents', 'Event-Gated Gemini', 'Checkpoint & Replay'],
    tech: ['Python', 'FastAPI', 'Next.js 15', 'TypeScript', 'Tailwind CSS', 'HTML5 Canvas', 'Gemini 3.5 Flash-Lite', 'Pydantic v2', 'pytest'],
    github: 'https://github.com/NipunaBhanuka18/EchoVerse',
    githubLabel: 'GitHub & Technical Report',
    demo: 'https://echo-verse-teal.vercel.app',
    details: {
      benchmarks: [
        { value: '99.73%', label: 'LLM Calls Avoided (373 / 138k ticks)' },
        { value: '54×', label: 'Fewer BDI Re-Deliberations' },
        { value: '30/30', label: 'Bit-Identical Replay & 0.0000 Leakage' },
        { value: '269', label: 'Passing Pytest Tests' },
      ],
      story: [
        {
          title: 'The Spark & Builder Philosophy',
          body: 'Built to solve the fatal flaw of naive per-tick LLM agent loops (high cost, non-determinism, hallucinated state) and evolved from a research benchmark engine into an instant-hook, multi-user interactive sandbox on both desktop and mobile.',
        },
        {
          title: 'Neuro-Symbolic Core',
          stack: 'Python / FastAPI',
          body: "16 autonomous residents powered by A* pathfinding, structured BDI intention commitment (`54×` fewer re-deliberations), and Repeated Prisoner's Dilemma bargaining—guarded by an event-triggered `Gemini 3.5 Flash-Lite` + `Pydantic v2` gatekeeper (`99.73%` call reduction) and closed-system money conservation (`0.0000` coin leakage).",
        },
        {
          title: 'Scientific Rigor & Time-Travel',
          body: 'Hourly ring-buffer checkpoints serializing RNG streams and BDI states for `30/30` bit-identical replays and counterfactual timeline forking, backed by 30-seed paired shock benchmarks, 15-seed cognitive ablations (`docs/TECHNICAL_REPORT.md`), and `269` passing `pytest` tests.',
        },
        {
          title: 'Multi-User Product UX & Real-World Concurrency Fixes',
          stack: 'Next.js 15 / Canvas',
          body: 'Engineered session-scoped isolated simulation instances (`X-Session-Id` / `?session_id=`, `1x` private worlds per concurrent visitor with LRU eviction, shared global LLM budget caps, and `Economy.absorb_estate` closed-system recycling), zero-friction "Enter EchoVerse" resident onboarding, live BDI nudges & story toasts, and a dedicated `<768px` zero-scroll `100dvh` mobile app shell (`MobileShell.tsx`).',
        },
      ],
    },
  },
  {
    slug: 'coregrid',
    title: 'CoreGrid',
    subtitle: 'Enterprise Asset Lifecycle & Multi-Agent AI',
    featured: true,
    flagship: true,
    categories: ['AI & Agents', 'Full-Stack'],
    summary:
      '4-person academic flagship project. Independently built a C#/.NET Budget Analysis Agent within a four-agent workflow combining deterministic financial triage, LLM-assisted option ranking, schema validation, and failure fallbacks. Engineered asset transfer/disposal workflows with 6 guarded approval checks, atomic transitions, separation of duties, and PostgreSQL optimistic concurrency control, plus Flutter QR-verification features.',
    metrics: ['4-Agent Workflow', '6 Guarded Checks', 'Optimistic Concurrency'],
    pipeline: ['Financial Triage', 'LLM Option Ranker', '6 Guarded Checks', 'Atomic PostgreSQL'],
    tech: ['C#', 'ASP.NET Core', 'PostgreSQL', 'React', 'Flutter', 'Gemini / Groq'],
    github: 'https://github.com/CoreGrid-org/CoreGrid',
    details: {
      role: '4-person academic flagship project. I independently built the Budget Analysis Agent and engineered the asset transfer/disposal workflows.',
      problem:
        'Enterprise asset transfers and disposals need approvals that are auditable, cannot be bypassed, and stay consistent under concurrent edits, while AI assistance must never act unchecked.',
      architecture: [
        'Four-agent workflow; my C#/.NET Budget Analysis Agent combines deterministic financial triage with LLM-assisted option ranking (Gemini / Groq).',
        'Schema validation on model output, with failure fallbacks when the LLM response is invalid or unavailable.',
        'Transfer/disposal workflows guarded by 6 approval checks, atomic state transitions and separation of duties.',
        'PostgreSQL optimistic concurrency control to prevent lost updates on concurrent approvals.',
        'Flutter QR-verification features for physical asset checks.',
      ],
    },
  },
  {
    slug: 'aegismar',
    title: 'Project AegisMar (v0.1.0)',
    subtitle: 'Maritime AIS Analytics & Spatial-Indexing Benchmark Pipeline',
    featured: true,
    categories: ['Data Engineering · Spatial Indexing & ML Research'],
    summary:
      'Released v0.1.0 of a Python maritime AIS analytics and spatial-indexing benchmark pipeline (143,124 canonical rows) with exact clustering parity (ARI = 1.0), a 6-layer DuckDB store, FastAPI endpoints, and a Leaflet UI. Verified that H3 r8 cuts full-scale candidate evaluations from 602.2M to 41.0M and delivers a 1.2663× speedup on the primary run (1.1413× at 100k), while documenting host/power sensitivity across hardware.',
    metrics: [
      '1.2663× Full-Scale Speedup (ARI = 1.0)',
      '6-Layer DuckDB + FastAPI + Leaflet Dashboard',
      'Quality Gates & Honest Research Rigor',
    ],
    pipeline: ['Validated AIS Ingestion', 'BallTree vs H3', '6-Layer DuckDB Store', 'FastAPI Read-Only API', 'Leaflet Dashboard', 'v0.1.0 Release'],
    tech: ['Python', 'BallTree', 'H3', 'DuckDB', 'FastAPI', 'Leaflet', 'PyArrow', 'Parquet', 'pytest', 'mypy'],
    github: 'https://github.com/NipunaBhanuka18/Project-AegisMar',
    status: 'Released (v0.1.0, research & engineering prototype)',
    details: {
      role: 'Pipeline architecture, spatial indexing (BallTree vs. H3), 6-layer DuckDB store, FastAPI read-only API, Leaflet dashboard, release & close-out',
      collaborator: 'Kishakya Gayathri (Track B Collaborator — ML profiling/evaluation, anomaly export, cross-machine W8-01 run)',
      problem:
        'Maritime AIS vessel clustering needs reproducible, validated pipelines with spatial neighbour search that is faster without sacrificing correctness, plus transparent engineering rigor and honest reporting of hardware sensitivity.',
      architecture: [
        'Validated ingestion pipelines (PyArrow / Parquet) over 143,116 filtered AIS rows.',
        'Deterministic BallTree ST-DBSCAN reference model as the correctness baseline.',
        'Uber H3 neighbourhood candidate provider with exact neighbour-graph parity.',
        'H3 r8 cuts full-scale candidate evaluations from 602.2M to 41.0M (13,188,256 edges, 241 clusters), ARI = 1.0 exact clustering parity.',
        '1.2663× full-scale speedup (95% CI [1.1985, 1.3341], p_holm = 0.0078); 1.1413× at 100k.',
        '6-layer DuckDB store with dataset fingerprinting and anchorage extraction; anomaly export integration (702 features across 208 vessels).',
        'FastAPI read-only API with sub-50ms routes: /api/v1/anomalies (45.54 ms), /api/v1/clusters?geometry=centroid (20.81 ms); Leaflet dashboard.',
        '689 passing pytest tests (97.71% recorded coverage on 671 tests, >=85% enforced); clean ruff check/format (127 files) & mypy (62 files); cross-machine AMD sensitivity run (1.067× at full); Track B ML-05 evaluation (+0.415 F1 on H-ML1; H-ML2 not established).',
      ],
      caveat:
        'Research and engineering prototype (not a live commercial or operational maritime deployment). Single-host primary timings; tracemalloc excludes native/RSS memory. Track B collaborator: Kishakya Gayathri.',
    },
  },
  {
    slug: 'datalens-ai',
    title: 'DataLens AI',
    subtitle: 'AI-Powered Data Science & ML Readiness Copilot',
    featured: true,
    categories: ['AI & Agents'],
    summary:
      'AI-assisted data profiling platform pairing deterministic statistical diagnostics (missingness, skewness, VIF, mutual information, model assumptions) with LangGraph agents that reason over computed metadata rather than raw CSV rows to generate prioritized guidance, interactive visualizations, and PDF reports.',
    metrics: ['LangGraph Agents', 'Metadata-First Privacy', 'Automated PDF Reports'],
    pipeline: ['Statistical Diagnostics', 'Metadata Profile', 'LangGraph Agents', 'Guidance & PDF'],
    tech: ['Python', 'Polars', 'scikit-learn', 'LangGraph', 'Next.js'],
    github: 'https://github.com/NipunaBhanuka18/DataLens-AI',
    details: {
      problem:
        'Checking whether a dataset is ready for ML is slow and manual, and handing raw rows to an LLM raises both privacy and accuracy concerns.',
      architecture: [
        'Deterministic statistical diagnostics: missingness, skewness, VIF, mutual information and model-assumption checks (Polars, scikit-learn).',
        'LangGraph agents reason over computed metadata, not raw CSV rows (metadata-first privacy).',
        'Prioritized guidance with interactive visualizations.',
        'Automated PDF report generation, delivered through a Next.js interface.',
      ],
    },
  },
  {
    slug: 'hotel-cancellation',
    title: 'Hotel Booking Cancellation',
    subtitle: 'Predictive Analytics',
    featured: false,
    categories: ['ML & Research'],
    summary:
      "Engineered dataset ingestion, schema/quality validation, leakage prevention, and train-only EDA on 87,138 deduplicated bookings. Team's calibrated XGBoost model achieved strong generalization on 13,071 held-out bookings.",
    metrics: ['0.774 Test PR-AUC', '0.895 ROC-AUC', '87,138 Bookings'],
    pipeline: ['Ingest & Validate', 'Leakage Guard', 'Train-only EDA', 'Calibrated XGBoost'],
    tech: ['Python', 'XGBoost', 'scikit-learn', 'Pandas'],
    github: 'https://github.com/HasithaErandika/hotel-booking-cancellation-ml',
    details: {
      role: 'Team project. I engineered the data foundation: ingestion, validation, leakage prevention and EDA.',
      problem: 'Predict which hotel bookings will be cancelled, without leaking future information into the model.',
      architecture: [
        'Dataset ingestion with schema and data-quality validation; 87,138 bookings after deduplication.',
        'Leakage prevention and train-only EDA to keep evaluation honest.',
        "Team's calibrated XGBoost model: 0.774 PR-AUC and 0.895 ROC-AUC on 13,071 held-out bookings.",
      ],
    },
  },
  {
    slug: 'knowledgehub-ai',
    title: 'KnowledgeHub AI',
    subtitle: 'Enterprise RAG Knowledge Assistant',
    featured: false,
    categories: ['AI & Agents'],
    summary:
      'Retrieval-Augmented Generation knowledge engine enabling semantic search, grounded citations, and fast context retrieval across structured and unstructured documents.',
    metrics: ['Semantic RAG', 'Grounded Citations', 'Low-Latency Retrieval'],
    pipeline: ['Documents', 'pgvector Embeddings', 'Semantic Retrieval', 'Cited Answers'],
    tech: ['Python', 'FastAPI', 'pgvector', 'LLM APIs', 'Next.js'],
    github: 'https://github.com/NipunaBhanuka18/knowledgehub-ai',
    details: {
      problem: 'Teams need fast answers from scattered documents, and those answers must be verifiably grounded in their sources.',
      architecture: [
        'Semantic search over pgvector embeddings across structured and unstructured documents.',
        'Retrieval-Augmented Generation with grounded citations back to source passages.',
        'FastAPI backend tuned for low-latency context retrieval, with a Next.js interface.',
      ],
    },
  },
];

// `icon` maps to a lucide-react icon in SkillsSection.js
export const skillGroups = [
  {
    title: 'AI & LLM Engineering',
    icon: 'brain',
    skills: ['LangGraph', 'AI Agents', 'RAG', 'Structured Outputs', 'Prompt Design', 'Tool/API Integration', 'Gemini / Groq / AWS Bedrock', 'Model Context Protocol (MCP)'],
  },
  {
    title: 'Machine Learning & Data',
    icon: 'flask',
    skills: ['Python', 'scikit-learn', 'XGBoost', 'Polars', 'Pandas', 'NumPy', 'Spatial Clustering (ST-DBSCAN, H3)', 'Statistical Analysis'],
  },
  {
    title: 'Backend & Full-Stack',
    icon: 'code',
    skills: ['TypeScript', 'Node.js', 'Express', 'Tailwind CSS v4', 'C#', 'ASP.NET Core', 'FastAPI', 'Next.js', 'React', 'Flutter', 'REST APIs'],
  },
  {
    title: 'Cloud & Infrastructure',
    icon: 'cloud',
    skills: ['AWS (Bedrock, Lambda, S3, Cognito)', 'PostgreSQL', 'pgvector', 'Docker', 'Git', 'GitHub Actions', 'DynamoDB', 'Terraform'],
  },
];

export const education = [
  {
    kind: 'degree',
    title: 'BSc (Hons) in Information Technology — Specialization in Artificial Intelligence',
    org: 'Sri Lanka Institute of Information Technology (SLIIT)',
    period: 'Expected 2028',
    note: '3rd Year, 2nd Semester',
  },
  {
    kind: 'certification',
    title: 'Generative AI with Large Language Models',
    org: 'DeepLearning.AI / Coursera',
    period: 'July 2026',
  },
  {
    kind: 'school',
    title: 'G.C.E. Advanced Level',
    org: 'Kingswood College, Kandy',
    period: '2024',
  },
];
