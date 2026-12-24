export type ProjectCategory =
  | 'All'
  | 'Full-Stack'
  | 'Cloud & Backend'
  | 'Interactive 3D'
  | 'Systems & UI';

export type GraphicPlateType =
  | 'swiss-grid'
  | 'kinetic-wave'
  | 'monogram-system';

export interface ArchitectureNode {
  layer: 'CLIENT' | 'EDGE' | 'SERVICE' | 'DATA';
  title: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  client: string;
  category: Exclude<ProjectCategory, 'All'>;
  role: string;
  year: string;
  location: string;
  summary: string;
  image?: string;
  imageAlt: string;
  graphicPlate?: GraphicPlateType;
  featuredInRibbon?: boolean;
  techStack: string[];
  deliverables: string[];
  challenge: string;
  direction: string;
  outcome: string;
  howBuilt: string[];
  technicalChallenges: string[];
  engineeringOutcomes: string[];
  architectureNodes: ArchitectureNode[];
  repoUrl: string;
  liveUrl: string;
  metrics: { label: string; value: string }[];
}

export interface ExperienceItem {
  id: string;
  index: string;
  role: string;
  organization: string;
  period: string;
  type: 'EXPERIENCE' | 'EDUCATION';
  location: string;
  badgeCode: string;
  highlights: string[];
  stackFocus: string[];
}

export interface TechToolItem {
  id: string;
  name: string;
  iconKey:
    | 'ts'
    | 'react'
    | 'next'
    | 'node'
    | 'go'
    | 'postgres'
    | 'docker'
    | 'k8s'
    | 'gcp'
    | 'three'
    | 'tailwind'
    | 'graphql'
    | 'redis'
    | 'git';
  category: string;
  note: string;
}

export interface CertificateItem {
  id: string;
  index: string;
  category: 'CERTIFICATION' | 'COMPETITION' | 'RECOGNITION';
  title: string;
  issuer: string;
  year: string;
  credentialId: string;
  summary: string;
  highlight: string;
}

export interface CollaborationRow {
  id: string;
  index: string;
  client: string;
  role: string;
  discipline: Exclude<ProjectCategory, 'All'>;
  year: string;
  location: string;
  linkedProjectId?: string;
  brief: string;
  outcome: string;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  shortTag: string;
  description: string;
  deliverables: string[];
  leftProjectId: string;
  rightProjectId: string;
  metric: string;
}

export const PROFILE = {
  monogram: 'LRP',
  wordmark: 'rhannprtmaa',
  fullName: 'Laode Raihan Pratama',
  role: 'Software Engineer',
  subtitle: 'Full-Stack Architecture · Cloud Systems · Interactive WebGL',
  location: 'Indonesia · Remote Worldwide',
  email: 'hello@rhannprtmaa.dev',
  availability: 'Open for Software Engineering & Product Collaborations',
  portraitImage: '/src/assets/images/em_hero_portrait_1797932642364.jpg',
  portraitAlt:
    'Monochrome studio portrait of software engineer Laode Raihan Pratama against a minimal backdrop',
  bioLead:
    'Laode Raihan Pratama is a Software Engineer focused on resilient full-stack systems, cloud-native APIs, and tactile high-frame-rate web interfaces.',
  bioHighlights: [
    'TypeScript & React',
    'Go & Node.js Microservices',
    'Docker & Cloud Architecture',
    'WebGL / Three.js Motion Systems',
  ],
  bioParagraphs: [
    'Engineering scalable web platforms, low-latency distributed APIs, and precision interactive interfaces built for long-term clarity and reliability.',
    'From containerized cloud pipelines to GPU-accelerated Three.js experiences, every system starts by removing unnecessary complexity until only speed, structure, and clean maintainability remain.',
  ],
  socialLinks: [
    { label: 'GITHUB', href: 'https://github.com' },
    { label: 'LINKEDIN', href: 'https://linkedin.com' },
    { label: 'X / TWITTER', href: 'https://x.com' },
    { label: 'INSTAGRAM', href: 'https://instagram.com' },
  ],
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'exp-01',
    index: '01',
    role: 'FULL-STACK SOFTWARE ENGINEER',
    organization: 'Aether Digital Systems',
    period: '2025 — Present',
    type: 'EXPERIENCE',
    location: 'Remote · Jakarta / Singapore',
    badgeCode: 'ENG-01',
    highlights: [
      'Architected end-to-end TypeScript & React telemetry workspaces serving 40+ enterprise engineering teams with sub-120ms interaction budgets.',
      'Designed containerized Node.js and Go API services deployed on Google Cloud Run with automated CI/CD zero-downtime rollouts.',
      'Built modular design-token and Three.js WebGL visualization layers that cut frontend feature delivery cycles by 38%.',
    ],
    stackFocus: ['TypeScript', 'React', 'Go', 'PostgreSQL', 'Cloud Run'],
  },
  {
    id: 'exp-02',
    index: '02',
    role: 'BACKEND & CLOUD SYSTEMS ENGINEER',
    organization: 'Kinetik Platform Labs',
    period: '2024 — 2025',
    type: 'EXPERIENCE',
    location: 'Indonesia',
    badgeCode: 'CLD-02',
    highlights: [
      'Engineered event-driven webhook ingestion pipelines using Redis streams, PostgreSQL partitioning, and idempotent dead-letter retries.',
      'Containerized multi-service workloads with Docker and Terraform infrastructure templates, maintaining 99.95% monthly service uptime.',
      'Reduced p95 API query latency from 420ms to 78ms through composite indexing and structured observability tracing.',
    ],
    stackFocus: ['Node.js', 'Docker', 'Redis', 'Google Cloud', 'CI/CD'],
  },
  {
    id: 'exp-03',
    index: '03',
    role: 'CLOUD & SOFTWARE ENGINEERING COHORT',
    organization: 'National Cloud & Backend Accelerator',
    period: '2023 — 2024',
    type: 'EXPERIENCE',
    location: 'Indonesia',
    badgeCode: 'ACC-03',
    highlights: [
      'Completed 900+ hours of intensive training across cloud-native backend engineering, DevOps automation, and microservices reliability.',
      'Led backend deployment and API architecture for a capstone full-stack platform with real-time authentication and automated load testing.',
      'Mentored peer developers on Git workflows, clean REST contract design, and containerized local development.',
    ],
    stackFocus: ['Kubernetes', 'Docker', 'REST APIs', 'Cloud Build'],
  },
  {
    id: 'exp-04',
    index: '04',
    role: 'B.SC. IN INFORMATICS ENGINEERING',
    organization: 'Informatics & Computer Systems',
    period: '2021 — 2025',
    type: 'EDUCATION',
    location: 'Indonesia',
    badgeCode: 'EDU-04',
    highlights: [
      'Focused on Software Architecture, Distributed Systems, Data Structures & Algorithms, and Human-Computer Interaction.',
      'Researched horizontal autoscaling behavior of containerized REST services under sustained load using K6 benchmarking.',
      'Active builder across national hackathons, open-source tooling, and interactive web engineering showcases.',
    ],
    stackFocus: ['Algorithms', 'Distributed Systems', 'Software Design', 'K6'],
  },
];

