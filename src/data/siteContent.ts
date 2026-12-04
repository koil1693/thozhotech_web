export interface Pillar {
  id: string;
  tag: string;
  title: string;
  summary: string;
  highlights: string[];
  icon: 'shield' | 'building' | 'layers' | 'activity';
}

export interface Blueprint {
  code: string;
  category: string;
  title: string;
  challenge: string;
  architecture: string;
  outcomes: string[];
  stack: string[];
}

export interface SolutionDetail {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  deliverables: string[];
  idealFor: string;
  icon: 'landmark' | 'graduation' | 'refresh' | 'smartphone' | 'cloud';
}

export interface IndustryProfile {
  id: string;
  sector: string;
  headline: string;
  description: string;
  painPoints: string[];
  capabilities: string[];
}

export interface EngineeringStandard {
  code: string;
  title: string;
  principle: string;
  implementation: string;
  controls: string[];
}

export const COMPANY_INFO = {
  name: 'THOZHO Technologies',
  brandTagline: 'Your Digital Companion',
  domain: 'thozho.tech',
  tagline: 'Engineering Reliable Software for Complex Operations.',
  subTagline:
    'As your digital companion, we design and build audit-ready financial platforms, institutional portals, enterprise SaaS, and cloud observability systems.',
  email: 'hello@thozho.tech',
  location: 'Tamil Nadu, India — Serving Domestic & Global Teams',
  responseSla: 'Within 1 business day',
};

export const TRUST_SIGNALS = [
  { label: 'Workflow Integrity', value: 'Maker-Checker & RBAC' },
  { label: 'Financial Accuracy', value: 'Double-Entry & Audit Trails' },
  { label: 'Platform Delivery', value: 'Web, Mobile & Cloud APIs' },
  { label: 'Modernization', value: 'Legacy Desktop to Cloud' },
];

export const CORE_PILLARS: Pillar[] = [
  {
    id: 'fintech',
    tag: '01 · Financial & Regulated Systems',
    title: 'Ledger-Grade Financial Software',
    summary:
      'Systems built around accounting truth—supporting collections, disbursements, multi-unit ledgers, reconciliation, and compliance evidence.',
    highlights: [
      'Double-entry general ledger & sub-ledger cores',
      'Segregated Maker-Checker approval gates',
      'Cryptographically chained audit trails & certified PDFs',
      'Rewards, cashback, and commission reconciliation',
    ],
    icon: 'shield',
  },
  {
    id: 'institutional',
    tag: '02 · Education & Institutions',
    title: 'Institutional & Multi-Role Portals',
    summary:
      'Unified digital ecosystems for schools, colleges, trusts, and administrative networks—built for clarity, scale, and regional accessibility.',
    highlights: [
      'Admissions, fee management, attendance & timetables',
      'Multi-role dashboards (Admin, Staff, Institution, Applicant)',
      'Multilingual interfaces & regional language input support',
      'AI-assisted evaluation & automated document workflows',
    ],
    icon: 'building',
  },
  {
    id: 'saas',
    tag: '03 · Enterprise SaaS & Operations',
    title: 'Multi-Tenant SaaS & Field Platforms',
    summary:
      'Production-hardened SaaS platforms and operational tools tailored for high-accountability workflows across commerce, publishing, and supply chains.',
    highlights: [
      'Strict tenant isolation & quota governance',
      'SLA-tracked review, dispatch & vendor workflows',
      'Cross-platform Flutter & React Native mobile apps',
      'Offline-first mobile sync for low-connectivity field teams',
    ],
    icon: 'layers',
  },
  {
    id: 'cloud',
    tag: '04 · Cloud, Telemetry & AI',
    title: 'Infrastructure & Observability Engineering',
    summary:
      'Resilient microservices, centralized telemetry, and practical AI tooling that keep critical business applications fast, visible, and reliable.',
    highlights: [
      'Distributed microservices & API gateway orchestration',
      'Centralized log ingestion, OpenTelemetry & alerting',
      'ML/LLM-assisted anomaly detection & root-cause analysis',
      'Containerized, reproducible cloud or on-prem deployments',
    ],
    icon: 'activity',
  },
];

