import type {
  Service,
  Course,
  Internship,
  TrainingProgram,
  Project,
  Job,
  BlogPost,
} from "@/types/database";

const NOW = "2026-01-01T00:00:00.000Z";

export const DEFAULT_SERVICES: Service[] = [
  {
    id: "srv-web-development",
    title: "Web Development",
    slug: "web-development",
    division: "technologies",
    short_description:
      "High-performance websites, portals, dashboards, and SaaS platforms with modern stacks.",
    overview:
      "High-performance websites, portals, dashboards, and SaaS platforms engineered with Next.js, React, TypeScript, and SEO-first architecture.",
    cover_image: null,
    problems_addressed: [
      "Slow, outdated websites with low search visibility",
      "Disconnected portals and rigid legacy templates",
      "Inconsistent mobile and desktop user experience",
    ],
    approach:
      "Modern component-driven architecture built with Next.js, React, and strict performance and SEO best practices.",
    technologies: ["Next.js", "React", "SEO"],
    key_features: [
      "Responsive portals & corporate websites",
      "Technical SEO & fast page loads",
      "Admin-managed dynamic content",
      "Accessible UI architecture",
    ],
    development_process: [
      { step: "01", title: "Discovery", description: "Define business goals, user journeys, and architecture." },
      { step: "02", title: "Design", description: "Create clean, conversion-focused interfaces." },
      { step: "03", title: "Build & QA", description: "Develop modular TypeScript code with thorough testing." },
      { step: "04", title: "Launch", description: "Deploy with SEO, monitoring, and ongoing support." },
    ],
    is_published: true,
    display_order: 1,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "srv-mobile-app-development",
    title: "Mobile App Development",
    slug: "mobile-app-development",
    division: "technologies",
    short_description:
      "Android, iOS, Flutter, and cross-platform apps with delightful experiences.",
    overview:
      "Android, iOS, Flutter, and cross-platform mobile applications crafted for smooth performance, intuitive workflows, and secure backend integration.",
    cover_image: null,
    problems_addressed: [
      "Maintaining separate codebases for Android and iOS",
      "Sluggish mobile performance and poor retention",
      "Unreliable offline and API synchronization",
    ],
    approach:
      "Cross-platform Flutter and React Native delivery paired with clean state management and secure cloud backends.",
    technologies: ["Flutter", "Android", "Firebase"],
    key_features: [
      "Android & iOS cross-platform builds",
      "Push notifications & real-time sync",
      "Secure authentication & storage",
      "Polished mobile UX",
    ],
    development_process: [
      { step: "01", title: "Product Scoping", description: "Map mobile user flows and platform needs." },
      { step: "02", title: "UI Prototyping", description: "Design intuitive mobile screens." },
      { step: "03", title: "App Engineering", description: "Build and integrate APIs cleanly." },
      { step: "04", title: "Release", description: "QA and store-readiness verification." },
    ],
    is_published: true,
    display_order: 2,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "srv-ai-development",
    title: "AI Development",
    slug: "ai-development",
    division: "technologies",
    short_description:
      "AI assistants, automation workflows, ML prototypes, and intelligent business tools.",
    overview:
      "Applied AI assistants, automation workflows, machine learning prototypes, and intelligent business tools built for measurable operational impact.",
    cover_image: null,
    problems_addressed: [
      "Manual, repetitive operational triage and support",
      "Untapped business datasets",
      "Unstructured AI experiments lacking reliability",
    ],
    approach:
      "Practical ML models and intelligent workflow automation engineered with clear evaluation metrics and guardrails.",
    technologies: ["ML", "Automation", "Chatbots"],
    key_features: [
      "Intelligent assistants & chatbots",
      "Workflow automation pipelines",
      "Predictive ML prototypes",
      "Document & query intelligence",
    ],
    development_process: [
      { step: "01", title: "Use-Case Audit", description: "Identify high-impact AI opportunities." },
      { step: "02", title: "Prototype", description: "Build and benchmark ML/AI workflows." },
      { step: "03", title: "Integration", description: "Connect securely to your apps and data." },
      { step: "04", title: "Monitoring", description: "Track accuracy and refine outputs." },
    ],
    is_published: true,
    display_order: 3,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "srv-cloud-services",
    title: "Cloud Services",
    slug: "cloud-services",
    division: "technologies",
    short_description:
      "Cloud architecture, deployments, serverless apps, storage, security, and monitoring.",
    overview:
      "Cloud architecture, deployments, serverless applications, storage, security hardening, and observability across modern cloud platforms.",
    cover_image: null,
    problems_addressed: [
      "Fragile manual server deployments",
      "Security misconfigurations and downtime risks",
      "Lack of monitoring and backup discipline",
    ],
    approach:
      "Resilient cloud-native infrastructure with automated CI/CD, least-privilege access, and real-time health visibility.",
    technologies: ["Firebase", "AWS", "DevOps"],
    key_features: [
      "Serverless & containerized deployments",
      "Private storage & security rules",
      "Automated CI/CD pipelines",
      "Uptime & log monitoring",
    ],
    development_process: [
      { step: "01", title: "Assessment", description: "Review infrastructure and workload goals." },
      { step: "02", title: "Architecture", description: "Design secure cloud & storage topology." },
      { step: "03", title: "Deployment", description: "Automate builds and environment rollouts." },
      { step: "04", title: "Operations", description: "Configure alerts and cost controls." },
    ],
    is_published: true,
    display_order: 4,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "srv-saas-development",
    title: "SaaS Development",
    slug: "saas-development",
    division: "technologies",
    short_description:
      "Subscription products, multi-tenant systems, analytics, billing, and admin workflows.",
    overview:
      "End-to-end SaaS engineering for subscription products, multi-tenant data isolation, analytics dashboards, billing, and admin operations.",
    cover_image: null,
    problems_addressed: [
      "Cross-tenant security and isolation risks",
      "Slow MVP iteration cycles",
      "Missing admin and analytics visibility",
    ],
    approach:
      "Database-enforced tenant isolation with PostgreSQL RLS, clean APIs, and extensible subscription-ready architecture.",
    technologies: ["B2B", "Analytics", "Scale"],
    key_features: [
      "Multi-tenant user & role isolation",
      "Admin control center",
      "Usage analytics dashboards",
      "Subscription & billing workflows",
    ],
    development_process: [
      { step: "01", title: "Tenant Design", description: "Architect roles, isolation, and billing." },
      { step: "02", title: "Core Build", description: "Implement onboarding, portals, and APIs." },
      { step: "03", title: "Security QA", description: "Audit RLS and access boundaries." },
      { step: "04", title: "Scale", description: "Launch and iterate on user feedback." },
    ],
    is_published: true,
    display_order: 5,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "srv-ui-ux-design",
    title: "UI UX Design",
    slug: "ui-ux-design",
    division: "technologies",
    short_description:
      "Premium interfaces, research, design systems, prototypes, and conversion-focused UX.",
    overview:
      "Premium digital interfaces, user research, reusable design systems, interactive prototypes, and conversion-focused product experiences.",
    cover_image: null,
    problems_addressed: [
      "Confusing navigation and low user adoption",
      "Inconsistent screens across web and mobile",
      "Poor accessibility and visual hierarchy",
    ],
    approach:
      "Design-system-first Figma workflows aligned directly with engineering tokens and responsive grids.",
    technologies: ["Figma", "Design Systems", "UX"],
    key_features: [
      "Interactive Figma prototypes",
      "Reusable component design systems",
      "User flow optimization",
      "Mobile & desktop responsiveness",
    ],
    development_process: [
      { step: "01", title: "Research", description: "Understand user tasks and friction." },
      { step: "02", title: "Wireframes", description: "Map information architecture." },
      { step: "03", title: "UI System", description: "Craft polished visual components." },
      { step: "04", title: "Handoff", description: "Deliver clean specs to engineering." },
    ],
    is_published: true,
    display_order: 6,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "srv-e-commerce",
    title: "E-Commerce",
    slug: "e-commerce",
    division: "technologies",
    short_description:
      "Online stores, inventory, payments, order workflows, and customer engagement.",
    overview:
      "Conversion-focused online stores featuring catalog management, inventory sync, secure payment gateways, and order tracking workflows.",
    cover_image: null,
    problems_addressed: [
      "Slow storefronts hurting checkout conversion",
      "Manual order and stock reconciliation",
      "Limited customer order visibility",
    ],
    approach:
      "Fast, mobile-ready commerce experiences backed by real-time inventory and payment webhook integration.",
    technologies: ["Payments", "Catalog", "Orders"],
    key_features: [
      "Product catalog & filtering",
      "Secure payment integration",
      "Order & fulfillment workflows",
      "Inventory & customer dashboards",
    ],
    development_process: [
      { step: "01", title: "Catalog Architecture", description: "Model products, variants, and pricing." },
      { step: "02", title: "Storefront UI", description: "Build fast discovery and checkout." },
      { step: "03", title: "Integrations", description: "Connect payments and order alerts." },
      { step: "04", title: "Launch", description: "Optimize SEO and conversion tracking." },
    ],
    is_published: true,
    display_order: 7,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "srv-crm-systems",
    title: "CRM Systems",
    slug: "crm-systems",
    division: "digital",
    short_description:
      "Lead management, sales pipelines, team dashboards, reminders, and reporting.",
    overview:
      "Tailored CRM systems for lead management, visual sales pipelines, role-based team dashboards, follow-up reminders, and conversion reporting.",
    cover_image: null,
    problems_addressed: [
      "Leads lost across spreadsheets and chat threads",
      "No visibility into follow-ups and team pipeline",
      "Rigid off-the-shelf CRM subscriptions",
    ],
    approach:
      "Role-tailored CRM platforms connected directly to web enquiry forms and exportable reporting.",
    technologies: ["Sales", "Leads", "Reports"],
    key_features: [
      "Lead capture & status stages",
      "Team dashboards & reminders",
      "CSV & analytics reporting",
      "Role-based access control",
    ],
    development_process: [
      { step: "01", title: "Pipeline Mapping", description: "Model your exact sales workflow." },
      { step: "02", title: "CRM Build", description: "Develop lead boards and filters." },
      { step: "03", title: "Automation", description: "Connect website forms and reminders." },
      { step: "04", title: "Rollout", description: "Onboard sales and ops teams." },
    ],
    is_published: true,
    display_order: 8,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "srv-erp-solutions",
    title: "ERP Solutions",
    slug: "erp-solutions",
    division: "digital",
    short_description:
      "Operations, finance, HR, procurement, inventory, and workflow automation.",
    overview:
      "Integrated ERP platforms unifying operations, finance, HR, procurement, inventory, and departmental workflow automation.",
    cover_image: null,
    problems_addressed: [
      "Disconnected tools across departments",
      "Manual data entry and reconciliation errors",
      "Lack of real-time operational visibility",
    ],
    approach:
      "Modular relational architecture with auditable approvals, clean dashboards, and role-segmented access.",
    technologies: ["Operations", "HR", "Finance"],
    key_features: [
      "Operations & procurement tracking",
      "Finance & HR modules",
      "Approval & audit trails",
      "Executive reporting",
    ],
    development_process: [
      { step: "01", title: "Process Audit", description: "Map departmental workflows." },
      { step: "02", title: "Modular Design", description: "Prioritize high-value ERP modules." },
      { step: "03", title: "Engineering", description: "Build transactional workflows." },
      { step: "04", title: "Enablement", description: "Migrate data and train teams." },
    ],
    is_published: true,
    display_order: 9,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "srv-inventory-systems",
    title: "Inventory Systems",
    slug: "inventory-systems",
    division: "digital",
    short_description:
      "Barcode-ready stock control, purchase, warehouse, alerts, and analytics systems.",
    overview:
      "Barcode-ready stock control systems with purchase workflows, multi-warehouse tracking, low-stock alerts, and billing synchronization.",
    cover_image: null,
    problems_addressed: [
      "Stockouts and over-ordering from stale spreadsheets",
      "Missing warehouse movement history",
      "Disconnected purchase and billing records",
    ],
    approach:
      "Transactional stock ledgers with real-time alerts, barcode support, and analytics dashboards.",
    technologies: ["Stock", "Warehouse", "Billing"],
    key_features: [
      "Barcode-ready SKU management",
      "Low-stock & reorder alerts",
      "Purchase & warehouse tracking",
      "Billing synchronization",
    ],
    development_process: [
      { step: "01", title: "SKU Audit", description: "Structure products and warehouse rules." },
      { step: "02", title: "Ledger Build", description: "Implement stock-in/out workflows." },
      { step: "03", title: "Alerts & Sync", description: "Connect billing and notifications." },
      { step: "04", title: "Go Live", description: "Verify accuracy across locations." },
    ],
    is_published: true,
    display_order: 10,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "srv-hospital-management",
    title: "Hospital Management",
    slug: "hospital-management",
    division: "digital",
    short_description:
      "Patient, appointment, pharmacy, lab, billing, and admin software for clinics.",
    overview:
      "Comprehensive clinic and hospital management software covering patient records, appointment scheduling, pharmacy, lab workflows, and billing.",
    cover_image: null,
    problems_addressed: [
      "Paper-heavy patient intake and queue delays",
      "Disconnected pharmacy, lab, and billing desks",
      "Lack of structured patient record access",
    ],
    approach:
      "Privacy-conscious clinical workflows with role-based staff views, fast scheduling, and unified billing.",
    technologies: ["Healthcare", "Billing", "Records"],
    key_features: [
      "Patient registration & EMR",
      "Doctor appointment scheduling",
      "Pharmacy & lab integration",
      "Clinic billing & analytics",
    ],
    development_process: [
      { step: "01", title: "Clinic Workflow", description: "Map front-desk, doctor, and lab flows." },
      { step: "02", title: "Secure Schema", description: "Model patient and billing records safely." },
      { step: "03", title: "Module Rollout", description: "Deliver intuitive staff dashboards." },
      { step: "04", title: "Support", description: "Onboard reception and clinical teams." },
    ],
    is_published: true,
    display_order: 11,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "srv-college-management",
    title: "College Management",
    slug: "college-management",
    division: "digital",
    short_description:
      "Admissions, attendance, LMS, exams, certificates, and student dashboards.",
    overview:
      "Unified campus and academic platforms supporting admissions, attendance tracking, LMS modules, exams, certificates, and student dashboards.",
    cover_image: null,
    problems_addressed: [
      "Manual admissions and attendance registers",
      "Fragmented LMS and certificate generation",
      "Limited student self-service visibility",
    ],
    approach:
      "Role-based academic portals for administrators, faculty, and students with automated certificate workflows.",
    technologies: ["LMS", "Students", "Certificates"],
    key_features: [
      "Admissions & student onboarding",
      "Attendance & exam records",
      "LMS & internship tracking",
      "Automated certificate generation",
    ],
    development_process: [
      { step: "01", title: "Academic Mapping", description: "Align departments, roles, and terms." },
      { step: "02", title: "Portal Build", description: "Develop admin, faculty, and student views." },
      { step: "03", title: "Verification", description: "Test grading, attendance, and exports." },
      { step: "04", title: "Campus Launch", description: "Roll out with staff orientation." },
    ],
    is_published: true,
    display_order: 12,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "srv-billing-software",
    title: "Billing Software",
    slug: "billing-software",
    division: "digital",
    short_description:
      "GST-ready invoices, reports, subscriptions, inventory sync, and payment records.",
    overview:
      "Fast, compliant billing software with GST-ready invoicing, tax reports, recurring subscriptions, inventory sync, and payment tracking.",
    cover_image: null,
    problems_addressed: [
      "Manual invoice errors and GST calculation mistakes",
      "Delayed payment follow-ups",
      "Unlinked billing and stock levels",
    ],
    approach:
      "Clean, auditable invoicing and tax reporting built around accurate financial calculations and exportable statements.",
    technologies: ["Invoices", "GST", "Reports"],
    key_features: [
      "GST-ready PDF invoices",
      "Subscription & recurring billing",
      "Tax & revenue reports",
      "Inventory & payment sync",
    ],
    development_process: [
      { step: "01", title: "Tax & Rule Setup", description: "Configure GST slabs and invoice formats." },
      { step: "02", title: "Invoicing Engine", description: "Build fast billing and customer ledgers." },
      { step: "03", title: "Reporting", description: "Add exportable tax and payment summaries." },
      { step: "04", title: "Deployment", description: "Go live with reliable backups." },
    ],
    is_published: true,
    display_order: 13,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "srv-custom-software",
    title: "Custom Software",
    slug: "custom-software",
    division: "technologies",
    short_description:
      "Tailored apps for your exact workflows, integrations, reporting, and scale needs.",
    overview:
      "Bespoke software applications engineered around your organization's exact business rules, integrations, reporting, and scalability requirements.",
    cover_image: null,
    problems_addressed: [
      "Forcing unique workflows into rigid SaaS tools",
      "Manual workarounds across legacy systems",
      "Security and compliance gaps in spreadsheets",
    ],
    approach:
      "Iterative engineering with full TypeScript/SQL ownership, automated testing, and clean documentation.",
    technologies: ["Custom", "Secure", "Scalable"],
    key_features: [
      "Tailored workflow automation",
      "Custom dashboards & reporting",
      "Role-based permissions",
      "Full source ownership",
    ],
    development_process: [
      { step: "01", title: "Requirements", description: "Document exact workflows and constraints." },
      { step: "02", title: "Architecture", description: "Design modular schemas and UI." },
      { step: "03", title: "Engineering", description: "Deliver milestones transparently." },
      { step: "04", title: "Handover", description: "Deploy with documentation and support." },
    ],
    is_published: true,
    display_order: 14,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "srv-api-development",
    title: "API Development",
    slug: "api-development",
    division: "technologies",
    short_description:
      "Secure integrations, third-party APIs, payment gateways, webhooks, and data sync.",
    overview:
      "Resilient REST and webhook APIs connecting payment gateways, third-party platforms, mobile apps, and internal services with strict validation.",
    cover_image: null,
    problems_addressed: [
      "Fragile point-to-point scripts breaking silently",
      "Unvalidated webhook payloads and auth gaps",
      "Slow or inconsistent data synchronization",
    ],
    approach:
      "Schema-validated endpoints, idempotent webhook handlers, rate-limiting, and clear API documentation.",
    technologies: ["REST", "Webhooks", "Integrations"],
    key_features: [
      "REST & GraphQL endpoints",
      "Payment & third-party integrations",
      "Verified webhook pipelines",
      "Structured error handling & logs",
    ],
    development_process: [
      { step: "01", title: "Contract Design", description: "Define endpoints, schemas, and auth." },
      { step: "02", title: "Implementation", description: "Build validated handlers and retries." },
      { step: "03", title: "Integration QA", description: "Test edge cases and failure recovery." },
      { step: "04", title: "Monitoring", description: "Track latency and error rates." },
    ],
    is_published: true,
    display_order: 15,
    created_at: NOW,
    updated_at: NOW,
  },
];

