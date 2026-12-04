-- GROWMORE EDTECHNOLOGIES - Migrated Seed Data
-- Run after 0001_initial_schema.sql, 0002_storage_buckets.sql, and 0003_content_migration.sql

-- ============================================================
-- 1. SITE SETTINGS (Editable via Admin Dashboard)
-- ============================================================
INSERT INTO public.site_settings (key, value) VALUES
  (
    'company_profile',
    '{
      "name": "GROWMORE EDTECHNOLOGIES",
      "tagline": "GROW WITH GROWMORE",
      "hero_headline": "Learn.\nBuild.\nInnovate.\nGrow with GrowMore Technologies.",
      "hero_subtext": "Helping students and businesses transform ideas into real-world software solutions through innovation, internships, and technology.",
      "about_heading": "A product studio and career platform built for the next generation.",
      "about_overview": "GrowMore EdTechnologies combines software development, AI innovation, cloud-first engineering, student internships, professional training, and industry project execution under one unified brand.",
      "mission": "Make real-world software engineering, AI, and digital product delivery accessible to students, startups, and growing businesses.",
      "vision": "Become a trusted innovation partner and career launchpad where learning directly converts into employable industry outcomes.",
      "why_choose_us": "Premium delivery, mentor-led learning, Supabase-ready platforms, transparent communication, and measurable business outcomes.",
      "contact_heading": "Let''s build your software, training roadmap, or internship journey.",
      "contact_intro": "Tell us about your business product, student career goal, internship interest, or digital transformation requirement. Messages are securely stored in Supabase.",
      "address": "L-194, Venkatapura, Santhosapuram, Sector 6, HSR Layout, Bengaluru, Karnataka 560102",
      "phone": "7975391823",
      "email": "hr.growmoreedtechnologies@gmail.com",
      "google_maps_url": "https://maps.app.goo.gl/nQostTJ6knX8ZnMS6?g_st=iw",
      "stats": [
        {"label": "Students Trained", "value": "500+"},
        {"label": "Projects Completed", "value": "100+"},
        {"label": "Business Clients", "value": "50+"},
        {"label": "Placement Support", "value": "95%"}
      ]
    }'::jsonb
  )
ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;