export const DELIVERY_PROCESS = [
  {
    step: '01',
    title: 'Discover & Model',
    description:
      'We map real operational rules, approval boundaries, compliance requirements, and edge cases before writing application code.',
  },
  {
    step: '02',
    title: 'Architect with Controls',
    description:
      'Role permissions, idempotency, tenant isolation, and audit logging are built into the foundation—never bolted on afterward.',
  },
  {
    step: '03',
    title: 'Build & Verify',
    description:
      'Clean modular backends paired with responsive web and mobile clients, validated through automated unit, API, and workflow checks.',
  },
  {
    step: '04',
    title: 'Deploy & Observe',
    description:
      'Containerized releases with reverse-proxy hardening, telemetry hooks, and long-term maintainability for your internal team.',
  },
];

export const SOLUTION_BLUEPRINTS: Blueprint[] = [
  {
    code: 'BP-01',
    category: 'Regulated Financial Operations',
    title: 'Controlled Approval & Tamper-Evident Evidence Engine',
    challenge:
      'Organizations handling borrower documents, disbursements, or high-value approvals often rely on fragmented chat threads and spreadsheets that fail statutory audits.',
    architecture:
      'Ephemeral customer upload links and messaging webhooks feed into a segregated Maker-Checker workspace backed by an append-only SHA-256 hash chain.',
    outcomes: [
      'Enforces Maker != Checker separation at the API and database boundary',
      'Generates certified, auditor-ready PDF evidence bundles on demand',
      'Detects record tampering in real time with verifiable hash proofs',
    ],
    stack: ['Java 21', 'Spring Boot', 'React', 'MySQL', 'Object Storage'],
  },
  {
    code: 'BP-02',
    category: 'Community Finance & Collections',
    title: 'Real-Time Auction, Passbook & Digital Collection Suite',
    challenge:
      'Traditional group savings and installment businesses struggle with manual receipting, opaque auction calculations, and delayed member passbook updates.',
    architecture:
      'A unified REST + WebSocket backend powers an administrative web console and a cross-platform mobile subscriber app with instant QR payment and ledger sync.',
    outcomes: [
      'Live auction bidding and automated dividend/installment calculation',
      'Digital passbooks, printable receipts, and Excel/PDF financial exports',
      'Single source of truth shared across web operators and mobile members',
    ],
    stack: ['Node.js', 'WebSockets', 'React + TypeScript', 'Flutter', 'MySQL'],
  },
  {
    code: 'BP-03',
    category: 'Institutional Digital Transformation',
    title: 'Legacy Desktop-to-Cloud Multi-Portal Platform',
    challenge:
      'Multi-branch educational trusts and administrative bodies often depend on decades-old desktop databases and disconnected forms across dozens of locations.',
    architecture:
      'Automated legacy data migration feeds into a modular multi-role web platform supporting public portals, school/unit logins, central oversight, and regional language input.',
    outcomes: [
      'Preserves historical records while eliminating single-machine bottlenecks',
      'Supports bilingual interfaces, chunked document uploads, and PDF generation',
      'Role-scoped governance across central leadership and local unit admins',
    ],
    stack: ['React', 'TypeScript', 'Node.js / Spring Boot', 'PostgreSQL / MySQL', 'Docker'],
  },
  {
    code: 'BP-04',
    category: 'Enterprise SaaS & Telemetry',
    title: 'Modular Workflow & Centralized Observability Stack',
    challenge:
      'Growing organizations lose hours diagnosing production bottlenecks, SLA breaches, and cross-service reconciliation mismatches across distributed tools.',
    architecture:
      'Event-driven ingestion pipelines and lightweight server agents stream metrics, logs, and workflow states into rule-based alerting and anomaly-detection dashboards.',
    outcomes: [
      'Tracks operational SLAs, escalations, and multi-stage review lifecycles',
      'Flags infrastructure anomalies and financial mismatches early',
      'Deploys cleanly on private VPS infrastructure or public cloud',
    ],
    stack: ['Spring Boot', 'Python / FastAPI', 'Kafka', 'Redis', 'Recharts'],
  },
];