export const DEFAULT_INTERNSHIPS: Internship[] = [
  {
    id: "int-full-stack-development",
    title: "Full Stack Development",
    slug: "full-stack-development",
    category: "Technical",
    description:
      "Learn full-stack development through structured training, guided practice, and practical assignments suitable for students who want to build industry-ready web skills.",
    cover_image: "/images/full-stack.jpg",
    eligibility: "Students and beginners interested in web development",
    duration: "1 Month / 3 Months",
    mode: "Online, Offline",
    fees_label: "Online: ₹8,000 · Offline: ₹15,000",
    pricing_online: 8000,
    pricing_offline: 15000,
    certificate_included: true,
    technologies: ["HTML", "CSS", "JavaScript", "React", "Node.js", "MongoDB"],
    responsibilities: [
      "Build front-end interfaces",
      "Create backend APIs",
      "Work with databases",
      "Practice deployment basics",
    ],
    requirements: [
      "Basic computer skills",
      "Willingness to practice",
      "Stable internet access",
    ],
    outcomes: [
      "Create full-stack web projects",
      "Understand client-server architecture",
      "Improve coding confidence",
      "Build a solid portfolio base",
    ],
    sample_projects: [
      "Portfolio website",
      "E-commerce mini project",
      "Admin dashboard",
    ],
    faqs: [
      {
        question: "Is the fee the same for all courses?",
        answer:
          "Yes. The same pricing structure applies for the same duration and mode.",
      },
    ],
    application_process: [
      "Submit internship application form",
      "Select preferred track and Online/Offline mode",
      "Onboarding and mentor project kickoff",
    ],
    is_published: true,
    display_order: 1,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "int-ai-ml-engineer",
    title: "AI & ML Engineer",
    slug: "ai-ml-engineer",
    category: "Technical",
    description:
      "Gain practical understanding of AI and machine learning concepts through structured lessons, lab exercises, and guided projects.",
    cover_image: "/images/aiml.jpg",
    eligibility:
      "Students interested in AI, machine learning, and data-driven problem solving",
    duration: "1 Month / 3 Months",
    mode: "Online, Offline",
    fees_label: "Online: ₹8,000 · Offline: ₹15,000",
    pricing_online: 8000,
    pricing_offline: 15000,
    certificate_included: true,
    technologies: [
      "Python",
      "Machine Learning",
      "Data Handling",
      "AI Basics",
      "Model Building",
    ],
    responsibilities: [
      "Work with datasets",
      "Train basic models",
      "Understand AI workflows",
      "Document project steps",
    ],
    requirements: [
      "Basic Python knowledge",
      "Interest in AI",
      "Commitment to practice",
    ],
    outcomes: [
      "Understand ML workflows",
      "Train simple models",
      "Create AI-based demos",
      "Improve problem-solving skills",
    ],
    sample_projects: [
      "Prediction model",
      "Chatbot demo",
      "Image classification mini project",
    ],
    faqs: [
      {
        question: "Do I need advanced math?",
        answer: "No. The course starts from the basics and builds gradually.",
      },
    ],
    application_process: [
      "Submit internship application form",
      "Select preferred track and Online/Offline mode",
      "Onboarding and mentor project kickoff",
    ],
    is_published: true,
    display_order: 2,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "int-data-science",
    title: "Data Science",
    slug: "data-science",
    category: "Technical",
    description:
      "Learn the core concepts of data science through practical assignments and guided learning focused on data handling and analysis.",
    cover_image: "/images/data-science.jpg",
    eligibility:
      "Students interested in analytics, statistics, and data-driven insights",
    duration: "1 Month / 3 Months",
    mode: "Online, Offline",
    fees_label: "Online: ₹8,000 · Offline: ₹15,000",
    pricing_online: 8000,
    pricing_offline: 15000,
    certificate_included: true,
    technologies: ["Python", "Pandas", "NumPy", "Statistics", "Visualization"],
    responsibilities: [
      "Clean datasets",
      "Analyze data",
      "Build visual reports",
      "Practice data storytelling",
    ],
    requirements: [
      "Basic Python",
      "Analytical mindset",
      "Curiosity about data",
    ],
    outcomes: [
      "Analyze datasets confidently",
      "Create useful reports",
      "Use Python for data tasks",
      "Understand real-world data workflows",
    ],
    sample_projects: [
      "Sales data analysis",
      "Customer insights dashboard",
      "Data cleaning workflow",
    ],
    faqs: [
      {
        question: "Is this suitable for beginners?",
        answer:
          "Yes, the course is designed for students who are starting from scratch.",
      },
    ],
    application_process: [
      "Submit internship application form",
      "Select preferred track and Online/Offline mode",
      "Onboarding and mentor project kickoff",
    ],
    is_published: true,
    display_order: 3,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "int-data-analytics",
    title: "Data Analytics",
    slug: "data-analytics",
    category: "Technical",
    description:
      "Develop practical analytics skills through hands-on exercises in reporting, dashboards, and business metrics.",
    cover_image: "/images/data-analysis.jpg",
    eligibility:
      "Students who want to work with charts, reports, and business data",
    duration: "1 Month / 3 Months",
    mode: "Online, Offline",
    fees_label: "Online: ₹8,000 · Offline: ₹15,000",
    pricing_online: 8000,
    pricing_offline: 15000,
    certificate_included: true,
    technologies: ["Excel", "SQL", "Power BI", "Dashboards", "Reporting"],
    responsibilities: [
      "Create dashboards",
      "Summarize data",
      "Interpret metrics",
      "Prepare reports",
    ],
    requirements: [
      "Basic computer skills",
      "Interest in numbers",
      "Willingness to learn tools",
    ],
    outcomes: [
      "Build reporting skills",
      "Create dashboards",
      "Understand KPI analysis",
      "Present insights clearly",
    ],
    sample_projects: [
      "Business dashboard",
      "Sales report",
      "Marketing performance analysis",
    ],
    faqs: [
      {
        question: "Do I need coding experience?",
        answer:
          "No. The course focuses on practical analytics tools and workflows.",
      },
    ],
    application_process: [
      "Submit internship application form",
      "Select preferred track and Online/Offline mode",
      "Onboarding and mentor project kickoff",
    ],
    is_published: true,
    display_order: 4,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "int-cyber-security",
    title: "Cyber Security",
    slug: "cyber-security",
    category: "Technical",
    description:
      "Learn the fundamentals of cyber security, common threats, and safe digital practices through guided lessons and assignments.",
    cover_image: "/images/cybersecurity.jpg",
    eligibility:
      "Students interested in network, security, and digital safety",
    duration: "1 Month / 3 Months",
    mode: "Online, Offline",
    fees_label: "Online: ₹8,000 · Offline: ₹15,000",
    pricing_online: 8000,
    pricing_offline: 15000,
    certificate_included: true,
    technologies: [
      "Network Basics",
      "Security Fundamentals",
      "Threat Awareness",
      "Authentication",
      "Risk Basics",
    ],
    responsibilities: [
      "Understand security basics",
      "Practice safe workflows",
      "Review common risks",
      "Learn protection methods",
    ],
    requirements: [
      "Basic computer knowledge",
      "Curiosity about security",
      "Focus on practical learning",
    ],
    outcomes: [
      "Understand security concepts",
      "Recognize risks",
      "Apply safe practices",
      "Prepare for advanced security learning",
    ],
    sample_projects: [
      "Security checklist",
      "Threat analysis activity",
      "Safe browsing lab",
    ],
    faqs: [
      {
        question: "Is it beginner friendly?",
        answer:
          "Yes, the course begins with fundamentals and avoids unnecessary complexity.",
      },
    ],
    application_process: [
      "Submit internship application form",
      "Select preferred track and Online/Offline mode",
      "Onboarding and mentor project kickoff",
    ],
    is_published: true,
    display_order: 5,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "int-cloud-computing",
    title: "Cloud Computing",
    slug: "cloud-computing",
    category: "Technical",
    description:
      "Get introduced to cloud concepts, deployment basics, and practical platform usage in a beginner-friendly format.",
    cover_image: "/images/cc.jpg",
    eligibility:
      "Students interested in cloud platforms and modern infrastructure",
    duration: "1 Month / 3 Months",
    mode: "Online, Offline",
    fees_label: "Online: ₹8,000 · Offline: ₹15,000",
    pricing_online: 8000,
    pricing_offline: 15000,
    certificate_included: true,
    technologies: [
      "Cloud Basics",
      "Deployment",
      "Storage",
      "Virtualization",
      "Platforms",
    ],
    responsibilities: [
      "Understand cloud services",
      "Explore deployment options",
      "Work with cloud basics",
      "Practice simple use cases",
    ],
    requirements: [
      "Basic understanding of computers",
      "Willingness to learn",
      "Stable internet access",
    ],
    outcomes: [
      "Understand cloud concepts",
      "Explore deployment flow",
      "Build confidence for advanced courses",
      "Learn platform basics",
    ],
    sample_projects: [
      "Cloud-hosted demo",
      "Storage setup practice",
      "Basic deployment task",
    ],
    faqs: [
      {
        question: "Will I need prior cloud experience?",
        answer: "No. The course is beginner suitable.",
      },
    ],
    application_process: [
      "Submit internship application form",
      "Select preferred track and Online/Offline mode",
      "Onboarding and mentor project kickoff",
    ],
    is_published: true,
    display_order: 6,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "int-power-bi",
    title: "Power BI",
    slug: "power-bi",
    category: "Technical",
    description:
      "Learn how to create interactive dashboards and professional reports using Power BI with guided practice.",
    cover_image: "/images/powerbi.jpg",
    eligibility:
      "Students interested in data visualization and business reports",
    duration: "1 Month / 3 Months",
    mode: "Online, Offline",
    fees_label: "Online: ₹8,000 · Offline: ₹15,000",
    pricing_online: 8000,
    pricing_offline: 15000,
    certificate_included: true,
    technologies: ["Power BI", "Data Modeling", "Dashboards", "Visuals", "Reports"],
    responsibilities: [
      "Import datasets",
      "Build visuals",
      "Create dashboards",
      "Present insights",
    ],
    requirements: [
      "Basic Excel or data awareness",
      "Interest in reporting",
      "Practice mindset",
    ],
    outcomes: [
      "Create Power BI dashboards",
      "Understand report design",
      "Present data clearly",
      "Use analytics tools confidently",
    ],
    sample_projects: [
      "Sales dashboard",
      "Performance report",
      "Interactive KPI board",
    ],
    faqs: [
      {
        question: "Can I learn Power BI without prior BI experience?",
        answer: "Yes, the course is introduced step by step.",
      },
    ],
    application_process: [
      "Submit internship application form",
      "Select preferred track and Online/Offline mode",
      "Onboarding and mentor project kickoff",
    ],
    is_published: true,
    display_order: 7,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "int-python-for-data-science",
    title: "Python for Data Science",
    slug: "python-for-data-science",
    category: "Technical",
    description:
      "Build practical Python skills for data science tasks such as cleaning datasets, analyzing values, and creating simple visualizations.",
    cover_image: "/images/python-data-science.jpg",
    eligibility:
      "Students who want to use Python for data handling and analysis",
    duration: "1 Month / 3 Months",
    mode: "Online, Offline",
    fees_label: "Online: ₹8,000 · Offline: ₹15,000",
    pricing_online: 8000,
    pricing_offline: 15000,
    certificate_included: true,
    technologies: ["Python", "Data Handling", "NumPy", "Pandas", "Visualization"],
    responsibilities: [
      "Write Python scripts",
      "Work with datasets",
      "Analyze data",
      "Create simple plots",
    ],
    requirements: [
      "Basic Python interest",
      "Willingness to practice",
      "Computer access",
    ],
    outcomes: [
      "Use Python for data tasks",
      "Handle datasets confidently",
      "Create visual reports",
      "Prepare for advanced analytics learning",
    ],
    sample_projects: [
      "CSV analysis",
      "Data cleaning exercise",
      "Visualization mini project",
    ],
    faqs: [
      {
        question: "Do I need prior programming knowledge?",
        answer:
          "Basic familiarity is helpful, but the course is beginner friendly.",
      },
    ],
    application_process: [
      "Submit internship application form",
      "Select preferred track and Online/Offline mode",
      "Onboarding and mentor project kickoff",
    ],
    is_published: true,
    display_order: 8,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "int-backend-development",
    title: "Backend Development",
    slug: "backend-development",
    category: "Technical",
    description:
      "Learn how backend systems work, including APIs, databases, and application logic, through guided training and simple projects.",
    cover_image: "/images/backend.jpg",
    eligibility:
      "Students interested in server-side development and application logic",
    duration: "1 Month / 3 Months",
    mode: "Online, Offline",
    fees_label: "Online: ₹8,000 · Offline: ₹15,000",
    pricing_online: 8000,
    pricing_offline: 15000,
    certificate_included: true,
    technologies: ["Node.js", "APIs", "Databases", "Authentication", "Logic Building"],
    responsibilities: [
      "Build APIs",
      "Work with databases",
      "Handle app logic",
      "Practice basic authentication",
    ],
    requirements: [
      "Basic programming skills",
      "Problem-solving mindset",
      "Internet access",
    ],
    outcomes: [
      "Understand backend architecture",
      "Build APIs",
      "Work with data storage",
      "Create functional server-side features",
    ],
    sample_projects: ["REST API project", "Auth flow demo", "CRUD application"],
    faqs: [
      {
        question: "Do I need full-stack experience?",
        answer:
          "No. The course is structured for students who are starting with backend development.",
      },
    ],
    application_process: [
      "Submit internship application form",
      "Select preferred track and Online/Offline mode",
      "Onboarding and mentor project kickoff",
    ],
    is_published: true,
    display_order: 9,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "int-frontend-development",
    title: "Frontend Development",
    slug: "frontend-development",
    category: "Technical",
    description:
      "Learn frontend development with guided lessons, modern techniques, and practical web design exercises suitable for beginners and students.",
    cover_image: "/images/frontend.jpg",
    eligibility: "Students who want to build modern web interfaces",
    duration: "1 Month / 3 Months",
    mode: "Online, Offline",
    fees_label: "Online: ₹8,000 · Offline: ₹15,000",
    pricing_online: 8000,
    pricing_offline: 15000,
    certificate_included: true,
    technologies: ["HTML", "CSS", "JavaScript", "React", "Responsive Design"],
    responsibilities: [
      "Build user interfaces",
      "Style web pages",
      "Practice responsive design",
      "Work with basic interactivity",
    ],
    requirements: [
      "Basic computer knowledge",
      "Interest in web design",
      "Consistency in practice",
    ],
    outcomes: [
      "Create responsive web pages",
      "Build interactive UI",
      "Improve frontend confidence",
      "Prepare for advanced web development",
    ],
    sample_projects: [
      "Landing page",
      "Portfolio website",
      "Interactive UI demo",
    ],
    faqs: [
      {
        question: "Is it suitable for beginners?",
        answer:
          "Yes, the course starts from fundamentals and builds gradually.",
      },
    ],
    application_process: [
      "Submit internship application form",
      "Select preferred track and Online/Offline mode",
      "Onboarding and mentor project kickoff",
    ],
    is_published: true,
    display_order: 10,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "int-mobile-app-development",
    title: "Mobile App Development",
    slug: "mobile-app-development",
    category: "Technical",
    description:
      "Learn the basics of mobile app development through practical lessons focused on app UI, logic, and a simple development workflow.",
    cover_image: "/images/mobile-app.jpg",
    eligibility: "Students interested in building mobile applications",
    duration: "1 Month / 3 Months",
    mode: "Online, Offline",
    fees_label: "Online: ₹8,000 · Offline: ₹15,000",
    pricing_online: 8000,
    pricing_offline: 15000,
    certificate_included: true,
    technologies: ["Flutter", "Dart", "UI Design", "App Logic", "Mobile Basics"],
    responsibilities: [
      "Design app screens",
      "Build app logic",
      "Practice mobile UI flows",
      "Learn app structure",
    ],
    requirements: [
      "Basic programming interest",
      "Willingness to practice",
      "Computer access",
    ],
    outcomes: [
      "Build simple mobile apps",
      "Understand app flow",
      "Practice app design",
      "Prepare for advanced mobile learning",
    ],
    sample_projects: ["To-do app", "Quiz app", "Basic mobile UI project"],
    faqs: [
      {
        question: "Do I need app development experience?",
        answer:
          "No. The course is designed for students who are starting fresh.",
      },
    ],
    application_process: [
      "Submit internship application form",
      "Select preferred track and Online/Offline mode",
      "Onboarding and mentor project kickoff",
    ],
    is_published: true,
    display_order: 11,
    created_at: NOW,
    updated_at: NOW,
  },
];