-- ============================================================
-- 2. SERVICES (All 15 Migrated Services)
-- ============================================================
INSERT INTO public.services (title, slug, division, short_description, overview, technologies, display_order) VALUES
  ('Web Development', 'web-development', 'technologies', 'High-performance websites, portals, dashboards, and SaaS platforms with modern stacks.', 'High-performance websites, portals, dashboards, and SaaS platforms engineered with Next.js, React, TypeScript, and SEO-first architecture.', '["Next.js", "React", "SEO"]'::jsonb, 1),
  ('Mobile App Development', 'mobile-app-development', 'technologies', 'Android, iOS, Flutter, and cross-platform apps with delightful experiences.', 'Android, iOS, Flutter, and cross-platform mobile applications crafted for smooth performance and secure backend integration.', '["Flutter", "Android", "Firebase"]'::jsonb, 2),
  ('AI Development', 'ai-development', 'technologies', 'AI assistants, automation workflows, ML prototypes, and intelligent business tools.', 'Applied AI assistants, automation workflows, machine learning prototypes, and intelligent business tools built for measurable operational impact.', '["ML", "Automation", "Chatbots"]'::jsonb, 3),
  ('Cloud Services', 'cloud-services', 'technologies', 'Cloud architecture, deployments, serverless apps, storage, security, and monitoring.', 'Cloud architecture, deployments, serverless applications, storage, security hardening, and observability across modern cloud platforms.', '["Firebase", "AWS", "DevOps"]'::jsonb, 4),
  ('SaaS Development', 'saas-development', 'technologies', 'Subscription products, multi-tenant systems, analytics, billing, and admin workflows.', 'End-to-end SaaS engineering for subscription products, multi-tenant data isolation, analytics dashboards, billing, and admin operations.', '["B2B", "Analytics", "Scale"]'::jsonb, 5),
  ('UI UX Design', 'ui-ux-design', 'technologies', 'Premium interfaces, research, design systems, prototypes, and conversion-focused UX.', 'Premium digital interfaces, user research, reusable design systems, interactive prototypes, and conversion-focused product experiences.', '["Figma", "Design Systems", "UX"]'::jsonb, 6),
  ('E-Commerce', 'e-commerce', 'technologies', 'Online stores, inventory, payments, order workflows, and customer engagement.', 'Conversion-focused online stores featuring catalog management, inventory sync, secure payment gateways, and order tracking workflows.', '["Payments", "Catalog", "Orders"]'::jsonb, 7),
  ('CRM Systems', 'crm-systems', 'digital', 'Lead management, sales pipelines, team dashboards, reminders, and reporting.', 'Tailored CRM systems for lead management, visual sales pipelines, role-based team dashboards, follow-up reminders, and conversion reporting.', '["Sales", "Leads", "Reports"]'::jsonb, 8),
  ('ERP Solutions', 'erp-solutions', 'digital', 'Operations, finance, HR, procurement, inventory, and workflow automation.', 'Integrated ERP platforms unifying operations, finance, HR, procurement, inventory, and departmental workflow automation.', '["Operations", "HR", "Finance"]'::jsonb, 9),
  ('Inventory Systems', 'inventory-systems', 'digital', 'Barcode-ready stock control, purchase, warehouse, alerts, and analytics systems.', 'Barcode-ready stock control systems with purchase workflows, multi-warehouse tracking, low-stock alerts, and billing synchronization.', '["Stock", "Warehouse", "Billing"]'::jsonb, 10),
  ('Hospital Management', 'hospital-management', 'digital', 'Patient, appointment, pharmacy, lab, billing, and admin software for clinics.', 'Comprehensive clinic and hospital management software covering patient records, appointment scheduling, pharmacy, lab workflows, and billing.', '["Healthcare", "Billing", "Records"]'::jsonb, 11),
  ('College Management', 'college-management', 'digital', 'Admissions, attendance, LMS, exams, certificates, and student dashboards.', 'Unified campus and academic platforms supporting admissions, attendance tracking, LMS modules, exams, certificates, and student dashboards.', '["LMS", "Students", "Certificates"]'::jsonb, 12),
  ('Billing Software', 'billing-software', 'digital', 'GST-ready invoices, reports, subscriptions, inventory sync, and payment records.', 'Fast, compliant billing software with GST-ready invoicing, tax reports, recurring subscriptions, inventory sync, and payment tracking.', '["Invoices", "GST", "Reports"]'::jsonb, 13),
  ('Custom Software', 'custom-software', 'technologies', 'Tailored apps for your exact workflows, integrations, reporting, and scale needs.', 'Bespoke software applications engineered around your organization''s exact business rules, integrations, reporting, and scalability requirements.', '["Custom", "Secure", "Scalable"]'::jsonb, 14),
  ('API Development', 'api-development', 'technologies', 'Secure integrations, third-party APIs, payment gateways, webhooks, and data sync.', 'Resilient REST and webhook APIs connecting payment gateways, third-party platforms, mobile apps, and internal services with strict validation.', '["REST", "Webhooks", "Integrations"]'::jsonb, 15)
ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  division = EXCLUDED.division,
  short_description = EXCLUDED.short_description,
  overview = EXCLUDED.overview,
  technologies = EXCLUDED.technologies,
  display_order = EXCLUDED.display_order;