export const SOLUTIONS_LIST: SolutionDetail[] = [
  {
    id: 'custom-enterprise',
    eyebrow: 'Tailored Platforms',
    title: 'Custom Enterprise Applications',
    description:
      'Purpose-built portals and internal operations platforms designed around your exact organizational hierarchy, approval rules, and reporting needs.',
    deliverables: [
      'Multi-role web portals with granular permission matrices',
      'Configurable master data, workflow state machines & SLA timers',
      'Automated PDF/Excel reporting and executive analytics dashboards',
    ],
    idealFor: 'Operations teams outgrowing spreadsheets and rigid off-the-shelf tools',
    icon: 'landmark',
  },
  {
    id: 'fintech-compliance',
    eyebrow: 'Accuracy & Controls',
    title: 'Fintech & Compliance Engineering',
    description:
      'High-integrity transaction systems where balances reconcile to the penny and every state transition leaves an auditable trail.',
    deliverables: [
      'General ledger, sub-ledger, wallet, and commission accounting cores',
      'Idempotent payment & webhook processing pipelines',
      'Maker-Checker gates, risk rules, and audit-ready evidence exports',
    ],
    idealFor: 'Lending teams, financial services, loyalty programs & treasury ops',
    icon: 'landmark',
  },
  {
    id: 'institutional-modernization',
    eyebrow: 'Digital Transformation',
    title: 'Institutional & Legacy Modernization',
    description:
      'Structured migration from legacy desktop databases, macro workbooks, and paper workflows to secure, accessible cloud platforms.',
    deliverables: [
      'Legacy schema extraction and zero-loss data migration scripts',
      'Public, applicant, branch, and central administration portals',
      'Multilingual UI support and guided onboarding for non-technical staff',
    ],
    idealFor: 'Educational networks, trusts, colleges & multi-branch institutions',
    icon: 'graduation',
  },
  {
    id: 'web-mobile',
    eyebrow: 'Cross-Platform Delivery',
    title: 'Web, Mobile & Offline-First Apps',
    description:
      'Cohesive web dashboards and mobile applications built to perform reliably in real-world field and customer environments.',
    deliverables: [
      'React & Next.js web applications with TypeScript rigor',
      'Cross-platform Flutter & React Native Android/iOS builds',
      'Local SQLite persistence for offline field operations & sync',
    ],
    idealFor: 'Field collection teams, distributors, subscribers & multi-store brands',
    icon: 'smartphone',
  },
  {
    id: 'cloud-ai',
    eyebrow: 'Resilience & Intelligence',
    title: 'Cloud Architecture, Observability & AI',
    description:
      'Backend infrastructure, telemetry pipelines, and practical AI integrations that automate repetitive review and detect anomalies early.',
    deliverables: [
      'API gateways, microservices, and containerized Docker deployments',
      'Centralized logging, metrics dashboards & alert engines',
      'AI-assisted document parsing, evaluation, and anomaly insights',
    ],
    idealFor: 'Engineering teams scaling multi-service platforms or high-volume ops',
    icon: 'cloud',
  },
];

export const INDUSTRIES_LIST: IndustryProfile[] = [
  {
    id: 'finance',
    sector: 'Financial Services & Lending',
    headline: 'Precision ledgers and compliant operational workflows',
    description:
      'Whether managing group savings, lending operations, loyalty liabilities, or multi-unit financial governance, we engineer software where numbers and approvals never drift.',
    painPoints: [
      'Manual reconciliation between collection channels and accounting ledgers',
      'Weak audit visibility when approvals happen over email or chat',
      'Risk of duplicate postings or unauthorized balance adjustments',
    ],
    capabilities: [
      'Immutable double-entry journals & automated reconciliation',
      'Maker-Checker enforcement & SHA-256 audit evidence chains',
      'Real-time collection dashboards, passbooks & GST/financial reporting',
    ],
  },
  {
    id: 'education',
    sector: 'Education & Institutions',
    headline: 'Connected administration across campuses and trusts',
    description:
      'From individual colleges to multi-school networks, we build unified platforms covering public outreach, admissions, academic administration, staff management, and assessments.',
    painPoints: [
      'Siloed desktop software and manual spreadsheet consolidation across branches',
      'Complex admission, scholarship, fee, and compliance reporting cycles',
      'Lack of bilingual or accessible interfaces for regional communities',
    ],
    capabilities: [
      'Modular ERP capabilities: Admissions, Fees, Exams, Attendance & LMS',
      'Central oversight portals with branch-level self-service',
      'AI-assisted evaluation pipelines & bilingual portal workflows',
    ],
  },
  {
    id: 'commerce',
    sector: 'Commerce & Supply Chain',
    headline: 'Financially sound operations from inventory to dispatch',
    description:
      'We build operational software for multi-vendor commerce, agricultural dispatch, and distribution networks—tying inventory movement directly to vendor and customer ledgers.',
    painPoints: [
      'Disconnection between field dispatch/orders and financial settlement',
      'Overselling or inventory leakage in multi-store environments',
      'Field staff working in low-connectivity zones without reliable mobile tools',
    ],
    capabilities: [
      'Reservation-backed inventory, weighted costing & tax invoicing',
      'Trip, dispatch, and vendor-ledger management dashboards',
      'Offline-capable mobile apps for field agents and customers',
    ],
  },
  {
    id: 'saas-tech',
    sector: 'SaaS, Publishing & Technology',
    headline: 'Multi-tenant foundations and production observability',
    description:
      'We partner with teams building complex workflow products, scholarly review systems, or internal cloud tooling that require clean domain modeling and reliable telemetry.',
    painPoints: [
      'Multi-stage review and approval lifecycles slipping past SLAs',
      'Tenant data-leakage risks or inconsistent API authorization',
      'Blind spots across logs, service health, and background workers',
    ],
    capabilities: [
      'Multi-tenant architecture with strict isolation and RBAC',
      'Double-blind review, appeals, and SLA escalation engines',
      'OpenTelemetry instrumentation, centralized logging & AI anomaly alerts',
    ],
  },
];