// Courses catalog synchronized 1-to-1 with the 11 migrated internship/course tracks
export const DEFAULT_COURSES: Course[] = DEFAULT_INTERNSHIPS.map((track) => ({
  id: `crs-${track.slug}`,
  title: track.title,
  slug: track.slug,
  description: track.description,
  cover_image: track.cover_image,
  syllabus: [
    {
      module: "Core Responsibilities & Practical Exercises",
      topics: track.responsibilities ?? [],
    },
    {
      module: "Guided Mini Projects",
      topics: track.sample_projects ?? [],
    },
    {
      module: "Skills Covered",
      topics: track.technologies,
    },
  ],
  technologies: track.technologies,
  duration: track.duration,
  mode: track.mode,
  eligibility: track.eligibility,
  fee: track.fees_label ?? "Online: ₹8,000 · Offline: ₹15,000",
  learning_outcomes: track.outcomes ?? [],
  is_published: true,
  display_order: track.display_order,
  created_at: NOW,
  updated_at: NOW,
}));

export const DEFAULT_TRAINING_PROGRAMS: TrainingProgram[] = [
  {
    id: "trn-full-stack-web",
    title: "Full Stack Web Development",
    slug: "full-stack-web-development",
    duration: "16 weeks",
    fees: "Affordable cohort pricing",
    certification: "Industry certificate",
    projects: "5+ live projects",
    trainer: "Senior MERN/Next.js Mentor",
    description:
      "End-to-end training covering React, Next.js, Node.js, databases, deployment workflows, and mentor-reviewed portfolio projects.",
    technologies: ["React", "Next.js", "Node.js", "TypeScript", "PostgreSQL"],
    cover_image: "/images/full-stack.jpg",
    is_published: true,
    display_order: 1,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "trn-react-nextjs-mastery",
    title: "React & Next.js Mastery",
    slug: "react-nextjs-mastery",
    duration: "8 weeks",
    fees: "Student-friendly",
    certification: "Completion + project certificate",
    projects: "3 portfolio apps",
    trainer: "Frontend Architect",
    description:
      "Focused frontend engineering cohort covering component architecture, App Router, responsive UI systems, and production deployment.",
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    cover_image: "/images/frontend.jpg",
    is_published: true,
    display_order: 2,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "trn-ai-cloud-flutter",
    title: "AI, Cloud & Flutter Bootcamp",
    slug: "ai-cloud-flutter-bootcamp",
    duration: "10 weeks",
    fees: "Cohort pricing",
    certification: "Verified certificate",
    projects: "Capstone included",
    trainer: "AI/Cloud/Mobile Experts",
    description:
      "Multi-disciplinary bootcamp spanning applied AI workflows, cloud deployment, and cross-platform Flutter app engineering.",
    technologies: ["Python", "AI/ML", "Cloud", "Flutter", "Dart"],
    cover_image: "/images/aiml.jpg",
    is_published: true,
    display_order: 3,
    created_at: NOW,
    updated_at: NOW,
  },
];

