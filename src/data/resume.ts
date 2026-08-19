// ─── TypeScript Interfaces ───────────────────────────────────────────────────

export interface ContactInfo {
  location: string;
  email: string;
  website: string;
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface Experience {
  title: string;
  company: string;
  type: string;
  period: string;
  responsibilities: string[];
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
}

export interface Organization {
  role: string;
  period: string;
  responsibilities: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  period: string;
}

export interface Project {
  name: string;
  tagline: string;
  year: string;
  description: string;
  technologies: string[];
  responsibilities: string;
  image?: string;
  url?: string;
}

export interface ResumeData {
  name: string;
  title: string;
  avatar?: string;
  contact: ContactInfo;
  summary: string;
  skills: SkillCategory[];
  experience: Experience[];
  education: Education[];
  organizations: Organization[];
  certifications: Certification[];
  projects: Project[];
  languages: string[];
}

// ─── Resume Data ─────────────────────────────────────────────────────────────

export const resumeData: ResumeData = {
  name: "Fachrul Hakim",
  title: "Software Engineer",
  avatar: "/data/avatar.jpg",

  contact: {
    location: "Pekanbaru, Riau, Indonesia",
    email: "hakimfchrl@gmail.com",
    website: "hakimfchrl.my.id",
  },

  summary:
    "Software Engineer with hands-on experience across backend engineering, DevOps, and applied AI. I design and ship production systems end to end — Go and Python services, Laravel and Yii2 monoliths, React and Flutter clients — deployed on Linux VPS with Docker and CI/CD. My work ranges from hospital information systems and multi-tenant SaaS to AI gateways, computer-vision engines, and geospatial platforms. I care about clean architecture, measurable correctness, and infrastructure that stays up.",

  skills: [
    {
      category: "Programming Languages",
      items: [
        "Go",
        "Python",
        "TypeScript",
        "JavaScript",
        "PHP",
        "Dart",
        "SQL",
      ],
    },
    {
      category: "Backend & Architecture",
      items: [
        "Gin",
        "FastAPI",
        "Flask",
        "Laravel",
        "Yii2",
        "CodeIgniter",
        "Express",
        "Hono",
        "REST API",
        "JWT & SSO",
        "WebSocket",
        "Microservices",
        "Monorepo",
        "Clean Architecture",
        "Multi-Tenancy",
        "RBAC",
      ],
    },
    {
      category: "Frontend & Mobile",
      items: [
        "React 19",
        "Next.js",
        "Vue",
        "Vite",
        "Bun",
        "Tailwind CSS",
        "TanStack Query",
        "Zustand",
        "React Hook Form",
        "Zod",
        "Flutter",
        "Riverpod",
        "Leaflet",
        "React Three Fiber",
      ],
    },
    {
      category: "Databases & Data",
      items: [
        "PostgreSQL",
        "PostGIS",
        "MySQL",
        "SQLite",
        "MongoDB",
        "Redis",
        "Elasticsearch",
        "GORM",
        "SQLAlchemy",
        "Alembic",
        "golang-migrate",
      ],
    },
    {
      category: "DevOps & Infrastructure",
      items: [
        "Docker",
        "Docker Compose",
        "Nginx",
        "Linux Server",
        "VPS",
        "Git",
        "GitHub Actions",
        "CI/CD",
        "Caddy",
        "Nginx Proxy Manager",
        "Bash",
        "Ubuntu",
        "CentOS",
        "VMware ESXi",
        "PostgreSQL Replication",
        "Database Failover",
        "High Availability",
        "Disaster Recovery",
        "NFS",
        "Monitoring",
        "Backup Automation",
        "Load Testing",
      ],
    },
    {
      category: "AI & Machine Learning",
      items: [
        "LLM Integration",
        "OpenAI & Anthropic API",
        "Gemini",
        "DeepSeek",
        "AI Agents",
        "MCP",
        "Prompt Engineering",
        "ONNX Runtime",
        "Computer Vision",
        "Face Recognition",
        "Anti-Spoofing",
        "OCR",
        "NLP",
        "Stable Diffusion XL",
        "ControlNet",
        "n8n",
      ],
    },
    {
      category: "Integrations & Payments",
      items: [
        "Midtrans",
        "DOKU",
        "Duitku",
        "Tripay",
        "Paddle",
        "Digiflazz",
        "Telegram Bot API",
        "WhatsApp Cloud API",
        "Discord API",
        "BPJS API",
      ],
    },
    {
      category: "Key Skills",
      items: [
        "Software Engineer",
        "Back-end Developer",
        "DevOps Engineer",
        "AI Engineer",
        "Full-Stack Developer",
        "System Architecture",
        "Technical Leadership",
      ],
    },
  ],

  experience: [
    {
      title: "Server Analyst",
      company: "Arifin Achmad Hospital",
      type: "Employment",
      period: "Jan 2026 – Present",
      responsibilities: [
        "Managed and maintained legacy Linux-based Virtual Machines (VMs) for separate Development and Production environments, ensuring uptime for critical hospital services.",
        "Configured and tuned traditional web server stacks (Nginx, PHP-FPM, PostgreSQL) directly on VMs to support legacy monolithic applications.",
        "Spearheaded infrastructure modernization by gradually migrating legacy applications to Docker containers, resolving environment inconsistency issues between dev and prod.",
        "Standardized deployment workflows by implementing a Git-based update system to replace manual file transfers.",
        "Secured the infrastructure during the transition period by maintaining strict firewall rules and managing port configurations.",
        "Implemented automated backup strategies for both legacy and containerized databases to guarantee data integrity.",
        "Designed and executed PostgreSQL streaming replication and failover for a 110 GB production hospital database, migrating it off a slow QNAP NAS (~8.5 MB/s) onto local host storage with a target downtime of seconds to minutes.",
        "Migrated database servers from end-of-life CentOS 8 to Ubuntu 24.04 LTS, handling PostgreSQL 10 standby mechanics (recovery.conf) that differ from modern versions.",
        "Rehearsed the entire replication and promotion procedure on the development cluster first, then rewrote the production runbook with every failure mode found during that rehearsal already handled.",
        "Authored operational runbooks covering base backup, failover, promotion, replication slot cleanup, and prod-to-dev data refresh, documenting single-point-of-failure limitations honestly rather than overselling the setup as disaster recovery.",
        "Planned the Docker infrastructure for 30 hospital applications — VM sizing, image strategy, separated dev/production environments, Nginx Proxy Manager routing, NFS backup mounts, and a phased CI/CD rollout from manual pull to webhook to full pipeline.",
        "Troubleshot complex production issues, including resolving dependency conflicts and permission errors during the migration process.",
      ],
    },
    {
      title: "Founder & Full-Stack Engineer",
      company: "Independent Products",
      type: "Side Projects",
      period: "2025 – Present",
      responsibilities: [
        "Built and shipped multiple SaaS products end to end — personal finance automation (Sisihin), multi-tenant Point of Sale (x-pos.id), and a server management platform (Sirvman) — covering architecture, backend, frontend, mobile, and deployment.",
        "Designed AI infrastructure products including a self-hosted LLM gateway with quota tracking, billing, rate limiting, and an admin dashboard.",
        "Delivered production computer-vision systems: a SCRFD + ArcFace face recognition engine with quality gating and passive liveness, improving genuine/impostor separation margin by 35% over the previous pipeline.",
        "Operated all products on self-managed Linux VPS with Docker Compose, Nginx reverse proxies, automated migrations, and CI/CD pipelines.",
        "Integrated payment gateways (Midtrans, DOKU, Duitku, Tripay, Paddle) and messaging platforms (Telegram, WhatsApp, Discord) into subscription and transaction flows.",
      ],
    },
    {
      title: "Software Developer",
      company: "Arifin Achmad Hospital",
      type: "Employment",
      period: "Feb 2025 – Jan 2026",
      responsibilities: [
        "Developed & maintained complex hospital applications using a Monorepo architecture to streamline development across multiple modules.",
        "Built and integrated Single Sign-On (SSO), Pharmacy (SIMFARSAA), Medical Check-Up (MCU), Registration, and Master Data services using Yii2 (PHP 7.4) and React within a service-oriented hospital ecosystem.",
        "Integrated third-party healthcare services including BPJS APIs and an internal API gateway across hospital modules.",
        "Designed and optimized database schemas for high-volume hospital transactions and automated routine tasks using Cronjobs.",
        "Implemented RBAC, cross-module data synchronization, and automated Excel/PDF reporting for institutional MCU clients.",
        "Collaborated with the IT team to troubleshoot application bugs and improve existing modules.",
      ],
    },
    {
      title: "Web Developer",
      company: "Arifin Achmad Hospital",
      type: "Internship",
      period: "Feb 2023 – Mar 2023",
      responsibilities: [
        "Assist the Developer Team of Arifin Achmad Hospital.",
        "Create a Website Manual Book for SIMFARSAA Application (Pharmacy Information Management System of RS Arifin Achmad), containing tutorials for each role or employee to use SIMFARSAA Application.",
      ],
    },
    {
      title: "IT Staff",
      company: "Meranti Regent's Office",
      type: "Part Time Employment",
      period: "Aug 2020 – Jan 2021",
      responsibilities: [
        "Help solve computer-related problems.",
        "Help repair hardware and software.",
      ],
    },
    {
      title: "IT Support",
      company: "AMIK Mahaputra",
      type: "Internship",
      period: "2018",
      responsibilities: [
        "Help solve computer-related problems.",
        "Help repair hardware and software.",
      ],
    },
  ],

  education: [
    {
      degree: "Bachelor of Informatics Engineering",
      institution:
        "State Islamic University of Sultan Syarif Kasim Riau",
      period: "Sep 2020 – Dec 2024",
    },
  ],

  organizations: [
    {
      role: "Leader of Unity Engineering",
      period: "Sep 2020 – Dec 2024",
      responsibilities: [
        "Lead 20+ members as a core team, Manage communication between roles with members, lecturers, and external parties.",
      ],
    },
  ],

  certifications: [
    {
      name: "Programmer",
      issuer: "BNSP (Badan Nasional Sertifikasi Profesi)",
      period: "2025 – 2028",
    },
    {
      name: "PHP",
      issuer: "Sololearn",
      period: "Mar 2022 – Apr 2022",
    },
    {
      name: "Javascript",
      issuer: "Sololearn",
      period: "May 2022 – Jun 2022",
    },
    {
      name: "MySQL",
      issuer: "Sololearn",
      period: "May 2022 – Jun 2022",
    },
  ],

  projects: [
    {
      name: "Sirvman",
      tagline: "All-in-One Server Management Platform",
      year: "2026",
      description:
        "Server management platform covering SSH terminal, monitoring, Docker/Kubernetes control, CI/CD, uptime checks, backups, and organizations. One codebase serves two distributions: multi-tenant SaaS with Paddle billing, and a single-tenant self-hosted build with license-key limits — the frontend learns its mode at runtime rather than build time.",
      technologies: [
        "Go",
        "Gin",
        "GORM",
        "React",
        "TypeScript",
        "PostgreSQL",
        "Redis",
        "Docker",
        "GitHub Actions",
        "Paddle",
      ],
      responsibilities:
        "Architected the layered Go backend (domain, repository, usecase, handler), built the outbound connector agent for private networks, implemented plan-limit enforcement and RBAC middleware, and set up the CI pipeline with race-detection tests.",
    },
    {
      name: "Smart Enterprise POS (x-pos.id)",
      tagline: "Multi-Tenant Point of Sale Platform",
      year: "2026",
      description:
        "Enterprise-grade multi-tenant Point of Sale platform built as a landlord/tenant Laravel architecture with a Flutter mobile companion app. Includes an AI assistant that analyzes sales trends, forecasts inventory needs, and generates automated performance reports. Ships with a scripted Docker production deployment including SSL and database bootstrapping.",
      technologies: [
        "Laravel",
        "PHP",
        "React",
        "Flutter",
        "PostgreSQL",
        "Docker",
        "Nginx",
        "VPS",
      ],
      responsibilities:
        "Designed the multi-tenant SaaS architecture, implemented central admin and tenant POS applications, built the AI reporting pipeline, and automated the production deployment workflow.",
    },
    {
      name: "Sisihin",
      tagline: "AI-Powered Financial Tracking Platform",
      year: "2026",
      description:
        "A SaaS product for personal finance management that works across Web, Telegram, and WhatsApp. An AI engine categorizes transactions from natural language input (\"beli kopi 25rb\"), reads receipts via OCR, and returns spending insights. Includes multi-wallet management, Excel/CSV export, and premium subscriptions via DOKU payment gateway.",
      technologies: [
        "FastAPI",
        "Python",
        "React",
        "TypeScript",
        "PostgreSQL",
        "Redis",
        "Telegram Bot API",
        "WhatsApp (Baileys)",
        "DeepSeek",
        "Gemini",
        "DOKU",
        "Docker",
      ],
      responsibilities:
        "Designed the multi-app monorepo architecture (API, Telegram bot, WhatsApp bot, React dashboard), built the AI transaction-parsing pipeline with provider fallback, and managed VPS deployment with Nginx and Docker Compose.",
    },
    {
      name: "Face Engine",
      tagline: "High-Accuracy Face Recognition Service",
      year: "2026",
      description:
        "Face recognition engine using SCRFD detection with landmark alignment, ArcFace R50 templates, quality gating, and optional passive liveness. Rebuilt a previous YOLOv5-face + FaceNet pipeline by fixing eight correctness bugs — including an inverted anti-spoof class read and unnormalized embedding averaging — raising the genuine/impostor separation margin from 0.457 to 0.619 (+35%).",
      technologies: [
        "Python",
        "FastAPI",
        "ONNX Runtime",
        "SCRFD",
        "ArcFace",
        "OpenCV",
        "NumPy",
      ],
      responsibilities:
        "Designed the framework-agnostic inference package, implemented similarity-transform alignment and quality-weighted template fusion, defined typed error codes, and pinned model class layouts with regression tests.",
    },
    {
      name: "Sirvman Agent",
      tagline: "AI Agent CLI for Server Operations",
      year: "2026",
      description:
        "A single-binary AI agent for server management and coding, written in Rust. Ships a 4-gate obedience layer with hard-blocked destructive operations and typed confirmations, plus pure-Rust output compression that cuts token usage by 70%+ without extra LLM calls. Runs in 6.4 MB with sub-20 ms startup and supports 15 providers, multi-host orchestration, MCP, and subagents.",
      technologies: [
        "Rust",
        "Tokio",
        "MCP",
        "TOML",
        "OpenAI-Compatible APIs",
        "Homebrew",
      ],
      responsibilities:
        "Built the agent runtime, safety gating model, 188+ TOML output filters, multi-host orchestration, budget/cost controls, and cross-platform installers.",
    },
    {
      name: "unReality",
      tagline: "Single-Binary Storefront with Discord & Payments",
      year: "2026",
      description:
        "Go backend and React frontend shipped as one binary — the Vite build is embedded at compile time and the same process serves both the JSON API and the SPA. Integrates Discord OAuth and bot interactions, Duitku payments with callback reconciliation, and automatic migrations recorded in a schema ledger. Covered by Go unit/integration tests plus a Playwright e2e suite that stubs every external money-spending endpoint.",
      technologies: [
        "Go",
        "Chi",
        "pgx",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "PostgreSQL",
        "Discord API",
        "Duitku",
        "Playwright",
      ],
      responsibilities:
        "Built the embedded single-binary architecture, payment and OAuth callback flows, migration ledger, and the end-to-end test harness.",
    },
    {
      name: "RESIKAA Hospital Systems",
      tagline: "Hospital Information System Suite",
      year: "2025",
      description:
        "Suite of interconnected hospital information systems at Arifin Achmad Hospital — SSO, Master Data, Registration, Medical Check-Up (MCU), Pharmacy, SPIP, an API gateway, and a dashboard service. Work included BPJS API integration, cross-module patient data synchronization, RBAC for MCU roles, medical-record number handling, and automated institutional Excel reporting.",
      technologies: [
        "Yii2",
        "PHP",
        "React",
        "PostgreSQL",
        "SQL Server",
        "Docker",
        "BPJS API",
      ],
      responsibilities:
        "Developed and maintained multiple modules across the monorepo, integrated BPJS and internal gateway services, and implemented reporting, RBAC, and data synchronization features.",
    },
    {
      name: "Hospital Database Migration & Failover",
      tagline: "PostgreSQL Replication for Critical Infrastructure",
      year: "2026",
      description:
        "Replication and failover programme for a 110 GB production PostgreSQL database serving a provincial hospital. Moved the database off a slow QNAP NAS (~8.5 MB/s) onto local host storage and off end-of-life CentOS 8 onto Ubuntu 24.04 LTS, targeting seconds-to-minutes downtime during a 01:00–02:00 cutover window. The dev cluster was used as a full rehearsal, and the production runbook was rewritten with every failure mode found there already handled. Also covers a phased Docker infrastructure plan for 30 hospital applications.",
      technologies: [
        "PostgreSQL",
        "Streaming Replication",
        "pg_basebackup",
        "Ubuntu 24.04",
        "CentOS",
        "VMware ESXi",
        "Docker",
        "Nginx Proxy Manager",
        "NFS",
        "Bash",
      ],
      responsibilities:
        "Designed the replication topology, executed the dev replica and promotion end to end, authored the production failover and prod-to-dev refresh runbooks, and documented the shared-host single point of failure so the setup would not be mistaken for disaster recovery.",
    },
    {
      name: "MaaS",
      tagline: "AI Model-as-a-Service Platform",
      year: "2026",
      description:
        "A multi-service AI platform exposing ONNX inference models through an API gateway and a management console. Production models include SCRFD face detection, ArcFace embedding, MiniFASNet anti-spoofing, and gender/age estimation. Work included a full architectural audit that identified missing tenancy isolation, unscoped endpoints, and dead UI surfaces, followed by a redesign plan benchmarked against Azure AI Vision and AWS Rekognition consoles.",
      technologies: [
        "Go",
        "Gin",
        "Python",
        "ONNX Runtime",
        "FastAPI",
        "React 19",
        "TanStack Query",
        "PostgreSQL",
        "Docker",
      ],
      responsibilities:
        "Audited the three-service codebase against its API contracts, designed the tenancy and RBAC model, and produced the platform redesign specification and task breakdown.",
    },
    {
      name: "Efroxie",
      tagline: "AI Gateway with Billing & Quota",
      year: "2026",
      description:
        "A business layer on top of any OpenAI-compatible upstream, adding pay-as-you-go balance, daily packages, and free trials. Provides model aliasing, per-user rate limiting, an admin dashboard, and gateway settings configurable at runtime rather than through redeploys.",
      technologies: [
        "Hono",
        "Bun",
        "TypeScript",
        "SQLite",
        "Redis",
        "React",
        "Vite",
        "Docker",
      ],
      responsibilities:
        "Designed the billing and quota model, built the gateway API and admin dashboard, and packaged the production Docker deployment.",
    },
    {
      name: "Mapping-In",
      tagline: "Geospatial Analysis & Satellite Overlay",
      year: "2026",
      description:
        "Web application for spatial data visualization and analysis. Users upload Shapefile ZIPs or GeoJSON, get automatic parsing and validation, interactive Leaflet rendering with satellite imagery overlays, and area calculation in m², hectares, and km². Imagery providers sit behind an interface so ESRI can be swapped for Sentinel or Planet without touching the app layer.",
      technologies: [
        "Python",
        "FastAPI",
        "GeoPandas",
        "React 19",
        "TypeScript",
        "React Leaflet",
        "Tailwind CSS",
        "Bun",
      ],
      responsibilities:
        "Implemented the Clean Architecture backend with dependency injection, the imagery provider abstraction and registry, and the interactive mapping frontend.",
    },
    {
      name: "Solana LP Trading Bot",
      tagline: "Meteora DLMM Liquidity Bot",
      year: "2026",
      description:
        "Automated liquidity-provision bot for Solana Meteora DLMM pools, split across a Python/FastAPI strategy service and a Node.js sidecar wrapping the Meteora SDK. Diagnosed nine root causes of consistent loss by analyzing 58 paper trades in the database — including a strategy-mapping bug and impermanent loss running 8.6× fees — and produced an incremental fix plan per service.",
      technologies: [
        "Python",
        "FastAPI",
        "SQLAlchemy",
        "TypeScript",
        "Node.js",
        "Meteora DLMM SDK",
        "PostgreSQL",
        "Docker",
      ],
      responsibilities:
        "Built the strategy backend and sidecar integration, ran the trade-database analysis, and authored the data-driven remediation plan.",
    },
    {
      name: "SpatialScan AI",
      tagline: "360° Virtual Tour from a Smartphone",
      year: "2026",
      description:
        "Automatic 360° virtual tours captured from a phone camera and viewed in any browser without installation. Reconstruction runs on-device (ARKit/RoomPlan, ARCore Depth), cutting server cost to ~$0.55 per scene and turnaround to 1–3 minutes. Three device tiers — LiDAR, AR, and gyro-only — all produce a complete tour, with panorama rather than mesh as the result backbone.",
      technologies: [
        "Go",
        "Gin",
        "Python",
        "Next.js",
        "React Three Fiber",
        "Flutter",
        "ARKit",
        "ARCore",
        "PostgreSQL",
        "PostGIS",
      ],
      responsibilities:
        "Authored the product and architecture specification — PRD, microservice split, data model, API contract, capture pipeline, mobile and viewer specs, design system, and cost roadmap — and scaffolded the monorepo.",
    },
    {
      name: "SePiBU",
      tagline: "Crowdsourced Civic Reporting Platform",
      year: "2026",
      description:
        "A real-time public-condition reporting platform that started as an SPBU fuel tracker during a fuel shortage in Riau and expanded into broader civic monitoring — floods, traffic jams, accidents, damaged roads, and landslides. Built to stay fast, anonymous for public users, privacy-aware, and spam-resistant during crisis moments, with exportable data for community, media, and government partners.",
      technologies: [
        "Go",
        "React",
        "TypeScript",
        "PostgreSQL",
        "Geocoding API",
        "Docker",
        "Nginx",
      ],
      responsibilities:
        "Wrote the product requirements, built the Go backend with geocoding and moderation, and developed the reporting and map frontend.",
    },
    {
      name: "ISP Ticketing",
      tagline: "Field Operations & Ticketing System",
      year: "2026",
      description:
        "Multi-role ticketing and field operations system for an ISP, with a production-grade Flutter client over a JWT-secured API. Covers complaint tickets, warehouse inventory, customer assets, and technician KPI tracking across seven roles including admin, manager, customer service, helpdesk, warehouse, technician, and customer.",
      technologies: [
        "Flutter",
        "Dart",
        "Riverpod",
        "go_router",
        "Dio",
        "JWT",
        "REST API",
      ],
      responsibilities:
        "Built the Flutter client with secure token storage, offline-aware networking, and role-based navigation, and documented the complete API contract.",
    },
    {
      name: "Seleksi-In",
      tagline: "AI Recruitment & Assessment Platform",
      year: "2025",
      description:
        "AI-powered recruitment and assessment SaaS for Indonesian SMEs and enterprises. Covers AI question generation, essay scoring, assessment summaries, video interview analysis, and an AI career coach, monetized through freemium subscriptions, AI credits, a template marketplace, and featured listings.",
      technologies: [
        "React",
        "TypeScript",
        "Mantine",
        "TanStack Query",
        "Zustand",
        "Midtrans",
        "PostgreSQL",
        "Docker",
      ],
      responsibilities:
        "Authored the full product specification — business model, plan matrix, AI credit economics, tech stack, database schema, API reference, and concurrency design.",
    },
    {
      name: "AI Image Generation Worker",
      tagline: "SDXL Serverless Pipeline",
      year: "2025",
      description:
        "Custom RunPod serverless worker for AI image generation that preserves a subject's identity and body proportions. Chains ControlNet OpenPose and Depth for pose and body shape, SDXL img2img for the scene, IP-Adapter FaceID to lock facial identity, and ReActor face swap as post-processing — with images passed as base64 so no photo is ever exposed via URL.",
      technologies: [
        "Python",
        "Stable Diffusion XL",
        "ControlNet",
        "IP-Adapter",
        "ReActor",
        "RunPod",
        "Docker",
        "Ollama",
      ],
      responsibilities:
        "Designed the five-stage generation pipeline, containerized the serverless worker, and built local prompt-engineering models on Ollama.",
    },
    {
      name: "cmax-quota",
      tagline: "Fair-Usage Ledger for Shared Accounts",
      year: "2026",
      description:
        "A transparency tool that splits usage of one shared AI subscription across multiple laptops. Reads real rate-limit utilization from the provider, attributes usage deltas to whoever is present via heartbeats, and splits them by weight when several people are online at once. The ledger lives on a self-hosted VPS in SQLite — no third-party backend.",
      technologies: [
        "Bun",
        "TypeScript",
        "SQLite",
        "CLI",
        "Caddy",
        "VPS",
      ],
      responsibilities:
        "Built the CLI, presence/heartbeat attribution algorithm, weighted delta splitting, and the self-hosted ledger server.",
    },
    {
      name: "Undangan",
      tagline: "Digital Invitation SaaS",
      year: "2026",
      description:
        "Digital invitation platform with a modular Go backend covering authentication, templates, categories, guests, invitations, music, orders, payments, and settings, paired with a React frontend and containerized deployment.",
      technologies: [
        "Go",
        "Gin",
        "PostgreSQL",
        "React",
        "TypeScript",
        "Docker",
      ],
      responsibilities:
        "Designed the modular backend structure, built the invitation and order/payment modules, and developed the guest-facing frontend.",
    },
    {
      name: "Autothread Generator",
      tagline: "AI Social Thread Generator",
      year: "2025",
      description:
        "AI-assisted generator for social media threads, with a FastAPI backend using Alembic migrations and subscription plans, paired with a React frontend and Docker Compose deployment.",
      technologies: [
        "Python",
        "FastAPI",
        "Alembic",
        "React",
        "PostgreSQL",
        "Docker",
      ],
      responsibilities:
        "Designed the generation API and plan/quota model, and built the frontend and deployment setup.",
    },
    {
      name: "Photobooth",
      tagline: "Event Photobooth Application",
      year: "2026",
      description:
        "Photobooth application with a feature-structured React frontend. Deployed behind Nginx in Docker.",
      technologies: [
        "React",
        "TypeScript",
        "Vite",
        "Express",
        "Multer",
        "Docker",
        "Nginx",
      ],
      responsibilities:
        "Built the capture and gallery features, and the containerized deployment.",
    },
    {
      name: "Our Stories",
      tagline: "Interactive Digital Storybook",
      year: "2025",
      description:
        "Interactive digital storybook web app with page-flip animation, masonry galleries, motion transitions, and celebratory effects, backed by a queried API layer and containerized deployment.",
      technologies: [
        "React",
        "TypeScript",
        "Framer Motion",
        "TanStack Query",
        "Tailwind CSS",
        "Docker",
      ],
      responsibilities:
        "Designed and built the full frontend experience, animation system, and deployment.",
    },
    {
      name: "Asshofa Landing Page",
      tagline: "Institutional Website",
      year: "2026",
      description:
        "Institutional landing page and content management site built as a Laravel monolith with Blade and Tailwind CSS v4, deployed with Docker and a documented production workflow.",
      technologies: [
        "Laravel",
        "PHP",
        "Blade",
        "Tailwind CSS",
        "Vite",
        "Docker",
      ],
      responsibilities:
        "Built the site, admin content management, and production deployment pipeline.",
    },
    {
      name: "FFlorist",
      tagline: "Florist E-Commerce Platform",
      year: "2025",
      description:
        "E-commerce platform for a florist business covering catalog, ordering, and administration, built on Laravel with Tailwind CSS and shipped with a Docker Compose deployment.",
      technologies: [
        "Laravel",
        "PHP",
        "MySQL",
        "Tailwind CSS",
        "Docker",
      ],
      responsibilities:
        "Designed, implemented, and deployed the storefront and admin panel.",
    },
    {
      name: "E-Mufassir.com",
      tagline: "Moslem Assistant",
      year: "2024",
      description:
        "Comprehensive digital assistant for Muslims, providing Quranic Tafseer, a chatbot, Fiqh references, and a full-text search engine.",
      technologies: [
        "Laravel",
        "Flutter",
        "GPT",
        "Flask",
        "Wordpress",
        "Golang",
        "Vue",
        "Elasticsearch",
      ],
      responsibilities:
        "Designed and implemented the frontend using Vue and backend services using Golang, and developed the search engine with Elasticsearch.",
    },
    {
      name: "Edu Smart Interest",
      tagline: "AI-Personalized Academic System",
      year: "2024",
      description:
        "Academic platform integrated with Gemini AI that lets lecturers generate exam materials and questions from keywords alone. Each student receives different material generated around their own interests, and lecturers can auto-grade the results with AI.",
      technologies: ["Laravel", "PHP", "Gemini AI", "MySQL"],
      responsibilities:
        "Designed, implemented, and developed the full platform and its AI generation and grading pipeline.",
    },
    {
      name: "Diagno Smart",
      tagline: "AI Clinical Reasoning Trainer",
      year: "2024",
      description:
        "Academic platform integrated with Gemini AI that helps medical and nursing students analyze patient conditions through a three-stage question-and-answer flow — Symptoms, Diagnosis, and Solution — with AI-generated analysis and recommendations after each stage.",
      technologies: ["Laravel", "PHP", "Gemini AI", "MySQL"],
      responsibilities:
        "Designed, implemented, and developed the full platform and its staged AI reasoning flow.",
    },
    {
      name: "Sertifikasi",
      tagline: "Certification Data Management",
      year: "2024",
      description:
        "Web application for UPT PMKP certification data collection and management.",
      technologies: ["Laravel", "React", "MySQL"],
      responsibilities:
        "Designed, implemented, and developed the Sertifikasi application.",
    },
    {
      name: "Bangmolstore.com",
      tagline: "Game Top-Up Platform",
      year: "2023",
      description:
        "Online game top-up platform integrated with third-party services including payment gateways, WhatsApp gateways, and product APIs.",
      technologies: ["Laravel", "Tripay", "Digiflazz", "MySQL"],
      responsibilities:
        "Designed, implemented, and developed Bangmolstore.com.",
    },
    {
      name: "Bayanuna",
      tagline: "Community Platform",
      year: "2024",
      description:
        "Web application for the Bayanuna community with JWT-based authentication.",
      technologies: ["Express", "React", "MongoDB", "JWT"],
      responsibilities:
        "Designed, implemented, and developed Bayanuna.",
    },
    {
      name: "Kecamatan Tuah Madani",
      tagline: "Multi-Role Government Profile Site",
      year: "2023",
      description:
        "Website profile application with multi-role access for the Tuah Madani sub-district, containing institutional profile, blog, and election data.",
      technologies: ["Laravel", "MySQL"],
      responsibilities:
        "Designed, implemented, and developed the Kecamatan Tuah Madani website.",
    },
  ],

  languages: ["English", "Indonesian"],
};