-- ============================================================
-- 3. INTERNSHIPS & COURSES (All 11 Tracks with Original Pricing & FAQs)
-- ============================================================
INSERT INTO public.internships (title, slug, category, description, cover_image, eligibility, duration, mode, fees_label, pricing_online, pricing_offline, certificate_included, technologies, responsibilities, requirements, outcomes, sample_projects, faqs, display_order) VALUES
  ('Full Stack Development', 'full-stack-development', 'Technical', 'Learn full-stack development through structured training, guided practice, and practical assignments suitable for students who want to build industry-ready web skills.', '/images/full-stack.jpg', 'Students and beginners interested in web development', '1 Month / 3 Months', 'Online, Offline', 'Online: ₹8,000 · Offline: ₹15,000', 8000, 15000, true, '["HTML", "CSS", "JavaScript", "React", "Node.js", "MongoDB"]'::jsonb, '["Build front-end interfaces", "Create backend APIs", "Work with databases", "Practice deployment basics"]'::jsonb, '["Basic computer skills", "Willingness to practice", "Stable internet access"]'::jsonb, '["Create full-stack web projects", "Understand client-server architecture", "Improve coding confidence", "Build a solid portfolio base"]'::jsonb, '["Portfolio website", "E-commerce mini project", "Admin dashboard"]'::jsonb, '[{"question": "Is the fee the same for all courses?", "answer": "Yes. The same pricing structure applies for the same duration and mode."}]'::jsonb, 1),
  ('AI & ML Engineer', 'ai-ml-engineer', 'Technical', 'Gain practical understanding of AI and machine learning concepts through structured lessons, lab exercises, and guided projects.', '/images/aiml.jpg', 'Students interested in AI, machine learning, and data-driven problem solving', '1 Month / 3 Months', 'Online, Offline', 'Online: ₹8,000 · Offline: ₹15,000', 8000, 15000, true, '["Python", "Machine Learning", "Data Handling", "AI Basics", "Model Building"]'::jsonb, '["Work with datasets", "Train basic models", "Understand AI workflows", "Document project steps"]'::jsonb, '["Basic Python knowledge", "Interest in AI", "Commitment to practice"]'::jsonb, '["Understand ML workflows", "Train simple models", "Create AI-based demos", "Improve problem-solving skills"]'::jsonb, '["Prediction model", "Chatbot demo", "Image classification mini project"]'::jsonb, '[{"question": "Do I need advanced math?", "answer": "No. The course starts from the basics and builds gradually."}]'::jsonb, 2),
  ('Data Science', 'data-science', 'Technical', 'Learn the core concepts of data science through practical assignments and guided learning focused on data handling and analysis.', '/images/data-science.jpg', 'Students interested in analytics, statistics, and data-driven insights', '1 Month / 3 Months', 'Online, Offline', 'Online: ₹8,000 · Offline: ₹15,000', 8000, 15000, true, '["Python", "Pandas", "NumPy", "Statistics", "Visualization"]'::jsonb, '["Clean datasets", "Analyze data", "Build visual reports", "Practice data storytelling"]'::jsonb, '["Basic Python", "Analytical mindset", "Curiosity about data"]'::jsonb, '["Analyze datasets confidently", "Create useful reports", "Use Python for data tasks", "Understand real-world data workflows"]'::jsonb, '["Sales data analysis", "Customer insights dashboard", "Data cleaning workflow"]'::jsonb, '[{"question": "Is this suitable for beginners?", "answer": "Yes, the course is designed for students who are starting from scratch."}]'::jsonb, 3),
  ('Data Analytics', 'data-analytics', 'Technical', 'Develop practical analytics skills through hands-on exercises in reporting, dashboards, and business metrics.', '/images/data-analysis.jpg', 'Students who want to work with charts, reports, and business data', '1 Month / 3 Months', 'Online, Offline', 'Online: ₹8,000 · Offline: ₹15,000', 8000, 15000, true, '["Excel", "SQL", "Power BI", "Dashboards", "Reporting"]'::jsonb, '["Create dashboards", "Summarize data", "Interpret metrics", "Prepare reports"]'::jsonb, '["Basic computer skills", "Interest in numbers", "Willingness to learn tools"]'::jsonb, '["Build reporting skills", "Create dashboards", "Understand KPI analysis", "Present insights clearly"]'::jsonb, '["Business dashboard", "Sales report", "Marketing performance analysis"]'::jsonb, '[{"question": "Do I need coding experience?", "answer": "No. The course focuses on practical analytics tools and workflows."}]'::jsonb, 4),
  ('Cyber Security', 'cyber-security', 'Technical', 'Learn the fundamentals of cyber security, common threats, and safe digital practices through guided lessons and assignments.', '/images/cybersecurity.jpg', 'Students interested in network, security, and digital safety', '1 Month / 3 Months', 'Online, Offline', 'Online: ₹8,000 · Offline: ₹15,000', 8000, 15000, true, '["Network Basics", "Security Fundamentals", "Threat Awareness", "Authentication", "Risk Basics"]'::jsonb, '["Understand security basics", "Practice safe workflows", "Review common risks", "Learn protection methods"]'::jsonb, '["Basic computer knowledge", "Curiosity about security", "Focus on practical learning"]'::jsonb, '["Understand security concepts", "Recognize risks", "Apply safe practices", "Prepare for advanced security learning"]'::jsonb, '["Security checklist", "Threat analysis activity", "Safe browsing lab"]'::jsonb, '[{"question": "Is it beginner friendly?", "answer": "Yes, the course begins with fundamentals and avoids unnecessary complexity."}]'::jsonb, 5),
  ('Cloud Computing', 'cloud-computing', 'Technical', 'Get introduced to cloud concepts, deployment basics, and practical platform usage in a beginner-friendly format.', '/images/cc.jpg', 'Students interested in cloud platforms and modern infrastructure', '1 Month / 3 Months', 'Online, Offline', 'Online: ₹8,000 · Offline: ₹15,000', 8000, 15000, true, '["Cloud Basics", "Deployment", "Storage", "Virtualization", "Platforms"]'::jsonb, '["Understand cloud services", "Explore deployment options", "Work with cloud basics", "Practice simple use cases"]'::jsonb, '["Basic understanding of computers", "Willingness to learn", "Stable internet access"]'::jsonb, '["Understand cloud concepts", "Explore deployment flow", "Build confidence for advanced courses", "Learn platform basics"]'::jsonb, '["Cloud-hosted demo", "Storage setup practice", "Basic deployment task"]'::jsonb, '[{"question": "Will I need prior cloud experience?", "answer": "No. The course is beginner suitable."}]'::jsonb, 6),
  ('Power BI', 'power-bi', 'Technical', 'Learn how to create interactive dashboards and professional reports using Power BI with guided practice.', '/images/powerbi.jpg', 'Students interested in data visualization and business reports', '1 Month / 3 Months', 'Online, Offline', 'Online: ₹8,000 · Offline: ₹15,000', 8000, 15000, true, '["Power BI", "Data Modeling", "Dashboards", "Visuals", "Reports"]'::jsonb, '["Import datasets", "Build visuals", "Create dashboards", "Present insights"]'::jsonb, '["Basic Excel or data awareness", "Interest in reporting", "Practice mindset"]'::jsonb, '["Create Power BI dashboards", "Understand report design", "Present data clearly", "Use analytics tools confidently"]'::jsonb, '["Sales dashboard", "Performance report", "Interactive KPI board"]'::jsonb, '[{"question": "Can I learn Power BI without prior BI experience?", "answer": "Yes, the course is introduced step by step."}]'::jsonb, 7),
  ('Python for Data Science', 'python-for-data-science', 'Technical', 'Build practical Python skills for data science tasks such as cleaning datasets, analyzing values, and creating simple visualizations.', '/images/python-data-science.jpg', 'Students who want to use Python for data handling and analysis', '1 Month / 3 Months', 'Online, Offline', 'Online: ₹8,000 · Offline: ₹15,000', 8000, 15000, true, '["Python", "Data Handling", "NumPy", "Pandas", "Visualization"]'::jsonb, '["Write Python scripts", "Work with datasets", "Analyze data", "Create simple plots"]'::jsonb, '["Basic Python interest", "Willingness to practice", "Computer access"]'::jsonb, '["Use Python for data tasks", "Handle datasets confidently", "Create visual reports", "Prepare for advanced analytics learning"]'::jsonb, '["CSV analysis", "Data cleaning exercise", "Visualization mini project"]'::jsonb, '[{"question": "Do I need prior programming knowledge?", "answer": "Basic familiarity is helpful, but the course is beginner friendly."}]'::jsonb, 8),
  ('Backend Development', 'backend-development', 'Technical', 'Learn how backend systems work, including APIs, databases, and application logic, through guided training and simple projects.', '/images/backend.jpg', 'Students interested in server-side development and application logic', '1 Month / 3 Months', 'Online, Offline', 'Online: ₹8,000 · Offline: ₹15,000', 8000, 15000, true, '["Node.js", "APIs", "Databases", "Authentication", "Logic Building"]'::jsonb, '["Build APIs", "Work with databases", "Handle app logic", "Practice basic authentication"]'::jsonb, '["Basic programming skills", "Problem-solving mindset", "Internet access"]'::jsonb, '["Understand backend architecture", "Build APIs", "Work with data storage", "Create functional server-side features"]'::jsonb, '["REST API project", "Auth flow demo", "CRUD application"]'::jsonb, '[{"question": "Do I need full-stack experience?", "answer": "No. The course is structured for students who are starting with backend development."}]'::jsonb, 9),
  ('Frontend Development', 'frontend-development', 'Technical', 'Learn frontend development with guided lessons, modern techniques, and practical web design exercises suitable for beginners and students.', '/images/frontend.jpg', 'Students who want to build modern web interfaces', '1 Month / 3 Months', 'Online, Offline', 'Online: ₹8,000 · Offline: ₹15,000', 8000, 15000, true, '["HTML", "CSS", "JavaScript", "React", "Responsive Design"]'::jsonb, '["Build user interfaces", "Style web pages", "Practice responsive design", "Work with basic interactivity"]'::jsonb, '["Basic computer knowledge", "Interest in web design", "Consistency in practice"]'::jsonb, '["Create responsive web pages", "Build interactive UI", "Improve frontend confidence", "Prepare for advanced web development"]'::jsonb, '["Landing page", "Portfolio website", "Interactive UI demo"]'::jsonb, '[{"question": "Is it suitable for beginners?", "answer": "Yes, the course starts from fundamentals and builds gradually."}]'::jsonb, 10),
  ('Mobile App Development', 'mobile-app-development', 'Technical', 'Learn the basics of mobile app development through practical lessons focused on app UI, logic, and a simple development workflow.', '/images/mobile-app.jpg', 'Students interested in building mobile applications', '1 Month / 3 Months', 'Online, Offline', 'Online: ₹8,000 · Offline: ₹15,000', 8000, 15000, true, '["Flutter", "Dart", "UI Design", "App Logic", "Mobile Basics"]'::jsonb, '["Design app screens", "Build app logic", "Practice mobile UI flows", "Learn app structure"]'::jsonb, '["Basic programming interest", "Willingness to practice", "Computer access"]'::jsonb, '["Build simple mobile apps", "Understand app flow", "Practice app design", "Prepare for advanced mobile learning"]'::jsonb, '["To-do app", "Quiz app", "Basic mobile UI project"]'::jsonb, '[{"question": "Do I need app development experience?", "answer": "No. The course is designed for students who are starting fresh."}]'::jsonb, 11)
ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  description = EXCLUDED.description,
  cover_image = EXCLUDED.cover_image,
  eligibility = EXCLUDED.eligibility,
  duration = EXCLUDED.duration,
  mode = EXCLUDED.mode,
  fees_label = EXCLUDED.fees_label,
  pricing_online = EXCLUDED.pricing_online,
  pricing_offline = EXCLUDED.pricing_offline,
  technologies = EXCLUDED.technologies,
  responsibilities = EXCLUDED.responsibilities,
  requirements = EXCLUDED.requirements,
  outcomes = EXCLUDED.outcomes,
  sample_projects = EXCLUDED.sample_projects,
  faqs = EXCLUDED.faqs,
  display_order = EXCLUDED.display_order;