export const DEFAULT_PROJECTS: Project[] = [
  {
    id: "prj-ai-career-mentor",
    title: "AI Career Mentor",
    slug: "ai-career-mentor",
    category: "AI",
    summary:
      "An intelligent assistant that guides students with roadmap, resume feedback, and interview prep.",
    description:
      "An intelligent assistant that guides students with roadmap planning, structured resume feedback, and interactive interview preparation.",
    cover_image: "/images/aiml.jpg",
    technologies: ["Next.js", "Firebase", "AI"],
    challenges:
      "Helping students identify structured next steps across fragmented career resources.",
    solutions:
      "Guided roadmap generation paired with actionable resume and interview feedback workflows.",
    key_features: [
      "Personalized career roadmaps",
      "Structured resume feedback",
      "Interview preparation workflows",
    ],
    demo_url: null,
    github_url: null,
    impact: "2x faster student guidance",
    is_reference_blueprint: false,
    is_published: true,
    display_order: 1,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "prj-hospital-flow-erp",
    title: "Hospital Flow ERP",
    slug: "hospital-flow-erp",
    category: "Healthcare",
    summary:
      "Patient appointments, records, pharmacy, billing, and analytics for clinics.",
    description:
      "Integrated healthcare ERP unifying patient appointments, clinical records, pharmacy inventory, billing, and clinic analytics.",
    cover_image: null,
    technologies: ["React", "Cloud", "Firestore"],
    challenges:
      "Eliminating manual coordination bottlenecks across clinic front-desk, pharmacy, and billing teams.",
    solutions:
      "Unified cloud-backed clinical dashboard connecting appointments, records, and billing.",
    key_features: [
      "Patient appointment scheduling",
      "Medical records & pharmacy sync",
      "Clinic billing & analytics",
    ],
    demo_url: null,
    github_url: null,
    impact: "40% less manual work",
    is_reference_blueprint: false,
    is_published: true,
    display_order: 2,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "prj-college-smart-portal",
    title: "College Smart Portal",
    slug: "college-smart-portal",
    category: "Education",
    summary:
      "Admissions, internships, attendance, certificates, and student dashboards.",
    description:
      "Campus operations platform streamlining admissions, internship tracking, attendance logs, certificate issuance, and student dashboards.",
    cover_image: null,
    technologies: ["Next.js", "Firebase Auth", "Storage"],
    challenges:
      "Unifying admissions, attendance, and certificate workflows into a single student portal.",
    solutions:
      "Role-based student and administrator dashboards with centralized storage.",
    key_features: [
      "Admissions & attendance management",
      "Internship & certificate tracking",
      "Student self-service dashboard",
    ],
    demo_url: null,
    github_url: null,
    impact: "Unified student operations",
    is_reference_blueprint: false,
    is_published: true,
    display_order: 3,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "prj-inventory-command-center",
    title: "Inventory Command Center",
    slug: "inventory-command-center",
    category: "Inventory",
    summary:
      "Stock tracking, alerts, purchase workflows, barcode support, and billing sync.",
    description:
      "Real-time inventory control system providing stock tracking, automated alerts, purchase workflows, barcode support, and billing synchronization.",
    cover_image: null,
    technologies: ["React", "Firebase", "Charts"],
    challenges:
      "Preventing stock discrepancies and delayed reorders across warehouse and billing teams.",
    solutions:
      "Real-time stock alerts, barcode-ready item tracking, and visual inventory analytics.",
    key_features: [
      "Barcode-ready stock tracking",
      "Low-stock alerts & purchase workflows",
      "Billing synchronization & charts",
    ],
    demo_url: null,
    github_url: null,
    impact: "Real-time inventory clarity",
    is_reference_blueprint: false,
    is_published: true,
    display_order: 4,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "prj-sales-crm-pro",
    title: "Sales CRM Pro",
    slug: "sales-crm-pro",
    category: "CRM",
    summary:
      "Lead pipeline, reminders, role-based dashboards, exports, and analytics.",
    description:
      "Sales CRM platform featuring structured lead pipelines, follow-up reminders, role-based dashboards, CSV exports, and sales analytics.",
    cover_image: null,
    technologies: ["Next.js", "Firestore", "CSV"],
    challenges:
      "Giving growing sales teams clear pipeline visibility without bloated enterprise complexity.",
    solutions:
      "Focused pipeline stages, automated reminders, and role-based analytics with CSV export.",
    key_features: [
      "Visual lead pipeline",
      "Follow-up reminders",
      "Role-based dashboards & CSV export",
    ],
    demo_url: null,
    github_url: null,
    impact: "Improved sales visibility",
    is_reference_blueprint: false,
    is_published: true,
    display_order: 5,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "prj-fintech-billing-suite",
    title: "FinTech Billing Suite",
    slug: "fintech-billing-suite",
    category: "Finance",
    summary:
      "Invoices, subscriptions, tax reports, customer records, and payment tracking.",
    description:
      "Billing and financial operations web suite for invoices, recurring subscriptions, tax reports, customer records, and payment status tracking.",
    cover_image: null,
    technologies: ["Web App", "Cloud", "Security"],
    challenges:
      "Accelerating billing cycles while maintaining accurate tax reports and payment records.",
    solutions:
      "Automated invoice generation, subscription tracking, and secure customer ledger workflows.",
    key_features: [
      "Invoice & subscription management",
      "Tax & revenue reporting",
      "Customer records & payment tracking",
    ],
    demo_url: null,
    github_url: null,
    impact: "Faster billing cycles",
    is_reference_blueprint: false,
    is_published: true,
    display_order: 6,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "prj-learning-mobile-app",
    title: "Learning Mobile App",
    slug: "learning-mobile-app",
    category: "Mobile Apps",
    summary:
      "Flutter learning app with courses, quizzes, progress, and certificates.",
    description:
      "Cross-platform Flutter learning mobile application offering structured courses, interactive quizzes, progress tracking, and completion certificates.",
    cover_image: "/images/mobile-app.jpg",
    technologies: ["Flutter", "Firebase", "Android"],
    challenges:
      "Delivering an engaging, mobile-first learning experience with real-time progress sync.",
    solutions:
      "Smooth Flutter UI paired with structured course modules, quizzes, and certificate tracking.",
    key_features: [
      "Course modules & video/lesson view",
      "Interactive quizzes & progress tracking",
      "Digital certificates",
    ],
    demo_url: null,
    github_url: null,
    impact: "Mobile-first education",
    is_reference_blueprint: false,
    is_published: true,
    display_order: 7,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "prj-founder-landing-os",
    title: "Founder Landing OS",
    slug: "founder-landing-os",
    category: "Web Apps",
    summary:
      "Premium startup website, CMS, blog, newsletter, and analytics stack.",
    description:
      "Launch-ready startup web platform combining a high-conversion corporate website, CMS-managed pages, blog, newsletter capture, and analytics.",
    cover_image: null,
    technologies: ["Next.js", "SEO", "Analytics"],
    challenges:
      "Helping founders ship a polished web presence with CMS and SEO in days instead of months.",
    solutions:
      "Modular Next.js architecture with built-in SEO, blog workflows, and analytics integration.",
    key_features: [
      "SEO-engineered landing system",
      "CMS & blog workflows",
      "Newsletter & analytics stack",
    ],
    demo_url: null,
    github_url: null,
    impact: "Launch-ready in days",
    is_reference_blueprint: false,
    is_published: true,
    display_order: 8,
    created_at: NOW,
    updated_at: NOW,
  },
];

