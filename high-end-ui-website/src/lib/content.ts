export interface ProblemItem {
  number: string;
  title: string;
  description: string;
  metric: string;
}

export interface CapabilityCard {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  accent: "cyan" | "indigo" | "violet";
}

export interface WorkflowProcess {
  id: string;
  stepNumber: string;
  title: string;
  subtitle: string;
  subSteps: {
    step: string;
    label: string;
    detail: string;
  }[];
  linkLabel: string;
}

export interface AudienceCard {
  id: string;
  badge: string;
  role: string;
  description: string;
  impact: string;
  column: "left" | "right";
  accent: "cyan" | "indigo" | "emerald" | "violet";
}

export interface OfficeLocation {
  country: string;
  city: string;
  building: string;
  street: string;
  postal: string;
  mapsUrl: string;
  embedUrl: string;
}

export const SITE_CONFIG = {
  brandName: "AxiomFlow",
  tagline: "Autonomous Risk, Compliance & Contract Intelligence",
  url: "https://axiomflow.ai",
  description:
    "AxiomFlow transforms fragmented regulatory filings, legal contracts, and enterprise PDFs into cryptographically verified, decision-ready intelligence.",
  email: "briefing@axiomflow.ai",
};

export const NAV_LINKS = [
  { label: "The Problem", href: "#problem" },
  { label: "What We Do", href: "#what-we-do" },
  { label: "Architecture", href: "#how-it-fits" },
  { label: "Who We Help", href: "#who-we-help" },
  { label: "Offices", href: "#footer" },
];

export const HERO_METRICS = [
  { value: "99.94%", label: "Line-Level Citation Precision" },
  { value: "< 1.4s", label: "Cross-Jurisdiction Clause Audit" },
  { value: "100%", label: "Immutable Evidence Provenance" },
];

export const PROBLEM_ITEMS: ProblemItem[] = [
  {
    number: "01",
    title: "Dark Data Trapped Across Siloed Filings",
    description:
      "Critical exposure terms, vendor liabilities, and regulatory obligations remain locked inside scanned PDFs, annexes, and multi-language correspondence invisible to core systems.",
    metric: "84% Unindexed",
  },
  {
    number: "02",
    title: "Fragile Extraction Without Verifiable Lineage",
    description:
      "Generic language models hallucinate clauses and strip context. Without exact page, bounding-box, and clause lineage, compliance officers cannot sign off on automated outputs.",
    metric: "Zero Audit Trail",
  },
  {
    number: "03",
    title: "Manual Triage Multiplies Operational Latency",
    description:
      "Legal, risk, and underwriting analysts lose thousands of hours toggling across spreadsheets, shared drives, and legacy portals while turnaround windows shrink.",
    metric: "14x Slower Review",
  },
  {
    number: "04",
    title: "Silent Policy Drift Between Cycles",
    description:
      "When regulatory mandates update overnight, static repositories fail to flag newly non-compliant agreements until an external audit uncovers the gap.",
    metric: "Delayed Detection",
  },
];

export const WHAT_WE_DO_BULLETS = [
  {
    number: "01",
    text: "Continuously normalize multi-format filings, scanned annexes, and policy PDFs into typed, schema-enforced knowledge graphs.",
  },
  {
    number: "02",
    text: "Execute deterministic clause cross-checks, anomaly scoring, and human-escalated approvals with cryptographic citation anchors.",
  },
  {
    number: "03",
    text: "Intelligence shouldn't replace executive judgment — it should arm it with absolute clarity.",
  },
];

export const CAPABILITY_CARDS: CapabilityCard[] = [
  {
    id: "sentinel-ingest",
    code: "MOD // 01",
    title: "Sentinel Ingest",
    subtitle: "High-Throughput Signal Parsing",
    description:
      "Ingests complex PDFs, tables, handwritten amendments, and encrypted archives with layout-aware structural reconstruction and zero data loss.",
    tags: ["Multi-Modal Parsing", "Schema Grounding", "Clause Fingerprinting"],
    accent: "cyan",
  },
  {
    id: "verdict-matrix",
    code: "MOD // 02",
    title: "Verdict Matrix",
    subtitle: "Policy-Driven Case Orchestration",
    description:
      "Routes exceptions, threshold breaches, and conflicting obligations through configurable approval playbooks with full human-in-the-loop sign-off.",
    tags: ["Deterministic Rules", "Human Escalation", "Immutable Ledger"],
    accent: "indigo",
  },
  {
    id: "pulse-telemetry",
    code: "MOD // 03",
    title: "Pulse Telemetry",
    subtitle: "Predictive Risk & Portfolio Radar",
    description:
      "Unifies semantic search with quantitative risk drift telemetry—surfacing hidden counterparty exposure and regulatory anomalies in real time.",
    tags: ["Semantic Recall", "Exposure Radar", "Board-Ready Briefs"],
    accent: "violet",
  },
];