export const ENGINEERING_STANDARDS: EngineeringStandard[] = [
  {
    code: 'STD-01',
    title: 'Zero-Trust Access & Segregation of Duties',
    principle: 'No single actor should both initiate and approve critical changes.',
    implementation:
      'Stateless JWT authentication, hierarchical RBAC, and server-enforced Maker-Checker gates ensure authorization is validated on every request—never solely in the UI.',
    controls: [
      'Role-scoped API middleware & security filters',
      'Enforced Maker != Checker checks on financial & compliance actions',
      'Rate limiting, input schema validation & secure session handling',
    ],
  },
  {
    code: 'STD-02',
    title: 'Immutable Auditability & Financial Integrity',
    principle: 'Important state changes must leave verifiable, append-only proof.',
    implementation:
      'Critical workflows record immutable audit logs, idempotency keys, and balanced journal entries so historical records can be reconstructed and verified by auditors.',
    controls: [
      'Append-only audit event streams with actor & timestamp metadata',
      'Idempotent transaction keys preventing duplicate financial postings',
      'Optional cryptographic hash chaining & tamper-detection checks',
    ],
  },
  {
    code: 'STD-03',
    title: 'Multi-Tenant Isolation & Clean Modularity',
    principle: 'Domain boundaries should protect data and simplify long-term evolution.',
    implementation:
      'We structure backends into clear domain modules (identity, core ledger, workflow, reporting) with explicit tenant scoping across queries, caches, and object storage.',
    controls: [
      'Strict tenant-context propagation at service and database layers',
      'Versioned SQL migrations (Flyway / Prisma) for predictable rollouts',
      'Clean separation between core domain rules and delivery channels',
    ],
  },
  {
    code: 'STD-04',
    title: 'Automated Verification & Production Readiness',
    principle: 'Software is only done when workflows and edge cases are verified.',
    implementation:
      'Every system ships with containerized environments, reverse-proxy configurations, health endpoints, and automated verification covering critical business flows.',
    controls: [
      'Docker Compose & production Nginx templates for reproducible hosting',
      'Automated API, unit, and end-to-end role-access verification',
      'Structured telemetry, health checks, and actionable alerting',
    ],
  },
];

export const TECH_STACK_GROUPS = [
  {
    category: 'Backend & APIs',
    items: ['Java 21', 'Spring Boot 3', 'Node.js', 'Express / Fastify', 'Python / FastAPI'],
  },
  {
    category: 'Web & Mobile',
    items: ['React 19', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Flutter', 'React Native'],
  },
  {
    category: 'Data & Messaging',
    items: ['PostgreSQL', 'MySQL 8', 'Redis', 'Apache Kafka', 'Prisma / JPA / Flyway'],
  },
  {
    category: 'Cloud, Ops & AI',
    items: ['Docker', 'Nginx', 'OpenTelemetry', 'Prometheus / Grafana', 'LLM & ML Pipelines'],
  },
];