export const DEFAULT_JOBS: Job[] = [
  {
    id: "job-software-developer",
    title: "Software Developer",
    slug: "software-developer",
    category: "Engineering",
    employment_type: "Full-time",
    location: "Hybrid",
    experience: "0-2 years",
    description:
      "Build production web platforms, APIs, and business software systems with our engineering team.",
    responsibilities: [
      "Develop reliable full-stack features and REST APIs",
      "Collaborate on architecture, database schemas, and testing",
      "Ship clean, maintainable code in an agile product studio",
    ],
    qualifications: [
      "0-2 years of experience or strong project portfolio",
      "Solid understanding of JavaScript/TypeScript, databases, and Git",
    ],
    skills: ["TypeScript", "React", "Next.js", "Node.js", "SQL"],
    is_published: true,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "job-react-developer",
    title: "React Developer",
    slug: "react-developer",
    category: "Frontend",
    employment_type: "Full-time",
    location: "Remote/Hybrid",
    experience: "0-2 years",
    description:
      "Craft responsive, high-performance user interfaces and dashboards using React and Next.js.",
    responsibilities: [
      "Build reusable UI components and interactive dashboards",
      "Optimize Core Web Vitals, accessibility, and responsiveness",
      "Integrate frontend applications with backend APIs",
    ],
    qualifications: [
      "0-2 years experience with React and modern CSS/Tailwind",
      "Attention to UI detail and clean component state management",
    ],
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    is_published: true,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "job-intern",
    title: "Intern",
    slug: "intern",
    category: "Internship",
    employment_type: "Internship",
    location: "Online/Offline",
    experience: "Freshers",
    description:
      "Join our mentor-led internship program to work on practical tasks, live projects, and real engineering workflows.",
    responsibilities: [
      "Complete structured weekly engineering assignments",
      "Collaborate with mentors through code reviews",
      "Deliver portfolio-ready capstone modules",
    ],
    qualifications: [
      "Students and freshers eager to learn and build",
      "Basic programming or design familiarity",
    ],
    skills: ["HTML/CSS", "JavaScript", "Python", "Git"],
    is_published: true,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "job-ui-designer",
    title: "UI Designer",
    slug: "ui-designer",
    category: "Design",
    employment_type: "Contract",
    location: "Remote",
    experience: "Portfolio required",
    description:
      "Design clean corporate web interfaces, component systems, and mobile product prototypes.",
    responsibilities: [
      "Create wireframes, design systems, and high-fidelity Figma mockups",
      "Collaborate closely with frontend engineers on responsive polish",
      "Maintain visual consistency across products",
    ],
    qualifications: [
      "Strong UI/UX design portfolio demonstrating web and mobile work",
      "Proficiency in Figma and modern design system practices",
    ],
    skills: ["Figma", "Design Systems", "UI/UX", "Prototyping"],
    is_published: true,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "job-python-developer",
    title: "Python Developer",
    slug: "python-developer",
    category: "Backend & AI",
    employment_type: "Full-time",
    location: "Hybrid",
    experience: "0-2 years",
    description:
      "Develop backend automation services, data pipelines, and applied AI workflows in Python.",
    responsibilities: [
      "Write clean, well-tested Python APIs and data processing scripts",
      "Work with ML/AI workflows and relational databases",
      "Support automation and analytics initiatives",
    ],
    qualifications: [
      "0-2 years experience in Python backend or data engineering",
      "Familiarity with APIs, SQL, and data libraries",
    ],
    skills: ["Python", "FastAPI", "Pandas", "SQL", "AI/ML"],
    is_published: true,
    created_at: NOW,
    updated_at: NOW,
  },
];