export const WORKFLOW_PROCESSES: WorkflowProcess[] = [
  {
    id: "ingest",
    stepNumber: "01",
    title: "Sentinel Ingest",
    subtitle: "Raw filings captured, normalized & fingerprinted.",
    linkLabel: "Inspect Sentinel Ingest",
    subSteps: [
      { step: "1", label: "Stream Capture", detail: "PDFs, scans, vaults & APIs" },
      { step: "2", label: "Layout Parse", detail: "Tables, seals & signatures" },
      { step: "3", label: "Entity Bind", detail: "Parties, dates & jurisdictions" },
      { step: "4", label: "Hash Anchor", detail: "Bounding-box provenance" },
    ],
  },
  {
    id: "orchestrate",
    stepNumber: "02",
    title: "Verdict Matrix",
    subtitle: "Automated rule evaluation & exception governance.",
    linkLabel: "Inspect Verdict Matrix",
    subSteps: [
      { step: "1", label: "Policy Match", detail: "Cross-check mandate rules" },
      { step: "2", label: "Risk Triage", detail: "Score variance & exposure" },
      { step: "3", label: "Expert Review", detail: "Targeted analyst escalation" },
      { step: "4", label: "Sign & Seal", detail: "Cryptographic audit entry" },
    ],
  },
  {
    id: "synthesize",
    stepNumber: "03",
    title: "Pulse Telemetry",
    subtitle: "Portfolio-wide signals & board-level foresight.",
    linkLabel: "Inspect Pulse Telemetry",
    subSteps: [
      { step: "1", label: "Vector Index", detail: "Cross-corpus semantic recall" },
      { step: "2", label: "Drift Detect", detail: "Surface emerging anomalies" },
      { step: "3", label: "Simulations", detail: "Model regulatory shifts" },
      { step: "4", label: "Dispatch", detail: "Live executive brief & API" },
    ],
  },
];

export const WHY_PILLARS = [
  {
    title: "Evidence Over Black Boxes",
    description:
      "Every extracted figure, clause, and anomaly binds directly to exact source coordinates—eliminating blind trust in opaque AI summaries.",
    badge: "VERIFIABLE CORE",
  },
  {
    title: "Zero-Trust Enterprise Perimeter",
    description:
      "Deploy inside dedicated VPCs, sovereign air-gapped clusters, or hybrid cloud nodes with zero model training on proprietary records.",
    badge: "SOVEREIGN DEPLOY",
  },
  {
    title: "Calibrated Human Sovereignty",
    description:
      "Automation clears 90% of routine verification while surfacing nuanced edge cases to domain specialists with side-by-side proof.",
    badge: "HUMAN-GOVERNED",
  },
];

export const WHO_WE_HELP_CARDS: AudienceCard[] = [
  {
    id: "risk-officers",
    badge: "RISK & COMPLIANCE",
    role: "Chief Risk & Compliance Officers",
    description:
      "Maintain continuous audit readiness across thousands of active regulatory filings, disclosures, and multi-jurisdictional mandates.",
    impact: "Zero surprise findings during statutory inspections",
    column: "left",
    accent: "cyan",
  },
  {
    id: "legal-counsel",
    badge: "LEGAL OPERATIONS",
    role: "General Counsel & Deal Teams",
    description:
      "Accelerate M&A due diligence, counterparty obligation mapping, and complex indemnity reviews from weeks down to minutes.",
    impact: "92% faster clause verification with full source citations",
    column: "right",
    accent: "indigo",
  },
  {
    id: "data-architects",
    badge: "PLATFORM ENGINEERING",
    role: "CIOs & Enterprise Data Architects",
    description:
      "Replace brittle point-solution OCR scripts with a deterministic, API-first pipeline that integrates cleanly into Snowflake, Kafka, and SAP.",
    impact: "Production deployment in weeks inside private VPCs",
    column: "left",
    accent: "emerald",
  },
  {
    id: "portfolio-leads",
    badge: "EXECUTIVE LEADERSHIP",
    role: "Investment & Underwriting Leaders",
    description:
      "Quantify hidden contractual risk, concentration exposure, and SLA bottlenecks across entire portfolios before capital is committed.",
    impact: "Real-time clarity across every strategic commitment",
    column: "right",
    accent: "violet",
  },
];

export const OFFICES: OfficeLocation[] = [
  {
    country: "UNITED STATES",
    city: "New York",
    building: "One Manhattan West, Floor 38",
    street: "395 Ninth Avenue",
    postal: "New York, NY 10001",
    mapsUrl: "https://maps.google.com/?q=One+Manhattan+West+New+York+NY+10001",
    embedUrl:
      "https://maps.google.com/maps?q=One%20Manhattan%20West%2C%20New%20York%2C%20NY%2010001&t=&z=15&ie=UTF8&iwloc=&output=embed",
  },
  {
    country: "UNITED KINGDOM",
    city: "London",
    building: "22 Bishopsgate, Level 29",
    street: "City of London",
    postal: "London EC2N 4BQ",
    mapsUrl: "https://maps.google.com/?q=22+Bishopsgate+London+EC2N+4BQ",
    embedUrl:
      "https://maps.google.com/maps?q=22%20Bishopsgate%2C%20London%20EC2N%204BQ&t=&z=15&ie=UTF8&iwloc=&output=embed",
  },
];

export const SITEMAP_LINKS = [
  { label: "Home", href: "#top" },
  { label: "Sentinel Ingest", href: "#what-we-do" },
  { label: "Verdict Matrix", href: "#what-we-do" },
  { label: "Pulse Telemetry", href: "#what-we-do" },
  { label: "The Problem", href: "#problem" },
  { label: "Architecture", href: "#how-it-fits" },
  { label: "Why AxiomFlow", href: "#why-it-matters" },
  { label: "Who We Help", href: "#who-we-help" },
  { label: "Security", href: "#why-it-matters" },
  { label: "Request Demo", href: "#cta" },
];