INSERT INTO public.courses (title, slug, description, cover_image, technologies, duration, mode, eligibility, fee, display_order)
SELECT title, slug, description, cover_image, technologies, duration, mode, eligibility, fees_label, display_order
FROM public.internships
ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  description = EXCLUDED.description,
  cover_image = EXCLUDED.cover_image,
  technologies = EXCLUDED.technologies,
  duration = EXCLUDED.duration,
  mode = EXCLUDED.mode,
  eligibility = EXCLUDED.eligibility,
  fee = EXCLUDED.fee,
  display_order = EXCLUDED.display_order;

-- ============================================================
-- 4. TRAINING PROGRAMS (3 Programs)
-- ============================================================
INSERT INTO public.training_programs (title, slug, duration, fees, certification, projects, trainer, description, cover_image, display_order) VALUES
  ('Full Stack Web Development', 'full-stack-web-development', '16 weeks', 'Affordable cohort pricing', 'Industry certificate', '5+ live projects', 'Senior MERN/Next.js Mentor', 'End-to-end training covering React, Next.js, Node.js, databases, deployment workflows, and mentor-reviewed portfolio projects.', '/images/full-stack.jpg', 1),
  ('React & Next.js Mastery', 'react-nextjs-mastery', '8 weeks', 'Student-friendly', 'Completion + project certificate', '3 portfolio apps', 'Frontend Architect', 'Focused frontend engineering cohort covering component architecture, App Router, responsive UI systems, and production deployment.', '/images/frontend.jpg', 2),
  ('AI, Cloud & Flutter Bootcamp', 'ai-cloud-flutter-bootcamp', '10 weeks', 'Cohort pricing', 'Verified certificate', 'Capstone included', 'AI/Cloud/Mobile Experts', 'Multi-disciplinary bootcamp spanning applied AI workflows, cloud deployment, and cross-platform Flutter app engineering.', '/images/aiml.jpg', 3)
ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  duration = EXCLUDED.duration,
  fees = EXCLUDED.fees,
  certification = EXCLUDED.certification,
  projects = EXCLUDED.projects,
  trainer = EXCLUDED.trainer,
  display_order = EXCLUDED.display_order;

