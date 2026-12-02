import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Play,
  Quote,
  Sparkles,
} from "lucide-react";
import { PublicShell } from "@/components/layout/PublicShell";
import { HeroVisual } from "@/components/home/HeroVisual";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { siteConfig } from "@/config/site";
import {
  DEFAULT_ACHIEVEMENTS,
  DEFAULT_TESTIMONIALS,
  DEFAULT_TIMELINE,
} from "@/data/catalog";
import {
  getCompanyProfileSetting,
  getPublishedBlogPosts,
  getPublishedInternships,
  getPublishedJobs,
  getPublishedProjects,
  getPublishedServices,
  getPublishedTrainingPrograms,
} from "@/lib/data/public-queries";

export default async function HomePage() {
  const [
    companyProfile,
    services,
    internships,
    trainingPrograms,
    projects,
    jobs,
    posts,
  ] = await Promise.all([
    getCompanyProfileSetting(),
    getPublishedServices(),
    getPublishedInternships(),
    getPublishedTrainingPrograms(),
    getPublishedProjects(),
    getPublishedJobs(),
    getPublishedBlogPosts(),
  ]);

  const stats = companyProfile.stats?.length
    ? companyProfile.stats
    : [
        { label: "Students Trained", value: "500+" },
        { label: "Projects Completed", value: "100+" },
        { label: "Business Clients", value: "50+" },
        { label: "Placement Support", value: "95%" },
      ];

  return (
    <PublicShell>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden border-b border-slate-200/70 bg-white">
        <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-70" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-10 lg:px-8">
          <div className="lg:col-span-6">
            <Badge variant="blue" className="mb-4">
              {siteConfig.name} &middot; {siteConfig.tagline}
            </Badge>
            <h1 className="whitespace-pre-line text-4xl font-extrabold tracking-tight text-[#101827] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
              {companyProfile.hero_headline}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#64748B] sm:text-lg">
              {companyProfile.hero_subtext}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/internships"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#1677FF] px-6 text-sm font-semibold text-white shadow-sm shadow-[#1677FF]/25 transition-all hover:bg-[#168FE5]"
              >
                Apply Internship
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/services"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-6 text-sm font-semibold text-[#101827] transition-all hover:border-[#1677FF]/40 hover:bg-[#F4F7FB]"
              >
                Explore Services
              </Link>
              <Link
                href="#ai-project-studio"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold text-[#1677FF] transition-colors hover:bg-[#1677FF]/8"
              >
                <Play className="h-4 w-4" />
                Watch Demo
              </Link>
            </div>

            {/* Editable Stats Strip */}
            <div className="mt-10 grid grid-cols-2 gap-4 border-t border-slate-200/80 pt-7 sm:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-heading text-2xl font-extrabold text-[#101827]">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-[#64748B]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <HeroVisual />
          </div>
        </div>
      </section>

      {/* 2. ABOUT GROWMORE, MISSION, VISION & TIMELINE */}
      <section className="border-b border-slate-200/70 bg-[#F4F7FB] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="About GrowMore"
                title={companyProfile.about_heading}
                description={companyProfile.about_overview}
              />
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-white p-5">
                  <p className="text-xs font-bold tracking-wider text-[#1677FF] uppercase">
                    Mission
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                    {companyProfile.mission}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-5">
                  <p className="text-xs font-bold tracking-wider text-[#0E7490] uppercase">
                    Vision
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                    {companyProfile.vision}
                  </p>
                </div>
              </div>
              <div className="mt-4 rounded-xl border border-slate-200 bg-white p-5">
                <p className="text-xs font-bold tracking-wider text-[#101827] uppercase">
                  Why Choose Us
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                  {companyProfile.why_choose_us}
                </p>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-6">
              {/* Achievements */}
              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <p className="text-xs font-bold tracking-wider text-[#1677FF] uppercase">
                  Achievements
                </p>
                <h3 className="mt-1 text-lg font-bold text-[#101827]">
                  Trusted for delivery, mentorship, and growth.
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {DEFAULT_ACHIEVEMENTS.map((ach) => (
                    <li
                      key={ach}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1677FF]" />
                      {ach}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Timeline 2021 - 2024+ */}
              <div className="grid gap-3 sm:grid-cols-2">
                {DEFAULT_TIMELINE.map((item) => (
                  <div
                    key={item.year}
                    className="rounded-xl border border-slate-200 bg-white p-4"
                  >
                    <div className="flex items-center gap-2">
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#101827] text-xs font-bold text-[#32C5D2]">
                        {item.badge}
                      </span>
                      <span className="text-xs font-bold text-[#1677FF]">
                        {item.year} &mdash; {item.title}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#64748B]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SERVICES (15 SERVICES) */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Services"
              title="Software, AI, cloud, and digital systems engineered for growth."
              description="From startup MVPs to enterprise-grade internal tools, we design and develop secure, scalable, beautiful products that automate workflows and unlock measurable value."
            />
            <Link
              href="/services"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-[#101827] hover:border-[#1677FF]/40"
            >
              View all {services.length} services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 9).map((service, idx) => (
              <MotionReveal key={service.id} delay={idx * 0.03}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-all duration-200 hover:border-[#1677FF]/40 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <Badge
                        variant={
                          service.division === "digital" ? "cyan" : "blue"
                        }
                      >
                        {service.division === "digital"
                          ? "Enterprise Solution"
                          : "Technology Service"}
                      </Badge>
                      <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1677FF]" />
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-[#101827] group-hover:text-[#1677FF]">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                      {service.short_description}
                    </p>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-100 pt-4">
                    {service.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </Link>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. INTERNSHIP PROGRAMS (11 TRACKS) */}
      <section className="border-y border-slate-200/70 bg-[#F4F7FB] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Internship Programs"
              title="Course-based training programs with mentorship, certificates, and practical learning."
              description="Choose from full stack development, AI & ML, data science, data analytics, cyber security, cloud computing, Power BI, Python for data science, backend, frontend, and mobile app courses with clear duration and fee options."
            />
            <Link
              href="/internships"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#1677FF] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#168FE5]"
            >
              Explore All {internships.length} Tracks
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {internships.slice(0, 6).map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white transition-all hover:border-[#1677FF]/40 hover:shadow-md"
              >
                <div>
                  {item.cover_image && (
                    <div className="relative h-44 w-full overflow-hidden bg-slate-100">
                      <Image
                        src={item.cover_image}
                        alt={item.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <div className="flex items-center justify-between text-xs font-semibold text-[#1677FF]">
                      <span>{item.duration}</span>
                      <span>{item.mode}</span>
                    </div>
                    <h3 className="mt-2.5 text-lg font-bold text-[#101827]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                      {item.description}
                    </p>
                    <p className="mt-3 text-xs font-semibold text-[#101827]">
                      {item.fees_label || "Online: ₹8,000 · Offline: ₹15,000"}
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-slate-100 px-6 py-4">
                  <Link
                    href={`/internships/${item.slug}`}
                    className="text-xs font-semibold text-[#101827] hover:text-[#1677FF]"
                  >
                    Details &rarr;
                  </Link>
                  <Link
                    href={`/internships/${item.slug}#apply`}
                    className="rounded-lg bg-[#1677FF]/10 px-3 py-1.5 text-xs font-semibold text-[#1677FF] hover:bg-[#1677FF] hover:text-white"
                  >
                    Apply
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. TRAINING PROGRAMS (3 PROGRAMS) */}
      <section className="bg-[#101827] py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              dark
              eyebrow="Training Programs"
              title="Structured training for students who want career-ready skills."
              description="Learn web development, React, Next.js, Java, Python, AI, cloud, Flutter, and full-stack engineering with projects, certification, and mentor reviews."
            />
            <Link
              href="/training"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
            >
              View Training Programs <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {trainingPrograms.map((prog) => (
              <div
                key={prog.id}
                className="flex flex-col justify-between rounded-xl border border-white/10 bg-white/5 p-6"
              >
                <div>
                  <Badge variant="cyan">{prog.duration}</Badge>
                  <h3 className="mt-4 text-xl font-bold text-white">
                    {prog.title}
                  </h3>
                  <dl className="mt-4 space-y-2 text-xs text-slate-300">
                    <div className="flex justify-between border-b border-white/10 pb-2">
                      <dt className="text-slate-400">Fees</dt>
                      <dd className="font-semibold text-white">{prog.fees}</dd>
                    </div>
                    <div className="flex justify-between border-b border-white/10 pb-2">
                      <dt className="text-slate-400">Certification</dt>
                      <dd className="font-semibold text-white">
                        {prog.certification}
                      </dd>
                    </div>
                    <div className="flex justify-between border-b border-white/10 pb-2">
                      <dt className="text-slate-400">Projects</dt>
                      <dd className="font-semibold text-[#32C5D2]">
                        {prog.projects}
                      </dd>
                    </div>
                    <div className="flex justify-between pt-1">
                      <dt className="text-slate-400">Trainer</dt>
                      <dd className="font-semibold text-white">
                        {prog.trainer}
                      </dd>
                    </div>
                  </dl>
                </div>
                <Link
                  href={`/contact?service=${encodeURIComponent(`Training: ${prog.title}`)}`}
                  className="mt-6 inline-flex h-10 items-center justify-center rounded-lg bg-[#1677FF] text-xs font-semibold text-white hover:bg-[#168FE5]"
                >
                  Enquire About Cohort
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. PORTFOLIO PROJECTS (8 PROJECTS) */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Projects"
              title="A portfolio of real-world software systems and industry projects."
              description="We craft AI, healthcare, education, ERP, CRM, inventory, finance, mobile app, and web app solutions with premium UX and practical business logic."
            />
            <Link
              href="/projects"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-[#101827] hover:border-[#1677FF]/40"
            >
              View All {projects.length} Projects
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {projects.slice(0, 8).map((project) => (
              <Link
                key={project.id}
                href={`/projects/${project.slug}`}
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F4F7FB]/50 p-5 transition-all hover:border-[#1677FF]/40 hover:bg-white hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="navy">{project.category}</Badge>
                    <ArrowUpRight className="h-4 w-4 text-slate-400 group-hover:text-[#1677FF]" />
                  </div>
                  <h3 className="mt-3 text-base font-bold text-[#101827] group-hover:text-[#1677FF]">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#64748B]">
                    {project.summary}
                  </p>
                </div>
                <div className="mt-4 space-y-3 border-t border-slate-200/70 pt-3">
                  {project.impact && (
                    <p className="text-xs font-semibold text-[#1677FF]">
                      {project.impact}
                    </p>
                  )}
                  <div className="flex flex-wrap gap-1">
                    {project.technologies.map((t) => (
                      <span
                        key={t}
                        className="rounded bg-white px-2 py-0.5 text-[11px] font-medium text-slate-700 ring-1 ring-slate-200"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. STUDENT SUCCESS STORIES */}
      <section className="border-y border-slate-200/70 bg-[#F4F7FB] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Student Success Stories"
            title="Learners who turned projects into opportunities."
            align="center"
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {DEFAULT_TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6"
              >
                <div>
                  <Quote className="h-6 w-6 text-[#1677FF]/40" />
                  <p className="mt-3 text-sm leading-relaxed text-slate-700">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <div className="mt-5 border-t border-slate-100 pt-4">
                  <p className="text-sm font-bold text-[#101827]">{t.name}</p>
                  <p className="text-xs text-[#64748B]">
                    {t.role} &middot; {t.placement} &middot;{" "}
                    <span className="font-semibold text-[#1677FF]">
                      {t.package}
                    </span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CAREERS & BLOG INSIGHTS */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Careers */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#1677FF] uppercase">
                <Briefcase className="h-4 w-4" />
                Careers
              </div>
              <h2 className="mt-2 text-2xl font-bold text-[#101827]">
                Build your career with a team that ships meaningful technology.
              </h2>
              <p className="mt-2 text-sm text-[#64748B]">
                Explore software developer, React developer, intern, UI
                designer, and Python developer openings.
              </p>
              <div className="mt-5 space-y-2.5">
                {jobs.slice(0, 5).map((job) => (
                  <Link
                    key={job.id}
                    href={`/careers/${job.slug}`}
                    className="flex items-center justify-between rounded-xl border border-slate-200 bg-[#F4F7FB]/50 px-4 py-3 transition-all hover:border-[#1677FF]/40 hover:bg-white"
                  >
                    <div>
                      <p className="text-sm font-bold text-[#101827]">
                        {job.title}
                      </p>
                      <p className="text-xs text-[#64748B]">
                        {job.employment_type} &middot; {job.location} &middot;{" "}
                        {job.experience}
                      </p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-slate-400" />
                  </Link>
                ))}
              </div>
              <Link
                href="/careers"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1677FF]"
              >
                Apply for a Role <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Blog & Insights */}
            <div className="lg:col-span-7">
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#0E7490] uppercase">
                    <BookOpen className="h-4 w-4" />
                    Blog &amp; Insights
                  </div>
                  <h2 className="mt-2 text-2xl font-bold text-[#101827]">
                    Career, technology, cloud, and startup growth insights.
                  </h2>
                </div>
                <Link
                  href="/blog"
                  className="hidden text-sm font-semibold text-[#1677FF] sm:inline-flex sm:items-center sm:gap-1"
                >
                  All Articles <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {posts.slice(0, 3).map((post) => (
                  <Link
                    key={post.id}
                    href={`/insights/${post.slug}`}
                    className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-all hover:border-[#1677FF]/40 hover:shadow-sm"
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs">
                        <Badge variant="cyan">{post.category}</Badge>
                        <span className="text-[#64748B]">
                          {post.read_time || "5 min"}
                        </span>
                      </div>
                      <h3 className="mt-3 text-sm font-bold text-[#101827] group-hover:text-[#1677FF]">
                        {post.title}
                      </h3>
                      <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#64748B]">
                        {post.excerpt}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#1677FF]">
                      Read Article <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. CONTACT CTA */}
      <section className="border-t border-slate-200 bg-[#F4F7FB] py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl bg-[#101827] px-6 py-12 text-center text-white sm:px-12 sm:py-14">
            <div className="bg-grid-pattern-dark pointer-events-none absolute inset-0 opacity-60" />
            <div className="relative z-10 mx-auto max-w-2xl">
              <div className="mb-4 flex justify-center">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#32C5D2]/30 bg-[#32C5D2]/10 px-3 py-1 text-xs font-semibold text-[#32C5D2]">
                  <Sparkles className="h-3.5 w-3.5" /> {siteConfig.tagline}
                </span>
              </div>
              <h2 className="text-2xl font-bold tracking-tight sm:text-4xl">
                {companyProfile.contact_heading}
              </h2>
              <p className="mt-3 text-sm text-slate-300 sm:text-base">
                {companyProfile.contact_intro}
              </p>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex h-12 items-center gap-2 rounded-lg bg-[#1677FF] px-6 text-sm font-semibold text-white hover:bg-[#168FE5]"
                >
                  Send Message <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/internships"
                  className="inline-flex h-12 items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-6 text-sm font-semibold text-white hover:bg-white/10"
                >
                  Apply Internship
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
