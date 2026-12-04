import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Briefcase, CheckCircle2, Users, Monitor } from "lucide-react";
import { PublicShell } from "@/components/layout/PublicShell";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { getPublishedCourses, getPublishedInternships } from "@/lib/data/public-queries";

export const metadata: Metadata = {
  title: "GrowMore Academy",
  description:
    "GrowMore Academy provides technical training, professional courses, live project mentorship, corporate training, and internship programs.",
};

const academyOfferings = [
  { title: "Technical Training", desc: "Structured curricula across Full Stack, AI/ML, Data, Cloud, and Cyber Security.", icon: BookOpen },
  { title: "Live Projects", desc: "Guided project work emphasizing clean code, Git workflows, and architecture.", icon: Monitor },
  { title: "Internship Programs", desc: "Technical and non-technical internship tracks with mentor reviews.", icon: Briefcase },
  { title: "Corporate Training", desc: "Tailored upskilling workshops for engineering and analytics teams.", icon: Users },
];

export default async function AcademyPage() {
  const [courses, internships] = await Promise.all([
    getPublishedCourses(),
    getPublishedInternships(),
  ]);

  return (
    <PublicShell>
      <section className="border-b border-slate-800 bg-[#101827] py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Badge variant="cyan" className="mb-4">
            GROWMORE ACADEMY
          </Badge>
          <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl">
            Professional Education &amp; Career Development
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">
            Hands-on technical courses, workshops, online &amp; offline
            training, and guided internship programs designed to build
            practical, verifiable skills.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/academy/courses"
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#1677FF] px-6 text-sm font-semibold text-white hover:bg-[#0F5FD6]"
            >
              Explore {courses.length} Courses <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/academy/internships"
              className="inline-flex h-11 items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-6 text-sm font-semibold text-white hover:bg-white/10"
            >
              Apply for Internships
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[var(--bg-surface)] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="What We Offer"
            title="Structured Learning Built Around Real Engineering"
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {academyOfferings.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-6"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#1677FF]/10 text-[#1677FF] dark:bg-[#1677FF]/20 dark:text-[#60A5FA]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="mt-4 text-base font-bold text-[var(--text-primary)]">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm text-[var(--text-secondary)]">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--border-color)] bg-[var(--bg-subtle)] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Featured Courses"
              title="Industry-Aligned Training Tracks"
            />
            <Link
              href="/academy/courses"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1677FF]"
            >
              View All Courses <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {courses.slice(0, 6).map((course) => (
              <Link
                key={course.id}
                href={`/academy/courses/${course.slug}`}
                className="group flex flex-col justify-between rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 transition-all hover:border-[#1677FF]/40 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-medium text-[var(--text-secondary)]">
                    <span>{course.duration}</span>
                    <span>{course.mode}</span>
                  </div>
                  <h3 className="mt-3 text-lg font-bold text-[var(--text-primary)] group-hover:text-[#1677FF]">
                    {course.title}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--text-secondary)]">
                    {course.description}
                  </p>
                </div>
                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[var(--border-color)] pt-4">
                  {course.technologies.slice(0, 4).map((t) => (
                    <span
                      key={t}
                      className="rounded bg-[var(--bg-subtle)] px-2 py-0.5 text-xs font-medium text-[var(--text-secondary)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[var(--bg-surface)] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-8 sm:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <Badge variant="cyan">Internships</Badge>
                <h2 className="mt-3 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                  {internships.length} Technical &amp; Non-Technical Internship Tracks
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  Available in Online and Offline modes with structured task
                  milestones and mentor guidance.
                </p>
                <ul className="mt-4 space-y-2 text-sm text-[var(--text-primary)]">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#1677FF]" />
                    Transparent eligibility and application process
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#1677FF]" />
                    Direct online application connected to our review queue
                  </li>
                </ul>
              </div>
              <div className="flex lg:col-span-5 lg:justify-end">
                <Link
                  href="/academy/internships"
                  className="inline-flex h-12 items-center gap-2 rounded-lg bg-[#1677FF] px-6 text-sm font-semibold text-white hover:bg-[#0F5FD6]"
                >
                  Explore &amp; Apply for Internships
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