-- ============================================================
-- 5. PROJECTS (All 8 Migrated Projects)
-- ============================================================
INSERT INTO public.projects (title, slug, category, summary, description, cover_image, technologies, impact, is_reference_blueprint, display_order) VALUES
  ('AI Career Mentor', 'ai-career-mentor', 'AI', 'An intelligent assistant that guides students with roadmap, resume feedback, and interview prep.', 'An intelligent assistant that guides students with roadmap planning, structured resume feedback, and interactive interview preparation.', '/images/aiml.jpg', '["Next.js", "Firebase", "AI"]'::jsonb, '2x faster student guidance', false, 1),
  ('Hospital Flow ERP', 'hospital-flow-erp', 'Healthcare', 'Patient appointments, records, pharmacy, billing, and analytics for clinics.', 'Integrated healthcare ERP unifying patient appointments, clinical records, pharmacy inventory, billing, and clinic analytics.', null, '["React", "Cloud", "Firestore"]'::jsonb, '40% less manual work', false, 2),
  ('College Smart Portal', 'college-smart-portal', 'Education', 'Admissions, internships, attendance, certificates, and student dashboards.', 'Campus operations platform streamlining admissions, internship tracking, attendance logs, certificate issuance, and student dashboards.', null, '["Next.js", "Firebase Auth", "Storage"]'::jsonb, 'Unified student operations', false, 3),
  ('Inventory Command Center', 'inventory-command-center', 'Inventory', 'Stock tracking, alerts, purchase workflows, barcode support, and billing sync.', 'Real-time inventory control system providing stock tracking, automated alerts, purchase workflows, barcode support, and billing synchronization.', null, '["React", "Firebase", "Charts"]'::jsonb, 'Real-time inventory clarity', false, 4),
  ('Sales CRM Pro', 'sales-crm-pro', 'CRM', 'Lead pipeline, reminders, role-based dashboards, exports, and analytics.', 'Sales CRM platform featuring structured lead pipelines, follow-up reminders, role-based dashboards, CSV exports, and sales analytics.', null, '["Next.js", "Firestore", "CSV"]'::jsonb, 'Improved sales visibility', false, 5),
  ('FinTech Billing Suite', 'fintech-billing-suite', 'Finance', 'Invoices, subscriptions, tax reports, customer records, and payment tracking.', 'Billing and financial operations web suite for invoices, recurring subscriptions, tax reports, customer records, and payment status tracking.', null, '["Web App", "Cloud", "Security"]'::jsonb, 'Faster billing cycles', false, 6),
  ('Learning Mobile App', 'learning-mobile-app', 'Mobile Apps', 'Flutter learning app with courses, quizzes, progress, and certificates.', 'Cross-platform Flutter learning mobile application offering structured courses, interactive quizzes, progress tracking, and completion certificates.', '/images/mobile-app.jpg', '["Flutter", "Firebase", "Android"]'::jsonb, 'Mobile-first education', false, 7),
  ('Founder Landing OS', 'founder-landing-os', 'Web Apps', 'Premium startup website, CMS, blog, newsletter, and analytics stack.', 'Launch-ready startup web platform combining a high-conversion corporate website, CMS-managed pages, blog, newsletter capture, and analytics.', null, '["Next.js", "SEO", "Analytics"]'::jsonb, 'Launch-ready in days', false, 8)
ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  category = EXCLUDED.category,
  summary = EXCLUDED.summary,
  technologies = EXCLUDED.technologies,
  impact = EXCLUDED.impact,
  is_reference_blueprint = EXCLUDED.is_reference_blueprint,
  display_order = EXCLUDED.display_order;