export const TECH_TOOLS: TechToolItem[] = [
  {
    id: 'ts',
    name: 'TypeScript',
    iconKey: 'ts',
    category: 'Language',
    note: 'Strict end-to-end type safety across React clients, API contracts, and shared domain schemas.',
  },
  {
    id: 'react',
    name: 'React 19',
    iconKey: 'react',
    category: 'Frontend',
    note: 'Modular component architecture, concurrent UI rendering, and accessible custom hook primitives.',
  },
  {
    id: 'next',
    name: 'Next.js',
    iconKey: 'next',
    category: 'Full-Stack',
    note: 'App Router server rendering, edge middleware, and SEO-calibrated full-stack web applications.',
  },
  {
    id: 'node',
    name: 'Node.js',
    iconKey: 'node',
    category: 'Backend',
    note: 'High-throughput Express/Fastify APIs, streaming pipelines, and asynchronous worker orchestration.',
  },
  {
    id: 'go',
    name: 'Golang',
    iconKey: 'go',
    category: 'Systems',
    note: 'Low-latency concurrent microservices, CLI tooling, and memory-efficient network daemons.',
  },
  {
    id: 'postgres',
    name: 'PostgreSQL',
    iconKey: 'postgres',
    category: 'Database',
    note: 'Relational schema modeling, query plan optimization, indexing, and transactional integrity.',
  },
  {
    id: 'docker',
    name: 'Docker',
    iconKey: 'docker',
    category: 'DevOps',
    note: 'Multi-stage reproducible container builds and deterministic local-to-production parity.',
  },
  {
    id: 'gcp',
    name: 'Google Cloud',
    iconKey: 'gcp',
    category: 'Cloud',
    note: 'Cloud Run serverless containers, Cloud SQL, Pub/Sub event pipelines, and IAM hardening.',
  },
  {
    id: 'k8s',
    name: 'Kubernetes',
    iconKey: 'k8s',
    category: 'Orchestration',
    note: 'Horizontal pod autoscaling, rolling deployments, and resilient workload scheduling.',
  },
  {
    id: 'three',
    name: 'Three.js',
    iconKey: 'three',
    category: '3D WebGL',
    note: 'GPU-accelerated spatial viewports, procedural canvas textures, and custom raycasting physics.',
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    iconKey: 'tailwind',
    category: 'Design System',
    note: 'Semantic dual-theme token architecture and high-precision responsive layout systems.',
  },
  {
    id: 'redis',
    name: 'Redis',
    iconKey: 'redis',
    category: 'Caching',
    note: 'Sub-millisecond response caching, distributed rate limiting, and pub/sub job queues.',
  },
  {
    id: 'graphql',
    name: 'GraphQL',
    iconKey: 'graphql',
    category: 'API Layer',
    note: 'Typed schema federation and predictable data fetching for complex multi-view dashboards.',
  },
  {
    id: 'git',
    name: 'Git & CI/CD',
    iconKey: 'git',
    category: 'Workflow',
    note: 'Automated test gates, trunk-based release flows, and zero-downtime deployment pipelines.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'aether-spatial',
    index: '01',
    title: 'Aether Spatial OS',
    client: 'Aether Systems',
    category: 'Interactive 3D',
    role: 'Lead Frontend & WebGL Engineer',
    year: '2026',
    location: 'Remote',
    summary:
      'Browser-native 3D spatial simulation workspace and real-time telemetry console built for high-density structural modeling teams.',
    image: '/src/assets/images/project_aether_interface_1797932644378.jpg',
    imageAlt:
      'Monochrome architectural wireframe spatial workspace interface suspended in a studio environment',
    featuredInRibbon: true,
    techStack: ['TypeScript', 'React', 'Three.js', 'WebSockets', 'Tailwind CSS'],
    deliverables: [
      'WebGL Viewport Engine',
      'Realtime Telemetry Stream',
      'Dual-Theme Design Tokens',
      'Keyboard Command Palette',
    ],
    challenge:
      'Maintain locked 60 FPS interaction on complex 3D CAD wireframes while streaming live structural solver deltas into browser memory.',
    direction:
      'Engineered zero-allocation render loops, instanced geometry batching, and a crisp hairline HUD free of visual noise.',
    outcome:
      'Adopted by 42 engineering teams in production, cutting model inspection latency by 62% and onboarding time by 41%.',
    howBuilt: [
      'Isolated the Three.js WebGL context inside a ref-managed viewport engine synced via throttled telemetry queues.',
      'Pre-allocated vector and matrix scratchpads outside the animation loop to eliminate garbage collection stutters.',
      'Built a strict semantic token layer enabling instant Dark Graphite and Light Studio switching without layout reflow.',
    ],
    technicalChallenges: [
      'Preventing pointer raycasting overhead across thousands of mesh segments on mid-tier laptops and mobile GPUs.',
      'Synchronizing real-time WebSocket solver snapshots with optimistic user camera manipulations without jitter.',
    ],
    engineeringOutcomes: [
      'Sustained 60 FPS frame pacing with <4ms input-to-render latency across desktop and mobile viewports.',
      'Zero memory leaks verified across 8-hour continuous studio modeling sessions via full resource disposal.',
    ],
    architectureNodes: [
      { layer: 'CLIENT', title: 'React HUD + Three.js Engine', detail: 'Instanced WebGL & Spring UI' },
      { layer: 'EDGE', title: 'WebSocket Delta Gateway', detail: 'Binary Frame Compression' },
      { layer: 'SERVICE', title: 'Go Simulation Worker', detail: 'Concurrent Solver Pipeline' },
      { layer: 'DATA', title: 'PostgreSQL + Object Store', detail: 'Versioned Scene Snapshots' },
    ],
    repoUrl: 'https://github.com',
    liveUrl: '#featured',
    metrics: [
      { label: 'Frame Latency', value: '<4ms' },
      { label: 'Engineering Teams', value: '42 Orgs' },
      { label: 'Onboarding Delta', value: '-41%' },
    ],
  },
  {
    id: 'kuro-pavilion',
    index: '02',
    title: 'Kuro Spatial Archive',
    client: 'Kuro Architecture Studio',
    category: 'Full-Stack',
    role: 'Full-Stack Engineer & UI Architect',
    year: '2026',
    location: 'Kyoto · Remote',
    summary:
      'High-speed architectural monograph platform and searchable media index delivering instant plate navigation across 140+ structures.',
    image: '/src/assets/images/project_kuro_architecture_1797932644349.jpg',
    imageAlt:
      'Brutalist concrete pavilion photographed in moody monochrome twilight',
    featuredInRibbon: true,
    techStack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Cloud Run', 'Docker'],
    deliverables: [
      'Full-Stack Web Platform',
      'Faceted Archive Search API',
      'Edge Image Pipeline',
      'Editorial CMS Schema',
    ],
    challenge:
      'Serve high-resolution architectural contact sheets globally with near-instant filter response and sub-second First Contentful Paint.',
    direction:
      'Combined static edge pre-rendering with a typed PostgreSQL full-text search index and responsive image transcoding.',
    outcome:
      'Achieved 99 Lighthouse Performance score and lifted direct client inquiries by 220% within 60 days of deployment.',
    howBuilt: [
      'Implemented cursor-based pagination and PostgreSQL GIN full-text indexing for millisecond multi-facet archive filtering.',
      'Containerized the Next.js server with multi-stage Docker builds deployed to autoscaling Cloud Run instances.',
      'Built keyboard-accessible lightbox transitions using strictly compositor-only CSS transforms.',
    ],
    technicalChallenges: [
      'Eliminating layout shift (CLS 0.00) across mixed portrait and landscape high-resolution photography plates.',
      'Keeping cold-start API responses below 90ms during traffic spikes after international press features.',
    ],
    engineeringOutcomes: [
      '0.00 Cumulative Layout Shift and 99/100 Core Web Vitals across mobile and desktop audits.',
      '3.2x increase in qualified architectural inquiries backed by reliable uptime.',
    ],
    architectureNodes: [
      { layer: 'CLIENT', title: 'Next.js App Router', detail: 'SSR + Prefetched Plates' },
      { layer: 'EDGE', title: 'Global CDN Cache', detail: 'AVIF/WebP Optimization' },
      { layer: 'SERVICE', title: 'Cloud Run Search API', detail: 'Faceted Query Engine' },
      { layer: 'DATA', title: 'PostgreSQL GIN Index', detail: '140+ Structured Monographs' },
    ],
    repoUrl: 'https://github.com',
    liveUrl: '#featured',
    metrics: [
      { label: 'Lighthouse Score', value: '99 / 100' },
      { label: 'Inquiry Lift', value: '+220%' },
      { label: 'Indexed Plates', value: '140 Works' },
    ],
  },
  {
    id: 'sola-acoustics',
    index: '03',
    title: 'Sola Commerce Engine',
    client: 'Sola Audio Labs',
    category: 'Cloud & Backend',
    role: 'Backend & Checkout Systems Engineer',
    year: '2026',
    location: 'Copenhagen · Remote',
    summary:
      'Serialized limited-edition hardware storefront engineered with atomic inventory locking and zero-oversell checkout concurrency.',
    image: '/src/assets/images/project_sola_audio_1797932644221.jpg',
    imageAlt:
      'Matte black anodized turntable and minimalist acoustic speaker on dark basalt plinth',
    featuredInRibbon: true,
    techStack: ['Go', 'PostgreSQL', 'Redis', 'React', 'Docker'],
    deliverables: [
      'Atomic Inventory Service',
      'Idempotent Checkout API',
      'Realtime Drop Queue',
      'Collector Order Portal',
    ],
    challenge:
      'Handle high-concurrency collector drop traffic for 250 serialized units without race conditions, duplicate charges, or stock oversells.',
    direction:
      'Paired Redis distributed reservation locks with PostgreSQL serializable transactions and idempotency keys on every payment webhook.',
    outcome:
      'Zero inventory discrepancies across the 11-day sell-out of all 250 units under 12x peak traffic bursts.',
    howBuilt: [
      'Built a Go reservation microservice issuing time-bounded hold tokens backed by Redis atomic Lua scripts.',
      'Enforced idempotent webhook processing with structured audit logs and automated dead-letter replay.',
      'Delivered a minimalist React collector portal tracking live serial-number allocation and shipping milestones.',
    ],
    technicalChallenges: [
      'Preventing stale cart holds from blocking legitimate buyers while gracefully handling slow payment callbacks.',
      'Maintaining sub-60ms API p95 response times during sudden drop-minute traffic spikes.',
    ],
    engineeringOutcomes: [
      '100% atomic accuracy across 250 numbered units with zero double-allocations.',
      'Peak p95 checkout reservation latency held steady at 44ms under load testing.',
    ],
    architectureNodes: [
      { layer: 'CLIENT', title: 'React Drop Storefront', detail: 'Live Hold Countdown UI' },
      { layer: 'EDGE', title: 'Rate Limiter & WAF', detail: 'Token-Bucket Guard' },
      { layer: 'SERVICE', title: 'Go Checkout Engine', detail: 'Idempotent Reservation API' },
      { layer: 'DATA', title: 'Redis + PostgreSQL', detail: 'Atomic Locks & Ledger' },
    ],
    repoUrl: 'https://github.com',
    liveUrl: '#featured',
    metrics: [
      { label: 'Checkout p95', value: '44ms' },
      { label: 'Oversell Errors', value: '0' },
      { label: 'Launch Sell-Out', value: '11 Days' },
    ],
  },
  {
    id: 'struktur-monograph',
    index: '04',
    title: 'Struktur Reader Platform',
    client: 'Kunsthalle Press',
    category: 'Systems & UI',
    role: 'Frontend Systems Engineer',
    year: '2025',
    location: 'Basel · Remote',
    summary:
      'Offline-capable digital reading engine and citation graph indexing 18 architectural monograph chapters with instant full-text search.',
    image: '/src/assets/images/project_monolith_editorial_1797932645019.jpg',
    imageAlt:
      'Open hardcover Swiss minimalist monograph book resting on dark slate with geometric shadows',
    featuredInRibbon: true,
    techStack: ['TypeScript', 'React', 'IndexedDB', 'Tailwind CSS', 'Vite'],
    deliverables: [
      'Offline Reader Engine',
      'Footnote Cross-Reference Graph',
      'Typography Calibration System',
      'Keyboard Navigation Layer',
    ],
    challenge:
      'Deliver print-caliber reading ergonomics, cross-chapter footnote previews, and instant search across 280 pages directly in the browser.',
    direction:
      'Built a client-side inverted search index paired with optical reading themes and strict typographic measure controls.',
    outcome:
      'Used alongside 6,400 distributed print volumes with an average continuous reading session exceeding 9 minutes.',
    howBuilt: [
      'Compiled chapter ASTs at build time into lightweight JSON chunks for instant zero-spinner chapter switching.',
      'Implemented local annotation persistence and dual dark/paper reading polarity synchronized with OS preference.',
      'Engineered keyboard shortcuts for footnote inspection, chapter jumping, and live text search.',
    ],
    technicalChallenges: [
      'Balancing instant search responsiveness across 90,000+ words without bloating the initial JavaScript bundle.',
      'Preserving exact scroll anchor positions when toggling typography scale or switching Dark/Light reading modes.',
    ],
    engineeringOutcomes: [
      'Sub-15ms client-side full-text search across the entire 18-chapter monograph.',
      'Initial JS payload kept under 68KB gzipped via strict route-level code splitting.',
    ],
    architectureNodes: [
      { layer: 'CLIENT', title: 'React Reading Engine', detail: 'Virtual Scroll & Hotkeys' },
      { layer: 'EDGE', title: 'Static Chunk CDN', detail: 'Pre-built Chapter ASTs' },
      { layer: 'SERVICE', title: 'Web Worker Search', detail: 'Off-Thread Token Index' },
      { layer: 'DATA', title: 'IndexedDB Cache', detail: 'Offline Bookmarks & Notes' },
    ],
    repoUrl: 'https://github.com',
    liveUrl: '#featured',
    metrics: [
      { label: 'Search Latency', value: '<15ms' },
      { label: 'Bundle Size', value: '68KB' },
      { label: 'Chapters Indexed', value: '18 Vols' },
    ],
  },
  {
    id: 'velour-atelier',
    index: '05',
    title: 'Velour Buyer Portal',
    client: 'Maison Velour',
    category: 'Full-Stack',
    role: 'Full-Stack Product Engineer',
    year: '2025',
    location: 'Paris · Remote',
    summary:
      'Private wholesale showroom platform combining high-contrast editorial lookbooks with real-time seasonal order sheet synchronization.',
    image: '/src/assets/images/project_velour_fashion_1797932643009.jpg',
    imageAlt:
      'Monochrome editorial fashion lookbook featuring a sculptural black wool coat against concrete',
    featuredInRibbon: true,
    techStack: ['React', 'Node.js', 'PostgreSQL', 'GraphQL', 'Docker'],
    deliverables: [
      'Authenticated Buyer Portal',
      'GraphQL Catalog API',
      'Live Order Sheet Sync',
      'PDF Line-Sheet Generator',
    ],
    challenge:
      'Replace fragmented email spreadsheets during Fashion Week with a fast, role-secured showroom platform for international buyers.',
    direction:
      'Built a unified GraphQL API with optimistic cart updates and automated server-side line-sheet export.',
    outcome:
      'Increased wholesale showroom bookings by 68% and cut buyer order reconciliation time from days to minutes.',
    howBuilt: [
      'Structured role-based JWT sessions with per-boutique pricing tiers and isolated wholesale catalogs.',
      'Implemented optimistic React state mutations backed by PostgreSQL transactional order commits.',
      'Automated PDF line-sheet generation on demand for offline showroom review.',
    ],
    technicalChallenges: [
      'Handling concurrent multi-buyer edits to shared seasonal allocation quotas during peak showroom hours.',
      'Maintaining crisp monochrome image fidelity while supporting rapid mobile browsing on trade-show Wi-Fi.',
    ],
    engineeringOutcomes: [
      '+68% wholesale appointment conversion and 19% bounce rate across 29 global stockists.',
      'Zero order sync conflicts across the entire AW25 buying window.',
    ],
    architectureNodes: [
      { layer: 'CLIENT', title: 'Showroom Lookbook App', detail: 'Optimistic Order State' },
      { layer: 'EDGE', title: 'Auth & Rate Proxy', detail: 'Scoped Buyer Sessions' },
      { layer: 'SERVICE', title: 'Node.js GraphQL Core', detail: 'Catalog & PDF Worker' },
      { layer: 'DATA', title: 'PostgreSQL Cluster', detail: 'Tiered Pricing & Orders' },
    ],
    repoUrl: 'https://github.com',
    liveUrl: '#featured',
    metrics: [
      { label: 'Buyer Bookings', value: '+68%' },
      { label: 'Bounce Rate', value: '19%' },
      { label: 'Global Stockists', value: '29 Shops' },
    ],
  },
  {
    id: 'forma-ledger',
    index: '06',
    title: 'Forma Analytics Ledger',
    client: 'Forma Capital Partners',
    category: 'Cloud & Backend',
    role: 'Systems & Backend Engineer',
    year: '2025',
    location: 'London · Remote',
    summary:
      'Automated financial reporting ledger and audit-trailed investor dashboard built for institutional clarity and strict data verification.',
    graphicPlate: 'monogram-system',
    imageAlt: 'Minimalist architectural monogram grid composition for Forma Analytics Ledger',
    techStack: ['TypeScript', 'Node.js', 'PostgreSQL', 'Google Cloud', 'Tailwind CSS'],
    deliverables: [
      'Immutable Audit Ledger',
      'Quarterly Metrics Pipeline',
      'Role-Based LP Dashboard',
      'Automated CSV/PDF Export',
    ],
    challenge:
      'Consolidate disparate quarterly spreadsheets into a single verifiable reporting portal with strict auditability and fast tabular views.',
    direction:
      'Engineered an append-only SQL ledger with strict schema validation and calm tabular-numeral reporting surfaces.',
    outcome:
      'Reached 98% partner read-through rate and cut quarterly preparation cycle time by 50%.',
    howBuilt: [
      'Modeled append-only financial snapshot tables with cryptographic checksum verification per quarter.',
      'Validated every ingestion batch through strict runtime schemas before committing to production views.',
      'Crafted accessible high-density financial tables with tabular numeral alignment across both Light and Dark themes.',
    ],
    technicalChallenges: [
      'Guaranteeing deterministic rounding and currency conversion across multi-region fund entities.',
      'Enforcing row-level tenant isolation so limited partners only access authorized fund allocations.',
    ],
    engineeringOutcomes: [
      '50% reduction in quarterly reporting turnaround across 130 institutional partners.',
      '100% pass rate on external data-integrity reconciliation audits.',
    ],
    architectureNodes: [
      { layer: 'CLIENT', title: 'LP Reporting Console', detail: 'Tabular Financial Views' },
      { layer: 'EDGE', title: 'Zero-Trust Auth Gate', detail: 'Row-Level Access Policy' },
      { layer: 'SERVICE', title: 'Ingestion & Export API', detail: 'Schema-Validated ETL' },
      { layer: 'DATA', title: 'PostgreSQL Ledger', detail: 'Immutable Audit Trail' },
    ],
    repoUrl: 'https://github.com',
    liveUrl: '#featured',
    metrics: [
      { label: 'Prep Cycle Time', value: '-50%' },
      { label: 'LP Read-Through', value: '98%' },
      { label: 'Active Partners', value: '130 LPs' },
    ],
  },
  {
    id: 'kinetik-sound',
    index: '07',
    title: 'Kinetik Live Scheduler',
    client: 'Sound Biennial Platform',
    category: 'Interactive 3D',
    role: 'Creative Technologist & Engineer',
    year: '2024',
    location: 'Zurich · Remote',
    summary:
      'Real-time mobile-first festival timetable and Web Audio generative waveform engine serving 14,200 attendees across 9 venues.',
    graphicPlate: 'kinetic-wave',
    imageAlt: 'Monochrome acoustic harmonic wave visual plate',
    techStack: ['React', 'TypeScript', 'Web Audio API', 'PWA', 'Redis'],
    deliverables: [
      'Offline-First Timetable PWA',
      'Generative Acoustic Engine',
      'Live Venue Capacity Sync',
      'Push Schedule Alerts',
    ],
    challenge:
      'Keep live stage schedules reliable inside thick-walled concrete venues with intermittent mobile cellular connectivity.',
    direction:
      'Engineered an offline-first cache strategy paired with lightweight Server-Sent Events for real-time stage updates.',
    outcome:
      'Guided 14,200 attendees across four days with 94% mobile timetable adoption and zero downtime.',
    howBuilt: [
      'Cached the full multi-venue schedule in local storage with differential ETag polling when signal returns.',
      'Synthesized procedural harmonic waveforms via Web Audio API oscillators with zero external audio assets.',
      'Optimized mobile thumb reach with single-handed day/venue switching.',
    ],
    technicalChallenges: [
      'Handling graceful reconnect storms when thousands of attendees exit underground venues simultaneously.',
      'Preserving battery efficiency during continuous live-schedule browsing.',
    ],
    engineeringOutcomes: [
      '94% attendee adoption across 9 connected venues with 99.99% availability.',
      'Sub-100ms offline cold start on mid-range smartphones.',
    ],
    architectureNodes: [
      { layer: 'CLIENT', title: 'Offline-First React PWA', detail: 'Web Audio + Local Cache' },
      { layer: 'EDGE', title: 'SSE Broadcast Edge', detail: 'Delta Schedule Stream' },
      { layer: 'SERVICE', title: 'Stage Sync Service', detail: 'Backoff & ETag Engine' },
      { layer: 'DATA', title: 'Redis Pub/Sub', detail: '9-Venue Live State' },
    ],
    repoUrl: 'https://github.com',
    liveUrl: '#featured',
    metrics: [
      { label: 'Active Attendees', value: '14,200' },
      { label: 'Mobile Adoption', value: '94%' },
      { label: 'Venues Synced', value: '9 Stages' },
    ],
  },
  {
    id: 'nord-foundry',
    index: '08',
    title: 'Nord Variable Type Lab',
    client: 'Nord Type Foundry',
    category: 'Systems & UI',
    role: 'Frontend & Interactive Tooling Engineer',
    year: '2024',
    location: 'Stockholm · Remote',
    summary:
      'Real-time variable OpenType font axis tester and self-serve studio licensing calculator built for high-precision typographers.',
    graphicPlate: 'swiss-grid',
    imageAlt: 'Swiss typographic modular specimen plate for Nord Variable Type Lab',
    techStack: ['TypeScript', 'React', 'CSS Font API', 'Node.js', 'Tailwind CSS'],
    deliverables: [
      'Variable Axis Sandbox',
      'OpenType Feature Inspector',
      'Dynamic Seat Pricing Engine',
      'Automated License Bundler',
    ],
    challenge:
      'Allow art directors to scrub weight, optical size, and tracking axes simultaneously at 60 FPS with live specimen export.',
    direction:
      'Wired direct CSS custom property interpolation and server-signed license archive generation with zero external bloat.',
    outcome:
      'Exceeded first-quarter commercial licensing projections by 145% with 18.4k trial downloads.',
    howBuilt: [
      'Mapped variable font axes directly to CSS custom properties for zero-re-render 60 FPS slider responsiveness.',
      'Built an automated Node.js zip bundler generating scoped trial and commercial font packages on checkout.',
      'Added tabular kerning inspection grids and instant Dark/Light contrast polarity verification.',
    ],
    technicalChallenges: [
      'Preventing font FOUT flicker while dynamically loading 16 variable weight subsets on demand.',
      'Synchronizing dynamic team-seat licensing tiers cleanly between client preview and server billing.',
    ],
    engineeringOutcomes: [
      '+145% Q1 commercial license revenue and 18,400+ automated trial downloads.',
      'Zero broken package deliveries across automated checkout pipeline.',
    ],
    architectureNodes: [
      { layer: 'CLIENT', title: 'Variable Font Sandbox', detail: '60 FPS Axis Scrubbing' },
      { layer: 'EDGE', title: 'Subset Font CDN', detail: 'WOFF2 Preload Headers' },
      { layer: 'SERVICE', title: 'License Bundler API', detail: 'Signed Package Builder' },
      { layer: 'DATA', title: 'PostgreSQL Orders', detail: 'Seat Tier Entitlements' },
    ],
    repoUrl: 'https://github.com',
    liveUrl: '#featured',
    metrics: [
      { label: 'Q1 License Lift', value: '+145%' },
      { label: 'Trial Downloads', value: '18.4k' },
      { label: 'Font Styles', value: '16 Axes' },
    ],
  },
  {
    id: 'monolith-index',
    index: '09',
    title: 'Monolith Search Index',
    client: 'Monolith Foundation',
    category: 'Cloud & Backend',
    role: 'Search & Platform Engineer',
    year: '2024',
    location: 'Berlin · Remote',
    summary:
      'Open-access scholarly search engine indexing 12,400+ technical essays, citations, and media plates for 62,000 monthly researchers.',
    image: '/src/assets/images/project_kuro_architecture_1797932644349.jpg',
    imageAlt: 'Monochrome architectural monograph plate from Monolith Search Index',
    techStack: ['Go', 'PostgreSQL', 'React', 'Kubernetes', 'Docker'],
    deliverables: [
      'Ranked Full-Text Search API',
      'Citation Export Engine',
      'Keyboard-First Reader UI',
      'Autoscaling K8s Cluster',
    ],
    challenge:
      'Make 12,400+ archival works instantly searchable with citation formatting and zero visual clutter for academic researchers.',
    direction:
      'Combined weighted PostgreSQL full-text ranking in Go with a distraction-free keyboard-driven web client.',
    outcome:
      'Serving 62,000 monthly readers globally at 7.4 average pages per session.',
    howBuilt: [
      'Built a stateless Go query gateway caching frequent taxonomy facets in Redis for sub-35ms responses.',
      'Configured Kubernetes Horizontal Pod Autoscaling validated with K6 load-testing profiles.',
      'Delivered one-click BibTeX/APA citation copying across every indexed monograph.',
    ],
    technicalChallenges: [
      'Maintaining relevant multi-language search ranking across historical diacritics and technical terminology.',
      'Keeping infrastructure costs predictable while supporting sudden academic semester traffic surges.',
    ],
    engineeringOutcomes: [
      '62,000 monthly active researchers served with 99.97% availability.',
      '32ms median query latency across 12,400+ indexed publications.',
    ],
    architectureNodes: [
      { layer: 'CLIENT', title: 'Keyboard Research UI', detail: 'Instant Facet Filters' },
      { layer: 'EDGE', title: 'Ingress Load Balancer', detail: 'TLS & Response Cache' },
      { layer: 'SERVICE', title: 'Go Search Microservice', detail: 'K8s Autoscaled Pods' },
      { layer: 'DATA', title: 'PostgreSQL + Redis', detail: '12.4k Indexed Works' },
    ],
    repoUrl: 'https://github.com',
    liveUrl: '#featured',
    metrics: [
      { label: 'Monthly Readers', value: '62,000' },
      { label: 'Median Search', value: '32ms' },
      { label: 'Indexed Works', value: '12,400' },
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'fullstack-engineering',
    index: '01',
    title: 'FULL-STACK ENGINEERING',
    shortTag: 'TypeScript · React · Next.js',
    description:
      'Building production-grade web applications from database schema to polished React interfaces—engineered for speed, type safety, and clarity.',
    deliverables: ['Web Applications', 'API Architecture', 'Auth & RBAC', 'Performance Audits'],
    leftProjectId: 'kuro-pavilion',
    rightProjectId: 'velour-atelier',
    metric: '99 Lighthouse Core',
  },
  {
    id: 'system-architecture',
    index: '02',
    title: 'SYSTEM ARCHITECTURE',
    shortTag: 'Distributed APIs & Data',
    description:
      'Designing resilient backend pipelines, atomic transaction workflows, and clean relational schemas that stay predictable under heavy load.',
    deliverables: ['Microservices (Go/Node)', 'PostgreSQL Modeling', 'Redis Caching', 'Load Testing'],
    leftProjectId: 'sola-acoustics',
    rightProjectId: 'forma-ledger',
    metric: 'Sub-50ms p95 APIs',
  },
  {
    id: 'interactive-3d-web',
    index: '03',
    title: 'INTERACTIVE 3D WEB',
    shortTag: 'Three.js · WebGL · Motion',
    description:
      'Crafting GPU-accelerated 3D product showcases, tactile game-inspired HUD interactions, and silky 60 FPS motion choreography.',
    deliverables: ['Three.js Viewports', 'Procedural Shaders', 'Tactile HUD UI', 'Mobile Touch Physics'],
    leftProjectId: 'aether-spatial',
    rightProjectId: 'kinetik-sound',
    metric: '60 FPS GPU-Locked',
  },
  {
    id: 'cloud-devops',
    index: '04',
    title: 'CLOUD & DEVOPS',
    shortTag: 'Docker · Cloud Run · K8s',
    description:
      'Automating containerized deployments, CI/CD release gates, and observability dashboards so teams ship safely with zero downtime.',
    deliverables: ['Docker Containers', 'Google Cloud Run', 'Kubernetes Scaling', 'CI/CD Pipelines'],
    leftProjectId: 'monolith-index',
    rightProjectId: 'sola-acoustics',
    metric: '99.95% Uptime SLA',
  },
  {
    id: 'ui-ux-engineering',
    index: '05',
    title: 'UI/UX ENGINEERING',
    shortTag: 'Design Systems & Tokens',
    description:
      'Translating complex workflows into minimalist dual-theme design systems, accessible component libraries, and razor-sharp responsive layouts.',
    deliverables: ['Dual-Theme Tokens', 'Component Libraries', 'WCAG Accessibility', 'Micro-Interactions'],
    leftProjectId: 'nord-foundry',
    rightProjectId: 'struktur-monograph',
    metric: '-41% User Friction',
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'cert-01',
    index: '01',
    category: 'CERTIFICATION',
    title: 'Cloud Architecture & Container Engineering',
    issuer: 'Google Cloud Skills Program',
    year: '2026',
    credentialId: 'GCP-ARCH-2026-01',
    summary:
      'Verified technical mastery across containerized microservices on Cloud Run, Cloud SQL, IAM least-privilege policies, and automated Cloud Build pipelines.',
    highlight: 'Cloud Run · Docker · IAM · CI/CD',
  },
  {
    id: 'cert-02',
    index: '02',
    category: 'COMPETITION',
    title: 'National Full-Stack Systems Hackathon Finalist',
    issuer: 'Indonesia Engineering Summit',
    year: '2026',
    credentialId: 'IES-FIN-2026-08',
    summary:
      'Built and shipped a real-time distributed monitoring workspace in 48 hours, recognized for clean system architecture and responsive low-latency UX.',
    highlight: 'Top Finalist · Distributed Web App',
  },
  {
    id: 'cert-03',
    index: '03',
    category: 'CERTIFICATION',
    title: 'Backend & Distributed API Engineering',
    issuer: 'Cloud Computing Accelerator',
    year: '2025',
    credentialId: 'CCA-BE-2025-44',
    summary:
      'Graduated with distinction after completing 900+ hours of production backend labs covering REST/GraphQL APIs, caching strategies, and Kubernetes scaling.',
    highlight: '900+ Hours · Distinction Graduate',
  },
  {
    id: 'cert-04',
    index: '04',
    category: 'RECOGNITION',
    title: 'Top 50 Young Software Engineers Leaderboard',
    issuer: 'National Developers League',
    year: '2025',
    credentialId: 'NDL-TOP50-2025',
    summary:
      'Ranked among the top national engineering builders across algorithmic problem-solving, full-stack sprints, and production reliability benchmarks.',
    highlight: 'Top 50 National Rank · Algorithms',
  },
  {
    id: 'cert-05',
    index: '05',
    category: 'CERTIFICATION',
    title: 'Interactive WebGL & Creative Frontend Systems',
    issuer: 'Modern Web Engineering Guild',
    year: '2025',
    credentialId: 'MWEG-3D-2025-19',
    summary:
      'Focused specialization in Three.js rendering pipelines, memory-safe WebGL lifecycles, spring kinematics, and accessible dual-theme design systems.',
    highlight: 'Three.js · React · Motion Systems',
  },
  {
    id: 'cert-06',
    index: '06',
    category: 'CERTIFICATION',
    title: 'PostgreSQL Performance & Data Modeling',
    issuer: 'Open Systems Academy',
    year: '2024',
    credentialId: 'OSA-PG-2024-72',
    summary:
      'Deep practical certification covering relational normalization, composite B-tree/GIN indexing, transaction isolation levels, and query plan tuning.',
    highlight: 'Indexing · Transactions · SQL Tuning',
  },
];

export const COLLABORATION_INDEX: CollaborationRow[] = [
  {
    id: 'col-01',
    index: '01',
    client: 'AETHER SYSTEMS',
    role: 'Lead Frontend & WebGL Engineer',
    discipline: 'Interactive 3D',
    year: '2026',
    location: 'Remote',
    linkedProjectId: 'aether-spatial',
    brief: 'Browser-native 3D spatial workspace and low-latency telemetry HUD.',
    outcome: 'Adopted by 42 teams with <4ms input-to-render frame latency.',
  },
  {
    id: 'col-02',
    index: '02',
    client: 'KURO ARCHITECTURE',
    role: 'Full-Stack Engineer & UI Architect',
    discipline: 'Full-Stack',
    year: '2026',
    location: 'Kyoto · Remote',
    linkedProjectId: 'kuro-pavilion',
    brief: 'High-speed architectural archive with PostgreSQL full-text search and edge CDN.',
    outcome: '99 Lighthouse performance and +220% direct inquiries.',
  },
  {
    id: 'col-03',
    index: '03',
    client: 'SOLA AUDIO LABS',
    role: 'Backend & Checkout Systems Engineer',
    discipline: 'Cloud & Backend',
    year: '2026',
    location: 'Copenhagen · Remote',
    linkedProjectId: 'sola-acoustics',
    brief: 'Atomic Go + Redis inventory reservation engine for collector hardware drops.',
    outcome: 'Zero oversell errors across 250 serialized units at 44ms p95.',
  },
  {
    id: 'col-04',
    index: '04',
    client: 'KUNSTHALLE PRESS',
    role: 'Frontend Systems Engineer',
    discipline: 'Systems & UI',
    year: '2025',
    location: 'Basel · Remote',
    linkedProjectId: 'struktur-monograph',
    brief: 'Offline-capable digital reading platform with Web Worker search index.',
    outcome: 'Sub-15ms search across 18 chapters in a 68KB gzipped bundle.',
  },
  {
    id: 'col-05',
    index: '05',
    client: 'MAISON VELOUR',
    role: 'Full-Stack Product Engineer',
    discipline: 'Full-Stack',
    year: '2025',
    location: 'Paris · Remote',
    linkedProjectId: 'velour-atelier',
    brief: 'Role-secured wholesale GraphQL portal with real-time order synchronization.',
    outcome: '+68% showroom bookings across 29 international stockists.',
  },
  {
    id: 'col-06',
    index: '06',
    client: 'FORMA CAPITAL PARTNERS',
    role: 'Systems & Backend Engineer',
    discipline: 'Cloud & Backend',
    year: '2025',
    location: 'London · Remote',
    linkedProjectId: 'forma-ledger',
    brief: 'Immutable PostgreSQL reporting ledger and partner analytics console.',
    outcome: '98% LP read-through rate and 50% faster quarterly reporting.',
  },
  {
    id: 'col-07',
    index: '07',
    client: 'SOUND BIENNIAL PLATFORM',
    role: 'Creative Technologist & Engineer',
    discipline: 'Interactive 3D',
    year: '2024',
    location: 'Zurich · Remote',
    linkedProjectId: 'kinetik-sound',
    brief: 'Offline-first mobile timetable PWA with procedural Web Audio visuals.',
    outcome: '14,200 active attendees guided with 94% mobile adoption.',
  },
  {
    id: 'col-08',
    index: '08',
    client: 'NORD TYPE FOUNDRY',
    role: 'Frontend Tooling Engineer',
    discipline: 'Systems & UI',
    year: '2024',
    location: 'Stockholm · Remote',
    linkedProjectId: 'nord-foundry',
    brief: '60 FPS variable font axis tester and automated licensing bundler.',
    outcome: '+145% Q1 commercial licensing revenue and 18.4k trial downloads.',
  },
];
