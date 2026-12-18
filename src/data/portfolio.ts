export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  year: string;
  technologies: string[];
  previewImage: string;
  previewAlt: string;
  summary: string;
  architecture: string;
  highlights: string[];
  repoUrl: string;
  liveLabel: string;
}

export interface SkillGroup {
  index: string;
  title: string;
  items: string[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  location: string;
  description: string;
  stack: string[];
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  location: string;
  focus: string;
}

export const PROFILE = {
  brand: 'UMER',
  fullName: 'MUHAMMAD UMER',
  displayName: 'Muhammad Umer',
  role: 'Full-Stack Developer | AI Enthusiast',
  statement:
    'Building digital experiences through code, creativity and artificial intelligence.',
  email: 'm.umer4058umer@gmail.com',
  location: 'Pakistan · Remote Worldwide',
  availability: 'Available for select roles & AI engineering',
  socials: [
    {
      label: 'GitHub',
      href: 'https://github.com/UMER11847',
      handle: '@UMER11847',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/muhammad-umer-mern',
      handle: 'in/muhammad-umer-mern',
    },
    {
      label: 'Email',
      href: 'mailto:m.umer4058umer@gmail.com',
      handle: 'm.umer4058umer@gmail.com',
    },
  ],
};

export const NAV_SECTIONS = [
  {id: 'home', label: 'Home'},
  {id: 'work', label: 'Work'},
  {id: 'about', label: 'About'},
  {id: 'experience', label: 'Experience'},
  {id: 'contact', label: 'Contact'},
] as const;

export type NavSectionId = (typeof NAV_SECTIONS)[number]['id'];

const assetUrl = (path: string) =>
  `${import.meta.env?.BASE_URL ?? '/'}${path.replace(/^\//, '')}`;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'github-code-review',
    number: '01',
    title: 'AI-Powered GitHub Code Review Assistant',
    category: 'Developer Tooling / LLM',
    year: '2025',
    technologies: ['TypeScript', 'Next.js', 'GitHub Apps', 'Gemini API', 'Webhook Queues'],
    previewImage: assetUrl('src/assets/images/project_github_code_review_1797606716203.jpg'),
    previewAlt: 'Architectural visualization of interconnected smoked glass syntax planes with subtle crimson edge lighting',
    summary:
      'An automated pull-request review engine that parses unified git diffs, isolates changed AST contexts, and posts line-anchored architectural and security feedback directly on GitHub PRs.',
    architecture:
      'Built around an event-driven GitHub App webhook pipeline that chunks diff hunks with surrounding repository context, runs structured LLM inspection passes, and deduplicates inline review comments before publishing.',
    highlights: [
      'Line-accurate GitHub Review API anchoring with diff-hunk offset mapping',
      'Configurable rule profiles for security hygiene, type safety, and complexity',
      'Idempotent webhook queue preventing duplicate comments across force-pushes',
    ],
    repoUrl: 'https://github.com/muhammadumer/ai-github-code-reviewer',
    liveLabel: 'GitHub Repository',
  },
  {
    id: 'research-paper-extractor',
    number: '02',
    title: 'AI-Powered Research Paper Extractor',
    category: 'Document Intelligence / NLP',
    year: '2025',
    technologies: ['Python', 'FastAPI', 'React', 'PyMuPDF', 'Structured Extraction'],
    previewImage: assetUrl('src/assets/images/project_research_extractor_1797606714300.jpg'),
    previewAlt: 'Minimalist frosted glass manuscript sheets with geometric wireframe projections on obsidian slate',
    summary:
      'A high-precision academic PDF parser and synthesis workspace that extracts methodologies, datasets, quantitative metrics, and citation graphs into clean structured schemas.',
    architecture:
      'Combines layout-aware PDF block segmentation with multi-pass semantic extraction so multi-column papers, tables, and equations preserve structural fidelity prior to JSON normalization.',
    highlights: [
      'Multi-column academic layout parsing with equation and table preservation',
      'Schema-validated JSON and BibTeX export for literature synthesis workflows',
      'Side-by-side citation provenance linking extracted claims back to page coordinates',
    ],
    repoUrl: 'https://github.com/muhammadumer/research-paper-extractor',
    liveLabel: 'GitHub Repository',
  },
  {
    id: 'road-vehicle-analytics',
    number: '03',
    title: 'Road Vehicle Detection & Traffic Analytics',
    category: 'Computer Vision / Real-Time',
    year: '2024',
    technologies: ['YOLOv8', 'OpenCV', 'ByteTrack', 'Python', 'WebSockets'],
    previewImage: assetUrl('src/assets/images/project_traffic_analytics_1797606716986.jpg'),
    previewAlt: 'Cinematic night aerial photograph of multi-lane highway intersection with subtle crimson tracking frames',
    summary:
      'Real-time computer vision pipeline for multi-class vehicle detection, persistent trajectory tracking, directional lane counting, and congestion density estimation from traffic video feeds.',
    architecture:
      'Pairs quantized YOLOv8 inference with ByteTrack multi-object association and polygonal virtual tripwires, streaming per-frame telemetry and aggregated lane occupancy metrics over WebSockets.',
    highlights: [
      'Multi-class classification across cars, trucks, motorcycles, and buses',
      'Occlusion-resilient ID persistence using Kalman-filtered ByteTrack association',
      'Live directional flow analytics and peak-interval throughput reporting',
    ],
    repoUrl: 'https://github.com/muhammadumer/traffic-vision-analytics',
    liveLabel: 'GitHub Repository',
  },
  {
    id: 'progressly',
    number: '04',
    title: 'Progressly',
    category: 'Full-Stack Web Platform',
    year: '2024',
    technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
    previewImage: assetUrl('src/assets/images/project_progressly_1797606716935.jpg'),
    previewAlt: 'Precision-machined matte black anodized aluminum stepped blocks and brushed steel bars on obsidian surface',
    summary:
      'A focused execution and milestone-tracking platform designed for engineering teams and independent builders to break long-horizon goals into measurable weekly shipping cadences.',
    architecture:
      'Engineered with a strict TypeScript API contract, relational PostgreSQL milestone trees, optimistic UI updates, and keyboard-first task navigation.',
    highlights: [
      'Hierarchical goal decomposition with automated completion roll-ups',
      'Weekly cadence reflections and momentum trend visualizations',
      'Keyboard-driven workflow designed for zero-friction daily updates',
    ],
    repoUrl: 'https://github.com/muhammadumer/progressly',
    liveLabel: 'GitHub Repository',
  },
];