-- ============================================================
-- 6. CAREERS / JOBS (5 Migrated Roles)
-- ============================================================
INSERT INTO public.jobs (title, slug, category, employment_type, location, experience, description) VALUES
  ('Software Developer', 'software-developer', 'Engineering', 'Full-time', 'Hybrid', '0-2 years', 'Build production web platforms, APIs, and business software systems with our engineering team.'),
  ('React Developer', 'react-developer', 'Frontend', 'Full-time', 'Remote/Hybrid', '0-2 years', 'Craft responsive, high-performance user interfaces and dashboards using React and Next.js.'),
  ('Intern', 'intern', 'Internship', 'Internship', 'Online/Offline', 'Freshers', 'Join our mentor-led internship program to work on practical tasks, live projects, and real engineering workflows.'),
  ('UI Designer', 'ui-designer', 'Design', 'Contract', 'Remote', 'Portfolio required', 'Design clean corporate web interfaces, component systems, and mobile product prototypes.'),
  ('Python Developer', 'python-developer', 'Backend & AI', 'Full-time', 'Hybrid', '0-2 years', 'Develop backend automation services, data pipelines, and applied AI workflows in Python.')
ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  employment_type = EXCLUDED.employment_type,
  location = EXCLUDED.location,
  experience = EXCLUDED.experience,
  description = EXCLUDED.description;