export const DEFAULT_BLOG_POSTS: BlogPost[] = [
  {
    id: "post-career-roadmap-2026",
    title: "The 2026 Software Career Roadmap for Students",
    slug: "career-roadmap-for-students",
    category: "Career",
    excerpt:
      "A practical roadmap covering frontend, backend, AI, cloud, internships, and portfolio strategy.",
    content:
      "Breaking into software engineering in 2026 requires more than watching video tutorials. Employers look for builders who can take an idea from requirements and database modeling to a deployed, tested application.\n\n1. Master One Core Stack Deeply: Start with HTML, CSS, JavaScript/TypeScript, and React or Next.js on the frontend paired with Node.js or Python and a relational database like PostgreSQL.\n\n2. Learn Cloud & Version Control Early: Use Git branches, clean commit messages, environment variables, and real cloud deployments for every project.\n\n3. Gain Applied AI & Data Literacy: Understand how APIs, structured prompts, and data pipelines fit into modern software products.\n\n4. Complete Mentor-Led Internships & Live Projects: Real code reviews and portfolio case studies bridge the gap between classroom syntax and industry readiness.",
    cover_image: null,
    author_name: "GrowMore EdTechnologies Editorial",
    read_time: "6 min",
    is_published: true,
    published_at: NOW,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "post-firebase-for-startups",
    title: "Why Firebase is Powerful for Startup MVPs",
    slug: "firebase-for-startups",
    category: "Cloud",
    excerpt:
      "How authentication, Firestore, storage, analytics, and hosting accelerate product launches.",
    content:
      "For early-stage startups validating an MVP under tight timelines, reducing infrastructure boilerplate is critical. Managed Backend-as-a-Service platforms such as Firebase allow small teams to ship authentication, real-time document sync, file storage, hosting, and analytics rapidly.\n\nKey reasons teams choose Firebase for early validation:\n- Fast authentication onboarding with email/password and OAuth providers.\n- Real-time Firestore listeners for collaborative dashboards and mobile apps.\n- Managed hosting and cloud storage that scale automatically during early traffic spikes.\n\nAs products mature into complex multi-tenant SaaS or relational enterprise platforms, teams can pair or evolve these patterns into SQL-backed architectures with strict Row Level Security.",
    cover_image: null,
    author_name: "GrowMore EdTechnologies Editorial",
    read_time: "5 min",
    is_published: true,
    published_at: NOW,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "post-premium-developer-portfolio",
    title: "How to Build a Premium Developer Portfolio",
    slug: "build-a-premium-portfolio",
    category: "Training",
    excerpt:
      "Showcase live projects, case studies, GitHub, certificates, and measurable outcomes.",
    content:
      "A strong developer portfolio proves what you can build in minutes. Rather than listing ten half-finished clones, focus on three well-documented projects.\n\nWhat makes a portfolio stand out:\n- Live Deployments: Every flagship project should have a working URL alongside clean README documentation on GitHub.\n- Architectural Case Studies: Explain the problem, technology choices, challenges solved, and measurable impact.\n- Verified Certificates & Internship Experience: Highlight structured mentorship, team collaboration, and production-style deliverables.",
    cover_image: null,
    author_name: "GrowMore EdTechnologies Editorial",
    read_time: "4 min",
    is_published: true,
    published_at: NOW,
    created_at: NOW,
    updated_at: NOW,
  },
];