export const ABOUT_PRINCIPLES = [
  {
    index: '01',
    title: 'Systems Before Surface',
    body: 'Every interface rests on clear data flow, predictable state transitions, and resilient backend contracts.',
  },
  {
    index: '02',
    title: 'Applied Intelligence',
    body: 'Treating LLMs and computer vision models as deterministic engineering components with validation, fallbacks, and measurable latency.',
  },
  {
    index: '03',
    title: 'Editorial Restraint',
    body: 'Removing visual noise in favor of spatial hierarchy, crisp typography, and purposeful micro-interactions.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    index: '01',
    title: 'Languages & Core',
    items: ['TypeScript', 'Python', 'JavaScript (ES2024)', 'SQL', 'C++'],
  },
  {
    index: '02',
    title: 'Frontend & Interaction',
    items: ['React', 'Next.js', 'Tailwind CSS', 'GSAP & ScrollTrigger', 'HTML5 / CSS Architecture'],
  },
  {
    index: '03',
    title: 'Backend & Data',
    items: ['Node.js & Express', 'FastAPI', 'PostgreSQL', 'REST & WebSockets', 'Prisma / Drizzle'],
  },
  {
    index: '04',
    title: 'AI, Vision & Delivery',
    items: ['LLM Orchestration & RAG', 'YOLOv8 & OpenCV', 'PyMuPDF & OCR Pipelines', 'Docker', 'GitHub Actions & Pages'],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    period: '2024 — Present',
    role: 'Full-Stack & AI Systems Engineer',
    organization: 'Independent Studio & Consulting',
    location: 'Remote',
    description:
      'Designing and shipping production full-stack applications and applied AI tooling, spanning automated GitHub code review workflows, document intelligence pipelines, and interactive web platforms.',
    stack: ['TypeScript', 'React', 'Python', 'FastAPI', 'Gemini API'],
  },
  {
    period: '2023 — 2024',
    role: 'Computer Vision & Web Developer',
    organization: 'Applied Research & Engineering Projects',
    location: 'Lahore, PK',
    description:
      'Built real-time traffic video analytics systems combining object detection and multi-object tracking with low-latency web dashboards for visual inspection and throughput reporting.',
    stack: ['YOLOv8', 'OpenCV', 'Python', 'WebSockets', 'Node.js'],
  },
  {
    period: '2022 — 2023',
    role: 'Frontend & Full-Stack Developer',
    organization: 'Product Engineering Collaborations',
    location: 'Remote',
    description:
      'Developed responsive web applications with modular React component architectures, relational APIs, and containerized deployment workflows.',
    stack: ['React', 'TypeScript', 'PostgreSQL', 'Docker', 'Tailwind CSS'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    period: '2021 — 2025',
    degree: 'Bachelor of Science in Computer Science',
    institution: 'Department of Computer Science',
    location: 'Pakistan',
    focus:
      'Focused on Software Engineering, Artificial Intelligence, Computer Vision, Algorithms, and Distributed Web Systems.',
  },
];