-- ============================================================
-- 7. BLOG POSTS (All 3 Migrated Articles)
-- ============================================================
INSERT INTO public.blog_posts (title, slug, category, excerpt, content, author_name, read_time) VALUES
  (
    'The 2026 Software Career Roadmap for Students',
    'career-roadmap-for-students',
    'Career',
    'A practical roadmap covering frontend, backend, AI, cloud, internships, and portfolio strategy.',
    'Breaking into software engineering in 2026 requires more than watching video tutorials. Employers look for builders who can take an idea from requirements and database modeling to a deployed, tested application.\n\n1. Master One Core Stack Deeply: Start with HTML, CSS, JavaScript/TypeScript, and React or Next.js on the frontend paired with Node.js or Python and a relational database like PostgreSQL.\n\n2. Learn Cloud & Version Control Early: Use Git branches, clean commit messages, environment variables, and real cloud deployments for every project.\n\n3. Gain Applied AI & Data Literacy: Understand how APIs, structured prompts, and data pipelines fit into modern software products.\n\n4. Complete Mentor-Led Internships & Live Projects: Real code reviews and portfolio case studies bridge the gap between classroom syntax and industry readiness.',
    'GrowMore EdTechnologies Editorial',
    '6 min'
  ),
  (
    'Why Firebase is Powerful for Startup MVPs',
    'firebase-for-startups',
    'Cloud',
    'How authentication, Firestore, storage, analytics, and hosting accelerate product launches.',
    'For early-stage startups validating an MVP under tight timelines, reducing infrastructure boilerplate is critical. Managed Backend-as-a-Service platforms such as Firebase allow small teams to ship authentication, real-time document sync, file storage, hosting, and analytics rapidly.\n\nKey reasons teams choose Firebase for early validation:\n- Fast authentication onboarding with email/password and OAuth providers.\n- Real-time Firestore listeners for collaborative dashboards and mobile apps.\n- Managed hosting and cloud storage that scale automatically during early traffic spikes.\n\nAs products mature into complex multi-tenant SaaS or relational enterprise platforms, teams can pair or evolve these patterns into SQL-backed architectures with strict Row Level Security.',
    'GrowMore EdTechnologies Editorial',
    '5 min'
  ),
  (
    'How to Build a Premium Developer Portfolio',
    'build-a-premium-portfolio',
    'Training',
    'Showcase live projects, case studies, GitHub, certificates, and measurable outcomes.',
    'A strong developer portfolio proves what you can build in minutes. Rather than listing ten half-finished clones, focus on three well-documented projects.\n\nWhat makes a portfolio stand out:\n- Live Deployments: Every flagship project should have a working URL alongside clean README documentation on GitHub.\n- Architectural Case Studies: Explain the problem, technology choices, challenges solved, and measurable impact.\n- Verified Certificates & Internship Experience: Highlight structured mentorship, team collaboration, and production-style deliverables.',
    'GrowMore EdTechnologies Editorial',
    '4 min'
  )
ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  category = EXCLUDED.category,
  excerpt = EXCLUDED.excerpt,
  read_time = EXCLUDED.read_time;