export const DEFAULT_HOMEPAGE_STATS = [
  { label: "Students Trained", value: "500+" },
  { label: "Projects Completed", value: "100+" },
  { label: "Business Clients", value: "50+" },
  { label: "Placement Support", value: "95%" },
];

export interface CompanyProfileSetting {
  name: string;
  tagline: string;
  hero_headline: string;
  hero_subtext: string;
  about_heading: string;
  about_overview: string;
  mission: string;
  vision: string;
  why_choose_us: string;
  contact_heading: string;
  contact_intro: string;
  address: string;
  phone: string;
  email: string;
  google_maps_url: string;
  stats: { label: string; value: string }[];
}

export const DEFAULT_COMPANY_PROFILE: CompanyProfileSetting = {
  name: "GROWMORE EDTECHNOLOGIES",
  tagline: "GROW WITH GROWMORE",
  hero_headline: "Learn.\nBuild.\nInnovate.\nGrow with GrowMore Technologies.",
  hero_subtext:
    "Helping students and businesses transform ideas into real-world software solutions through innovation, internships, and technology.",
  about_heading: "A product studio and career platform built for the next generation.",
  about_overview:
    "GrowMore EdTechnologies combines software development, AI innovation, cloud-first engineering, student internships, professional training, and industry project execution under one unified brand.",
  mission:
    "Make real-world software engineering, AI, and digital product delivery accessible to students, startups, and growing businesses.",
  vision:
    "Become a trusted innovation partner and career launchpad where learning directly converts into employable industry outcomes.",
  why_choose_us:
    "Premium delivery, mentor-led learning, Supabase-ready platforms, transparent communication, and measurable business outcomes.",
  contact_heading: "Let’s build your software, training roadmap, or internship journey.",
  contact_intro:
    "Tell us about your business product, student career goal, internship interest, or digital transformation requirement. Messages are securely stored in Supabase.",
  address:
    "L-194, Venkatapura, Santhosapuram, Sector 6, HSR Layout, Bengaluru, Karnataka 560102",
  phone: "7975391823",
  email: "hr.growmoreedtechnologies@gmail.com",
  google_maps_url: "https://maps.app.goo.gl/nQostTJ6knX8ZnMS6?g_st=iw",
  stats: DEFAULT_HOMEPAGE_STATS,
};

export const DEFAULT_TIMELINE = [
  {
    year: "2021",
    badge: "21",
    title: "Foundation",
    description:
      "Started with a mission to bridge college learning and industry delivery.",
  },
  {
    year: "2022",
    badge: "22",
    title: "Product Studio",
    description:
      "Delivered custom web, mobile, CRM, ERP, and billing systems for businesses.",
  },
  {
    year: "2023",
    badge: "23",
    title: "Talent Platform",
    description:
      "Expanded internships, training cohorts, live projects, and career mentorship.",
  },
  {
    year: "2024+",
    badge: "24+",
    title: "AI-first Growth",
    description:
      "Launched AI, cloud, automation, analytics, and digital transformation solutions.",
  },
];

export const DEFAULT_ACHIEVEMENTS = [
  "Built production-grade SaaS, ERP, CRM, healthcare, education, and mobile products.",
  "Mentored students through real-world software delivery workflows.",
  "Created internship programs with mentorship, certificates, and industry projects.",
  "Supported startups and SMEs with cloud, AI, automation, and digital transformation.",
];

export const DEFAULT_INTERNSHIP_FAQS = [
  {
    question: "Do internships include certificates?",
    answer:
      "Yes. Certificates are issued after completion, attendance, tasks, and project evaluation.",
  },
  {
    question: "Are live projects included?",
    answer:
      "Yes. Every track is designed around practical tasks, portfolio projects, and mentor reviews.",
  },
  {
    question: "Can I choose online, offline, or hybrid?",
    answer:
      "Yes. Availability depends on cohort, mentor schedule, and selected internship track.",
  },
  {
    question: "Is stipend guaranteed?",
    answer:
      "Stipends are performance, role, and project based, and are communicated during selection.",
  },
];

export const DEFAULT_TESTIMONIALS = [
  {
    name: "Aarav Sharma",
    role: "Frontend Intern",
    quote:
      "GrowMore helped me move from tutorials to real deployment. My portfolio finally looked professional.",
    placement: "Placed at Product Studio",
    package: "4.8 LPA",
  },
  {
    name: "Meera Patel",
    role: "AI Trainee",
    quote:
      "The mentors gave clear tasks, reviewed my work, and helped me build an AI project I can explain confidently.",
    placement: "Analytics Associate",
    package: "5.2 LPA",
  },
  {
    name: "Kiran Reddy",
    role: "Business Client",
    quote:
      "Their team delivered our CRM with a premium interface and practical automation. Communication was excellent.",
    placement: "SME Founder",
    package: "Client Success",
  },
];
